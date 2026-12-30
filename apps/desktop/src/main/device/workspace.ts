import { randomBytes } from "node:crypto";

import { z } from "zod";

import type { Access, Standing } from "../../shared/computer.ts";
import { isProvenOrigin } from "@helpovi/core/server-address";
import { EVERY_BOT, type Asked, type Consents } from "./consent.ts";
import { endJob, jobLives, runCommand, type RunningCommand } from "./executor.ts";
import {
  DeviceLink,
  Refusal,
  type DeviceAnswer,
  type DeviceConfirm,
  type DeviceOffer,
  type DeviceRequest,
  type FullAccess,
} from "./link.ts";
import { markDigest, Marks, type Place } from "./marks.ts";
import type { Question, Questions } from "./question.ts";
import type { Runs } from "./runs.ts";

/** A mark opens work for this long after its message was sent. */
const OPENS_MS = 30 * 60_000;
/** Nothing of a turn lasts longer than this after its message. */
const TURN_MS = 4 * 3_600_000;
/** The server gives a question up after 590 s; the box closes before. */
const ASK_MS = 580_000;
/** How often what a command left running is looked at, to say when it ended. */
const JOBS_MS = 2_000;
const ENDED_HERE = 130;
/** Hermes's name for its tool that sees and uses a screen. */
const SCREEN_TOOL = "computer_use";

const authorizeSchema = z.object({
  tool: z.string().nullish(),
  summary: z.string().nullish(),
  detail: z.string().nullish(),
});
const execSchema = z.object({
  exec_id: z.string().min(1).max(64),
  grant: z.string().min(1).max(200),
  command: z.string(),
  login: z.boolean().default(false),
  timeout_s: z.int().min(1).max(86_400).default(180),
  stdin: z.string().nullish(),
  cwd: z.string().nullish(),
});
const cancelSchema = z.object({ exec_id: z.string() });
const releaseSchema = z.object({ grant: z.string() });

function read<T>(schema: z.ZodType<T>, params: unknown): T {
  const found = schema.safeParse(params);
  if (!found.success) throw new Refusal("This computer's app cannot read this request");
  return found.data;
}

/** The turn one marked message started. */
interface Turn extends Place {
  /**
   * The window its message was sent from, in which a question about it is asked. Null for a message
   * from another device, which only a Bot with full access works for and nobody is asked about.
   */
  window: object | null;
  sentAt: number;
  end: AbortController;
  /** A question of this turn was closed without an answer that counts; it does not ask again. */
  refused: boolean;
}

/** One tool call the person's yes covers, under a grant of its own. */
interface Call {
  turn: Turn;
  command: string;
}

/** What a command of a Bot with full access left running. */
interface Job {
  botId: string;
  ids: number[];
  /** Says in the list of what ran that it ended. */
  ended: (result: number) => void;
  result: number;
}

export interface DeviceWorkspaceOptions {
  /** The workspace's address, from the app's settings. */
  server: string;
  /** Whether this app is a development run (`isProvenOrigin`). */
  development: boolean;
  /** Who is signed in there, or null. */
  account: (signal: AbortSignal) => Promise<string | null>;
  open: (computer: string, signal: AbortSignal) => Promise<AsyncIterable<unknown>>;
  answer: (answer: DeviceAnswer) => Promise<unknown>;
  /** Tells the workspace what its person chose for a Bot here, for its change log. */
  report: (said: {
    computer: string;
    botId: string;
    allowed: boolean;
    full: boolean;
  }) => Promise<unknown>;
  /** What the app's own window shows of this workspace may have changed. */
  changed: () => void;
  /** The name the server gives a Bot, or null when it lists none with this id. */
  botName: (botId: string) => Promise<string | null>;
  /** Shows the question in `window` and gives the pressed button; null when it cannot be shown. */
  ask: (question: Question, window: object, signal: AbortSignal) => Promise<number | null>;
  runsHere: (home: string, computer: string) => boolean;
  /** What every command runs with. */
  machine: {
    shell: string;
    home: string;
    env: () => Record<string, string>;
    /** Whether what a command left running can be found again here, to end it. */
    keeps: boolean;
    /** Whether the program Hermes's screen tool speaks to is on this computer. */
    screen: () => boolean;
    /** The seconds since the person last used this computer. */
    idle: () => number;
  };
  consents: Consents;
  questions: Questions;
  runs: Runs;
  log: (line: string) => void;
  now?: () => number;
}

