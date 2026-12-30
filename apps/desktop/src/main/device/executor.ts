// Third-party code under the MIT license, changed for Helpovi: see THIRD_PARTY_NOTICES.md, "Commands on a person's computer".
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { kill, killGroup, listProcesses, listProcessesNow, lives, startedBy } from "./processes.ts";

/** The last this many bytes of output are kept while it streams; what came before is dropped. */
export const OUTPUT_BYTES = 1 << 20;
const TIMED_OUT = 124;
const CANCELLED = 130;
const NOT_STARTED = 126;
/** A job left in the background holds the output pipe, so its end is not waited for longer. */
const DRAIN_MS = 250;
/** A process the system cannot end does not hold the answer back. */
const GIVE_UP_MS = 5_000;

export interface Command {
  shell: string;
  script: string;
  login: boolean;
  /** In the shell's own form; without one the command starts in `home`. */
  folder: string | null;
  stdin: string | null;
  timeoutMs: number;
  env: Record<string, string>;
  /** The native folder the shell starts in. */
  home: string;
  /** What the command writes, as it comes. */
  wrote?: (chunk: Buffer) => void;
  /**
   * Leaves running what the script itself put in the background, for a Bot with full access. Never
   * on Windows, where what a shell left behind cannot be found again to end it.
   */
  keep?: boolean;
}

export interface CommandResult {
  output: string;
  exit_code: number;
  truncated: boolean;
  /** The process groups the command left running, each to be ended with `endJob`. */
  kept?: number[];
}

export interface RunningCommand {
  /** Settles once the command and what it left running are ended; it never rejects. */
  done: Promise<CommandResult>;
  cancel(): void;
}

