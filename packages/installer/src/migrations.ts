import { copyFileSync, existsSync, rmSync } from "node:fs";
import { join } from "node:path";

import { z } from "zod";

import { packageParts, type Layout } from "./layout";
import { run } from "./run";

const trialSchema = z.object({ applied: z.array(z.string()), problems: z.array(z.string()) });

export type Trial = { ok: true; applied: number; ms: number } | { ok: false; problem: string };

export const lastLines = (text: string) => text.trim().split("\n").slice(-5).join("\n");

const checkOf = (root: string) => join(packageParts(root).server, "check-migrations.mjs");

/** Whether the package at `root` brings the program `migrateCopy` runs. */
export const canMigrate = (root: string): boolean => existsSync(checkOf(root));

/** The Node an installation settled on; an image has only the one that runs this. */
export const nodeOf = (layout: Layout): string =>
  existsSync(layout.node) ? layout.node : process.execPath;

/**
 * Runs the migrations of the package at `root` on `file`, a copy of a company's database, with that
 * version's own code (`server/check-migrations.mjs`), which then has SQLite check the result.
 */
export async function migrateCopy(node: string, root: string, file: string): Promise<Trial> {
  const started = Date.now();
  const result = await run(node, [checkOf(root), file, packageParts(root).migrations], {
    timeoutMs: 30 * 60_000,
  });
  if (!result.ok) return { ok: false, problem: lastLines(result.stderr || result.stdout) };
  const line = result.stdout.trim().split("\n").at(-1) ?? "";
  let parsed: z.infer<typeof trialSchema>;
  try {
    parsed = trialSchema.parse(JSON.parse(line));
  } catch {
    return { ok: false, problem: lastLines(result.stdout) };
  }
  if (parsed.problems.length > 0)
    return { ok: false, problem: parsed.problems.slice(0, 5).join("\n") };
  return { ok: true, applied: parsed.applied.length, ms: Date.now() - started };
}

/** Copies the database at `from`, which nothing has open, without the journals of an earlier copy. */
export function copyClosed(from: string, to: string): void {
  for (const suffix of ["", "-wal", "-shm", "-journal"]) rmSync(to + suffix, { force: true });
  copyFileSync(from, to);
}