const placeKey = ({ botId, topic }: Place) => JSON.stringify([botId, topic]);

/**
 * One workspace's work on this computer: what the person allowed, the turns their messages started,
 * and the commands that run for them. All but the person's answers is in memory and ends with the
 * link, the rule and the sign-in.
 */
export class DeviceWorkspace {
  private readonly options: DeviceWorkspaceOptions;
  private readonly now: () => number;
  private readonly computer: string;
  private readonly link: DeviceLink;
  private readonly marks: Marks;
  /** Who is signed in on the open stream. */
  private account: string | null = null;
  /** The last account that was signed in, whose answers stay in view while the workspace is away. */
  private person: string | null = null;
  /** What the change log has yet to hear, by Bot. */
  private readonly unreported = new Map<string, { allowed: boolean; full: boolean }>();
  private readonly jobs = new Set<Job>();
  private watching: NodeJS.Timeout | null = null;
  /** By the digest of their mark. */
  private readonly turns = new Map<string, Turn>();
  /** The turn each conversation last asked for; a later one means that the earlier is over. */
  private readonly latest = new Map<string, Turn>();
  private readonly grants = new Map<string, Call>();
  private readonly commands = new Map<string, { place: string; running: RunningCommand }>();
  private readonly asking = new Map<string, Promise<void>>();

  constructor(options: DeviceWorkspaceOptions) {
    this.options = options;
    this.now = options.now ?? Date.now;
    this.computer = options.consents.computer(options.server);
    this.marks = new Marks(this.now);
    this.link = new DeviceLink({
      proven: isProvenOrigin(options.server, options.development),
      open: (signal) => this.open(signal),
      answer: options.answer,
      runsHere: (home) => options.runsHere(home, this.computer),
      work: {
        confirm: (asked) => this.confirm(asked),
        offer: (asked) => this.offer(asked),
        request: (asked, permit) => this.request(asked, permit),
        over: (turn) => this.turns.get(turn)?.end.abort(),
        began: () => {
          this.report();
          options.changed();
        },
        ended: () => {
          this.stopEverything();
          options.changed();
        },
        forbidden: () => {
          this.marks.clear();
          options.consents.withdraw(options.server);
        },
      },
      log: options.log,
      ...(options.now ? { now: options.now } : {}),
    });
  }

  run(): Promise<void> {
    return this.link.run();
  }

  /** Ends everything here at once, for a workspace that left the app or an app that closes. */
  stop(): void {
    this.link.stop();
    this.stopEverything();
    this.marks.clear();
  }

  /** Somebody signed in or out: what the earlier sign-in started ends, and the link opens anew. */
  signInChanged(): void {
    this.account = null;
    this.marks.clear();
    this.link.restart();
  }

  /** The app signed out for the person: nothing here is shown as theirs any more. */
  forget(): void {
    this.stopEverything();
    this.person = null;
    this.unreported.clear();
    this.signInChanged();
  }

  /**
   * Ends every command, question and grant and everything a Bot left running, and leaves the
   * person's answers as they are.
   */
  stopEverything(): void {
    for (const turn of this.turns.values()) turn.end.abort();
    this.grants.clear();
    this.endJobs(() => true);
  }

  standing(): Standing {
    return this.link.standing();
  }

  /** What the last person signed in there chose for each Bot. */
  answers(): { bot: string; access: Access }[] {
    const { person: account } = this;
    if (account === null) return [];
    return this.options.consents
      .answers({ server: this.options.server, account })
      .map(({ bot, allowed, full }) => ({
        bot,
        access: full ? "full" : allowed ? "limited" : "off",
      }));
  }

