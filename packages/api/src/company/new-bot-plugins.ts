import { setTimeout as wait } from "node:timers/promises";

import type { Database } from "@helpovi/db";
import { newBotPlugin } from "@helpovi/db/schema/plugins";
import { eq } from "drizzle-orm";

import { runPluginAction, runToolAction } from "./ability-dispatch";
import { BindingError } from "./bindings";
import type { CompanySource } from "./installations";

const LOOK_EVERY_MS = 2_000;

/** The catalog names of the plugins every Bot added later gets. */
export async function newBotPlugins(db: Database): Promise<string[]> {
  const rows = await db.select({ name: newBotPlugin.name }).from(newBotPlugin);
  return rows.map(({ name }) => name).sort();
}

export async function setNewBotPlugin(
  db: Database,
  name: string,
  on: boolean,
  by: string | null,
): Promise<void> {
  if (on) await db.insert(newBotPlugin).values({ name, setBy: by }).onConflictDoNothing();
  else await db.delete(newBotPlugin).where(eq(newBotPlugin.name, name));
}

/**
 * Installs those plugins into a Bot that has just been added, one after another; returns the ones
 * Hermes did not install, whose switch the plugin's page then shows off. One the Bot already has
 * stays as it is, on or off: a copy brings the choices of the Bot it was made from.
 */
export async function giveNewBotPlugins(
  source: CompanySource,
  botId: string,
  every = LOOK_EVERY_MS,
): Promise<string[]> {
  const names = await newBotPlugins(source.db);
  if (names.length === 0) return [];
  const { plugins } = await runPluginAction(source, botId, { op: "installed" });
  const has = new Set(plugins.map((plugin) => plugin.catalogName ?? plugin.name));
  const missed: string[] = [];
  for (const name of names.filter((each) => !has.has(each))) {
    const done = await install(source, botId, name, every).catch(() => false);
    if (!done) missed.push(name);
  }
  return missed;
}

async function install(
  source: CompanySource,
  botId: string,
  name: string,
  every: number,
): Promise<boolean> {
  const started = await runToolAction(source, botId, { op: "pluginInstall", name });
  if (started.op !== "pluginInstall") throw new BindingError("mismatch");
  // Hermes ends an install that takes too long, so this ends with it.
  for (;;) {
    await wait(every, undefined, { ref: false });
    const now = await runToolAction(source, botId, { op: "pluginInstallState", job: started.job });
    if (now.op !== "pluginInstallState") throw new BindingError("mismatch");
    if (now.state !== "running") return now.state === "done";
  }
}