const quote = (value: string) => `'${value.replaceAll("'", `'\\''`)}'`;

/** The script behind a `cd` whose failure ends it, so it never runs in another folder. */
export function scriptIn(folder: string | null, script: string): string {
  if (!folder || folder === "~") return script;
  const place = folder.startsWith("~/") ? `"$HOME"/${quote(folder.slice(2))}` : quote(folder);
  return `cd -- ${place} || exit ${NOT_STARTED}\n${script}`;
}

/** The end of a stream, in one block of memory however small the pieces it comes in. */
export class Tail {
  private readonly block: Buffer;
  private written = 0;

  constructor(cap: number) {
    this.block = Buffer.alloc(cap);
  }

  get truncated(): boolean {
    return this.written > this.block.length;
  }

  push(chunk: Buffer): void {
    const { length: cap } = this.block;
    const kept = chunk.subarray(Math.max(0, chunk.length - cap));
    const at = (this.written + chunk.length - kept.length) % cap;
    const first = kept.copy(this.block, at);
    kept.copy(this.block, 0, first);
    this.written += chunk.length;
  }

  text(): string {
    if (!this.truncated) return this.block.toString("utf8", 0, this.written);
    const at = this.written % this.block.length;
    const bytes = Buffer.concat([this.block.subarray(at), this.block.subarray(0, at)]);
    // The cut may fall inside a character; what follows its first byte is skipped.
    let start = 0;
    while (start < 3 && ((bytes[start] ?? 0) & 0xc0) === 0x80) start += 1;
    return bytes.toString("utf8", start);
  }
}

interface Running {
  shell: number;
  marker: string;
}
const running = new Set<Running>();
/** The process groups that commands left running. */
const jobs = new Set<number>();

/** Whether what a command left running under this number still runs. */
export const jobLives = (job: number): boolean => jobs.has(job) && lives(job);

/** Ends what a command left running, as a group and as the one process. */
export function endJob(job: number): void {
  if (!jobs.delete(job)) return;
  kill(-job);
  kill(job);
}

/** The shell's own account of what it left in the background, written as it ends. */
const JOBS_TRAP = `trap 'jobs -p > "$__helpovi_jobs" 2>/dev/null' EXIT\n`;

/** What the shell said it left running and still runs; a job without a group of its own is in the shell's. */
function leftRunning(file: string, shell: number): number[] {
  let said = "";
  try {
    said = readFileSync(file, "utf8");
  } catch {
    // The shell was ended before it could say.
  }
  const found = new Set<number>();
  for (const line of said.split("\n")) {
    const id = Number(line.trim());
    if (!Number.isSafeInteger(id) || id <= 1) continue;
    try {
      process.kill(-id, 0);
      found.add(id);
    } catch {
      if (lives(id)) found.add(shell);
    }
  }
  return [...found];
}

/** Ends every command at once and waits for nothing, for an app that is quitting. */
export function killAllNow(): void {
  for (const job of jobs) endJob(job);
  if (running.size === 0) return;
  const list = listProcessesNow({
    wanted: [...running].map((each) => each.marker),
    others: () => [],
  });
  for (const { shell } of running) {
    const left = startedBy(shell, true, list);
    killGroup(shell, true);
    for (const pid of left) kill(pid);
  }
}

/** Runs one script with the shell, in a process group that never outlives it. */
export function runCommand(command: Command): RunningCommand {
  const output = new Tail(OUTPUT_BYTES);
  // Its name is new each time, not only its value: Hermes carries exported variables from one
  // command into the next, where an old value would take the place of the new one.
  const marker = `HELPOVI_COMMAND_${randomBytes(16).toString("hex")}`;
  const failed = (text: string): RunningCommand => ({
    done: Promise.resolve({ output: text, exit_code: NOT_STARTED, truncated: false }),
    cancel: () => undefined,
  });
  const keeps = command.keep === true && process.platform !== "win32";
  let jobsFolder: string | null = null;
  const forget = () => {
    if (jobsFolder) rmSync(jobsFolder, { recursive: true, force: true });
  };
  const start = () => {
    const script = scriptIn(command.folder, command.script);
    if (keeps) jobsFolder = mkdtempSync(join(tmpdir(), "helpovi-jobs-"));
    const told = jobsFolder
      ? `__helpovi_jobs=${quote(join(jobsFolder, "jobs"))}\n${JOBS_TRAP}`
      : "";
    return spawn(command.shell, [command.login ? "-lc" : "-c", `${told}${script}`], {
      cwd: command.home,
      detached: process.platform !== "win32",
      env: { ...command.env, [marker]: "1" },
      stdio: ["pipe", "pipe", "pipe"],
      windowsHide: true,
    });
  };
  let child: ReturnType<typeof start>;
  try {
    child = start();
  } catch {
    forget();
    // Too long for the system, or with a zero byte in it.
    return failed("[The command could not be started: it is too long or not text]");
  }
  const { pid } = child;
  const entry = pid === undefined ? null : { shell: pid, marker };
  if (entry) running.add(entry);

  let exited = false;
  let stopped: { code: number; note: string } | null = null;
  let settled = false;
  let kept: number[] = [];
  let settle: (code: number, note?: string) => void = () => undefined;
  const done = new Promise<CommandResult>((resolve) => {
    settle = (code, note = "") => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (entry) running.delete(entry);
      forget();
      // A process that got away may still hold the pipes; nothing reads what it says.
      child.stdout.destroy();
      child.stderr.destroy();
      resolve({
        output: output.text() + note,
        exit_code: code,
        truncated: output.truncated,
        ...(kept.length > 0 ? { kept } : {}),
      });
    };
  });

  /** Ends the group and whatever left it but can still be told as the command's. */
  const end = async () => {
    if (!entry) return;
    const list = await listProcesses({
      wanted: [marker],
      others: () => [...running].filter((each) => each !== entry).map((each) => each.marker),
    });
    // Once the shell has ended its number is a stranger's if it is in use, unless its group lives on.
    if (!exited || !list.some((each) => each.pid === entry.shell)) killGroup(entry.shell);
    for (const each of startedBy(entry.shell, !exited, list)) kill(each);
  };

  const stop = (code: number, note: string) => {
    if (stopped || exited) return;
    stopped = { code, note };
    void end();
    setTimeout(() => settle(code, note), GIVE_UP_MS).unref();
  };
  const timer = setTimeout(
    () => stop(TIMED_OUT, `\n[Command timed out after ${Math.round(command.timeoutMs / 1000)}s]`),
    command.timeoutMs,
  );

  const collect = (chunk: Buffer) => {
    output.push(chunk);
    command.wrote?.(chunk);
  };
  child.stdout.on("data", collect);
  child.stderr.on("data", collect);
  child.on("error", () => settle(NOT_STARTED, "[The shell could not be started]"));
  child.on("exit", (code) => {
    exited = true;
    clearTimeout(timer);
    let finishing = false;
    const finish = async () => {
      if (finishing) return;
      finishing = true;
      clearTimeout(drain);
      // What a command that ended by itself left in the background stays, where its Bot may keep it.
      if (!stopped && jobsFolder && entry)
        kept = leftRunning(join(jobsFolder, "jobs"), entry.shell);
      for (const job of kept) jobs.add(job);
      if (kept.length === 0) await end();
      settle(stopped?.code ?? code ?? 1, stopped?.note);
    };
    const drain = setTimeout(() => void finish(), DRAIN_MS);
    child.once("close", () => void finish());
  });
  // A script that does not read its input closes the pipe early.
  child.stdin.on("error", () => undefined);
  child.stdin.end(command.stdin ?? "");

  return { done, cancel: () => stop(CANCELLED, "\n[Command cancelled]") };
}