  /**
   * The person chose in the app's own window what a Bot may do here: more only while their sign-in
   * and the rule stand, less also while the workspace is away. What the Bot runs beyond the new
   * choice ends at once.
   */
  setAccess(botId: string, access: Access): void {
    const allowed = access !== "off";
    const account = allowed && this.link.refusal() !== null ? null : (this.account ?? this.person);
    if (account === null) return;
    if (botId === EVERY_BOT) {
      // Full access is given to one Bot by name, never to all at once.
      if (access === "full") return;
      if (!allowed) {
        this.options.consents.askAgain(this.asked(botId, account));
        this.options.changed();
        return;
      }
    }
    this.answer(this.asked(botId, account), allowed, access === "full");
    if (access === "full") return;
    for (const turn of this.turns.values())
      if (turn.botId === botId && (!allowed || turn.window === null)) turn.end.abort();
    this.endJobs((job) => job.botId === botId);
  }

  /** Keeps an answer. Without `full` a yes leaves the Bot's full access as the person set it. */
  private answer(about: Asked, allowed: boolean, full?: boolean): void {
    const { consents } = this.options;
    const wanted = allowed && (full ?? consents.full(about));
    if (consents.own(about) === allowed && consents.full(about) === wanted) return;
    consents.set(about, allowed, wanted);
    // The workspace hears of each Bot as it first works here, also under a yes for every Bot.
    if (about.bot !== EVERY_BOT) this.unreported.set(about.bot, { allowed, full: wanted });
    this.report();
    this.options.changed();
  }

  /** What does not arrive is said again once the workspace answers anew. */
  private report(): void {
    if (this.account === null) return;
    for (const [botId, said] of this.unreported)
      this.options.report({ computer: this.computer, botId, ...said }).then(
        () => {
          if (this.unreported.get(botId) === said) this.unreported.delete(botId);
        },
        () => undefined,
      );
  }

  /** Ends what Bots left running, and says so in the list of what ran. */
  private endJobs(which: (job: Job) => boolean): void {
    for (const job of this.jobs) {
      if (!which(job)) continue;
      this.jobs.delete(job);
      for (const id of job.ids) endJob(id);
      job.ended(ENDED_HERE);
    }
  }

  private keepJob(job: Job): void {
    this.jobs.add(job);
    this.watching ??= setInterval(() => {
      for (const each of this.jobs) {
        each.ids = each.ids.filter(jobLives);
        if (each.ids.length > 0) continue;
        this.jobs.delete(each);
        each.ended(each.result);
      }
      if (this.jobs.size > 0 || !this.watching) return;
      clearInterval(this.watching);
      this.watching = null;
    }, JOBS_MS);
    this.watching.unref();
  }

  /** What this computer does for the Bot beyond single commands, read from the person's own choice. */
  private beyond(about: Asked): FullAccess {
    const { consents, machine } = this.options;
    const full = consents.full(about);
    return { full, background: full && machine.keeps, screen: full && machine.screen() };
  }

  /** What a page passes with one message sent from `window`; the caller has spent a press for it. */
  mark(place: Place, window: object): { computer: string; mark: string } | null {
    if (this.link.refusal() !== null || this.account === null) return null;
    return { computer: this.computer, mark: this.marks.give(place, this.account, window) };
  }

  private async open(signal: AbortSignal): Promise<AsyncIterable<unknown> | null> {
    this.account = null;
    const account = await this.options.account(signal);
    if (signal.aborted) return null;
    if (account !== this.person) this.unreported.clear();
    this.person = account;
    if (account === null) return null;
    this.account = account;
    return this.options.open(this.computer, signal);
  }

  private asked(bot: string, account: string): Asked {
    return { server: this.options.server, account, bot, computer: this.computer };
  }

  private confirm({ mark, botId, topic }: DeviceConfirm) {
    const { account } = this;
    if (account === null) return { confirmed: false as const };
    const about = this.asked(botId, account);
    const window = this.marks.use(mark, { botId, topic }, account);
    // A Bot that is off is not even told of this computer.
    if (!window || this.options.consents.answer(about) === false)
      return { confirmed: false as const };
    this.begin(markDigest(mark), { botId, topic }, window);
    return { confirmed: true as const, ...this.beyond(about) };
  }

  /**
   * A message the person sent from a phone or a browser. Only their own choice of full access for
   * this Bot, kept on this computer, gives it a mark; whatever the workspace says changes nothing.
   */
  private offer({ botId, topic }: DeviceOffer) {
    const { account } = this;
    const about = account === null ? null : this.asked(botId, account);
    if (!about || !this.options.consents.full(about)) return { mark: null };
    const mark = randomBytes(32).toString("hex");
    this.begin(markDigest(mark), { botId, topic }, null);
    return { mark, idle: this.options.machine.idle(), ...this.beyond(about) };
  }

  private begin(digest: string, { botId, topic }: Place, window: object | null): void {
    const sentAt = this.now();
    const gone = (turn: Turn) => turn.end.signal.aborted || this.age(turn) >= TURN_MS;
    for (const held of [this.turns, this.latest])
      for (const [key, turn] of held) if (gone(turn)) held.delete(key);
    for (const [key, { turn }] of this.grants) if (gone(turn)) this.grants.delete(key);
    this.turns.set(digest, {
      botId,
      topic,
      window,
      sentAt,
      end: new AbortController(),
      refused: false,
    });
  }

  /** A clock set back makes a message older than anything it could have started. */
  private age({ sentAt }: Turn): number {
    const age = this.now() - sentAt;
    return age < 0 ? Infinity : age;
  }

  private async request(
    asked: DeviceRequest,
    permit: AbortSignal,
  ): Promise<Record<string, unknown>> {
    switch (asked.method) {
      case "device.authorize":
        return this.authorize(asked, permit);
      case "device.exec":
        return this.exec(asked, permit);
      case "device.cancel": {
        // Also once the command's turn is over, so by its conversation and not by the turn.
        const { exec_id } = read(cancelSchema, asked.params);
        const command = this.commands.get(exec_id);
        if (command?.place !== placeKey(asked)) return { cancelled: false };
        command.running.cancel();
        return { cancelled: true };
      }
      case "device.release": {
        const { grant } = read(releaseSchema, asked.params);
        const own = this.grants.get(grant)?.turn;
        const released = own !== undefined && own === this.turns.get(asked.turn);
        if (released) this.grants.delete(grant);
        return { released };
      }
    }
  }

  /** The turn a request belongs to, while it may still ask for anything. */
  private turnOf({ turn: digest, botId, topic }: DeviceRequest): Turn {
    const turn = this.turns.get(digest);
    if (!turn || turn.botId !== botId || turn.topic !== topic)
      throw new Refusal("This turn did not start on this computer");
    if (turn.end.signal.aborted) throw new Refusal("This turn is over on this computer");
    const key = placeKey(turn);
    const latest = this.latest.get(key);
    if (latest !== turn) {
      latest?.end.abort();
      this.latest.set(key, turn);
    }
    return turn;
  }

  private async authorize(asked: DeviceRequest, permit: AbortSignal) {
    const { account } = this;
    const turn = this.turnOf(asked);
    if (account === null) throw new Refusal("Nobody is signed in on this computer");
    const about = this.asked(turn.botId, account);
    const full = this.options.consents.full(about);
    if (turn.window === null && !full)
      throw new Refusal("This Bot has no full access on this computer");
    // A Bot with full access asks for as long as its turn may last.
    if (this.age(turn) >= (full ? TURN_MS : OPENS_MS))
      throw new Refusal("The message was sent too long ago");
    const params = read(authorizeSchema, asked.params);
    if (params.tool === SCREEN_TOOL && !full)
      return {
        denied: true,
        reason: "The person has not given this Bot the screen of this computer",
      };
    const command = named(params);
    const signal = AbortSignal.any([permit, turn.end.signal, AbortSignal.timeout(ASK_MS)]);
    while (this.options.consents.answer(about) === null && !turn.refused) {
      const open = this.asking.get(turn.botId);
      if (open) await until(signal, open);
      else {
        const mine = this.askPerson(turn, about, command, signal).finally(() =>
          this.asking.delete(turn.botId),
        );
        this.asking.set(turn.botId, mine);
        await mine;
      }
      // The answer took its time, and everything it stands on may have changed meanwhile.
      if (permit.aborted || turn.end.signal.aborted || this.link.refusal() !== null)
        throw new Refusal("This turn is over on this computer");
      if (signal.aborted) turn.refused = true;
    }
    if (this.options.consents.answer(about) !== true)
      return { denied: true, reason: "The person has not allowed this Bot on this computer" };
    this.answer(about, true);
    const grant = randomBytes(32).toString("hex");
    this.grants.set(grant, { turn, command });
    return {
      grant,
      // For this call alone, so each later one of the turn says what it is.
      scope: "once",
      expires_in_s: Math.floor((TURN_MS - this.age(turn)) / 1000),
    };
  }

  private async askPerson(
    turn: Turn,
    about: Asked,
    command: string,
    signal: AbortSignal,
  ): Promise<void> {
    const { window } = turn;
    const name = window === null ? null : await this.options.botName(turn.botId).catch(() => null);
    const host = new URL(this.options.server).host;
    const verdict =
      name === null || window === null
        ? "unasked"
        : await this.options.questions.ask(
            (open) => this.options.ask({ host, bot: name, command }, window, open),
            signal,
          );
    if (signal.aborted) return;
    if (verdict === "no") this.answer(about, false);
    // A rule that grew old while the box was up allows no yes.
    else if ((verdict === "yes" || verdict === "every") && this.link.refusal() === null) {
      if (verdict === "every") this.answer({ ...about, bot: EVERY_BOT }, true);
      this.answer(about, true);
    } else turn.refused = true;
  }

  private async exec(asked: DeviceRequest, permit: AbortSignal) {
    const { account } = this;
    const turn = this.turnOf(asked);
    const params = read(execSchema, asked.params);
    const age = this.age(turn);
    const call = this.grants.get(params.grant);
    if (call?.turn !== turn || age >= TURN_MS)
      throw new Refusal("This computer has not allowed this in this turn");
    const about = account === null ? null : this.asked(turn.botId, account);
    if (!about || this.options.consents.answer(about) !== true)
      throw new Refusal("This computer has not allowed this Bot");
    const { consents, machine, runs, server } = this.options;
    if (turn.window === null && !consents.full(about))
      throw new Refusal("This Bot has no full access on this computer");
    if (this.commands.has(params.exec_id)) throw new Refusal("This command runs already");

    const { command, login, stdin, cwd } = params;
    const running = runCommand({
      shell: machine.shell,
      script: command,
      login,
      folder: cwd ?? null,
      stdin: stdin ?? null,
      timeoutMs: Math.min(params.timeout_s * 1000, TURN_MS - age),
      env: machine.env(),
      home: machine.home,
      keep: machine.keeps && consents.full(about),
      wrote: (chunk) => runs.wrote(call, chunk),
    });
    const ended = runs.begin(call, {
      at: this.now(),
      server,
      bot: turn.botId,
      command: call.command,
      script: command,
    });
    this.commands.set(params.exec_id, { place: placeKey(turn), running });
    const over = AbortSignal.any([permit, turn.end.signal]);
    over.addEventListener("abort", running.cancel, { once: true });
    const { kept = [], ...result } = await running.done;
    over.removeEventListener("abort", running.cancel);
    this.commands.delete(params.exec_id);
    // The person may have taken full access back while the command ran.
    if (kept.length > 0 && consents.full(about))
      this.keepJob({ botId: turn.botId, ids: kept, ended, result: result.exit_code });
    else {
      for (const id of kept) endJob(id);
      ended(result.exit_code);
    }
    return { ...result };
  }
}

/** What a call is about: a terminal's command alone, else the act and its file, then the content. */
function named({ tool, summary, detail }: z.infer<typeof authorizeSchema>): string {
  if (!summary || (tool === "terminal" && detail)) return detail ?? "";
  return !detail || summary.includes(detail) ? summary : `${summary}\n${detail}`;
}

/** Waits for `work` or the end of `signal`, whichever comes first. */
function until(signal: AbortSignal, work: Promise<unknown>): Promise<void> {
  return new Promise((resolve) => {
    if (signal.aborted) return resolve();
    const done = () => {
      signal.removeEventListener("abort", done);
      resolve();
    };
    signal.addEventListener("abort", done, { once: true });
    work.then(done, done);
  });
}
