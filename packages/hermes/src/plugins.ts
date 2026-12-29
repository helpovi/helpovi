import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { stripVTControlCharacters } from "node:util";

import { z } from "zod";

import { appPluginName } from "./app-backends";
import type { BotConnection } from "./connection";
import type { HermesHub } from "./hub";
import { hermesProcessEnv } from "./install";
import { botHasKeys, isKeyName, saveNamedKey } from "./keys";
import { refreshServers } from "./mcp";
import { hermesCli, PLUGIN_NAME, readPluginCatalog } from "./plugin-catalog";
import { MEMORY_PROVIDER, PLUGIN } from "./plugin-links";
import { switchPlugin } from "./plugin-switch";
import { assertProfileName } from "./profile-name";
import { refreshPromptsAfterSave } from "./profiles";

// A Bot's plugins, through `hermes plugins`. Hermes finds a profile's plugins in that profile's own
// folder, and its dashboard routes act only for the profile the API host runs as, so these calls
// take the CLI with `-p`. Updates and removal take the
// gateway's `plugins.manage`, which acts for the Bot's own profile and says what an update adds.

// Helpovi sets up and keeps its own plugins and those of the company's apps; changing one here
// would cut the Bot or an app off.
const MANAGED = {
  has: (name: string) =>
    name === PLUGIN || name === MEMORY_PROVIDER || name.startsWith(appPluginName("")),
};
const INSTALL_TIMEOUT_MS = 10 * 60_000;
const JOB_KEPT_MS = 30 * 60_000;

function assertPluginName(name: string): void {
  if (!PLUGIN_NAME.test(name)) throw new Error(`Invalid plugin name: ${JSON.stringify(name)}`);
}

const installedSchema = z.array(
  z
    .object({
      name: z.string(),
      status: z.string(),
      version: z.string().nullish(),
      description: z.string().nullish(),
      source: z.string().nullish(),
      removed: z.unknown().nullish(),
    })
    .loose(),
);

export interface BotPlugin {
  name: string;
  description: string;
  version: string | null;
  enabled: boolean;
  /** From Hermes's curated catalog rather than a Git address someone gave. */
  fromCatalog: boolean;
  /** Taken out of the catalog since it was installed. */
  removed: boolean;
}

/** The plugins installed into a Bot's profile, each on or off, without the ones Helpovi keeps. */
export async function listBotPlugins(hub: HermesHub, profile: string): Promise<BotPlugin[]> {
  assertProfileName(profile);
  const rows = installedSchema.parse(
    JSON.parse(await hermesCli(hub, ["-p", profile, "plugins", "list", "--user", "--json"])),
  );
  return rows
    .filter((row) => !MANAGED.has(row.name))
    .map((row) => ({
      name: row.name,
      description: (row.description ?? "").trim(),
      version: row.version ?? null,
      enabled: row.status === "enabled",
      fromCatalog: (row.source ?? "").startsWith("catalog:"),
      removed: row.removed !== null && row.removed !== undefined,
    }));
}

/** Turns an installed plugin on or off for one Bot, never letting it replace Hermes's own tools. */
export async function setBotPluginEnabled(
  hub: HermesHub,
  profile: string,
  name: string,
  on: boolean,
): Promise<boolean> {
  assertProfileName(profile);
  assertPluginName(name);
  if (MANAGED.has(name)) throw new Error(`${name} is managed by Helpovi`);
  await switchPlugin(hub, profile, name, on);
  await refreshPromptsAfterSave(hub, profile);
  return on;
}

type JobState = "running" | "done" | "failed";
export interface PluginInstall {
  state: JobState;
  /** Why Hermes did not install it, in its words, when it said. */
  why: string | null;
}
type InstallJob = PluginInstall & { name: string; at: number };
const installs = new WeakMap<BotConnection, Map<string, InstallJob>>();
// Every Bot's plugins put their packages into the one environment of a Hermes, so its installs run
// one after another.
const queues = new Map<string, Promise<void>>();

const OUTPUT_KEPT = 16_000;

/** The refusal in what `hermes plugins install` printed: from its `Error:` or `Blocked:` on. */
export function installRefusal(output: string): string | null {
  const text = stripVTControlCharacters(output);
  const at = Math.max(text.lastIndexOf("Error: "), text.lastIndexOf("Blocked: "));
  if (at < 0) return null;
  return note(text.slice(text.indexOf(": ", at) + 2).replace(/\s+/g, " ")) || null;
}

function install(hub: HermesHub, profile: string, name: string): Promise<PluginInstall> {
  return new Promise((resolve) => {
    let output = "";
    const child = spawn(
      hub.install.bin,
      ["-p", profile, "plugins", "install", name, "--enable", "--yes-deps"],
      {
        env: hermesProcessEnv(hub.install),
        stdio: ["ignore", "pipe", "pipe"],
        timeout: INSTALL_TIMEOUT_MS,
      },
    );
    const keep = (chunk: Buffer) => {
      output = (output + chunk.toString("utf8")).slice(-OUTPUT_KEPT);
    };
    child.stdout.on("data", keep);
    child.stderr.on("data", keep);
    child.on("error", () => resolve({ state: "failed", why: null }));
    child.on("close", (code) =>
      resolve(
        code === 0
          ? { state: "done", why: null }
          : { state: "failed", why: installRefusal(output) },
      ),
    );
  });
}

/**
 * Starts installing a catalog plugin into a Bot's profile and turning it on; the result names the
 * job to follow, the one already running when the same plugin is asked for again. `--yes-deps` is the
 * person's own consent to the plugin's Python packages, given by the install press after Helpovi
 * showed what the plugin adds. Hermes's scan still refuses a risky one.
 */
export function startPluginInstall(hub: HermesHub, profile: string, name: string): string {
  assertProfileName(profile);
  assertPluginName(name);
  const now = Date.now();
  const bot = hub.bot(profile);
  const jobs = installs.get(bot) ?? new Map<string, InstallJob>();
  installs.set(bot, jobs);
  for (const [id, job] of jobs) {
    if (job.state === "running" && job.name === name) return id;
    if (job.state !== "running" && now - job.at > JOB_KEPT_MS) jobs.delete(id);
  }
  const id = randomUUID();
  jobs.set(id, { name, state: "running", why: null, at: now });
  const { bin } = hub.install;
  const turn = (queues.get(bin) ?? Promise.resolve())
    .then(async (): Promise<PluginInstall> => {
      // A Bot renamed or removed while it waited is no longer where this install was asked for.
      if (!hub.isCurrent(bot)) return { state: "failed", why: null };
      const result = await install(hub, profile, name);
      if (result.state !== "done") return result;
      if (!hub.isCurrent(bot)) return { state: "failed", why: null };
      await refreshPromptsAfterSave(hub, profile).catch(() => undefined);
      return result;
    })
    .catch((): PluginInstall => ({ state: "failed", why: null }))
    .then((result) => void jobs.set(id, { name, ...result, at: Date.now() }));
  queues.set(bin, turn);
  void turn.then(() => {
    if (queues.get(bin) === turn) queues.delete(bin);
  });
  return id;
}

/** Where an install stands; a job this server does not know (after a restart) reads as failed. */
export function pluginInstallState(bot: BotConnection, id: string): PluginInstall {
  const job = installs.get(bot)?.get(id);
  return job ? { state: job.state, why: job.why } : { state: "failed", why: null };
}

// ── Updates, removal and keys ──────────────────────────────────────────────

const manage = <T>(
  bot: BotConnection,
  action: string,
  params: Record<string, unknown>,
  schema: z.ZodType<T>,
  timeoutMs?: number,
) => bot.call("plugins.manage", { action, ...params }, schema, timeoutMs);

const rowsSchema = z.object({
  plugins: z.array(
    z.object({
      name: z.string(),
      source: z.string(),
      status: z.string().nullish(),
      version: z.string().nullish(),
      description: z.string().nullish(),
      catalog_name: z.string().nullish(),
      update_available: z.boolean().nullish(),
      update_target: z.string().nullish(),
      catalog_version: z.string().nullish(),
      settings_schema: z.array(z.object({ type: z.string(), env: z.string().nullish() })).nullish(),
    }),
  ),
});
const autoSchema = z.object({ auto_apply: z.boolean() });

const ownRows = async (bot: BotConnection) =>
  (await manage(bot, "list", {}, rowsSchema)).plugins.filter(
    (row) => row.source !== "bundled" && !MANAGED.has(row.name),
  );

/** A plugin of a Bot, with the catalog's name for it and the newer version it could take. */
export interface InstalledPlugin extends BotPlugin {
  /** Its entry in the catalog; a plugin's own name can differ from it. */
  catalogName: string | null;
  update: { version: string | null } | null;
}

/** A Bot's plugins as its running gateway lists them, which starts no process for each Bot. */
export async function installedPlugins(
  hub: HermesHub,
  profile: string,
): Promise<InstalledPlugin[]> {
  const [rows, listed] = await Promise.all([
    ownRows(hub.bot(profile)),
    readPluginCatalog(hub).then(
      ({ names }) => names,
      () => null,
    ),
  ]);
  return rows
    .filter((row) => PLUGIN_NAME.test(row.name))
    .map((row) => ({
      name: row.name,
      catalogName: row.catalog_name ?? null,
      description: (row.description ?? "").trim(),
      version: row.version || null,
      enabled: row.status === "enabled",
      fromCatalog: Boolean(row.catalog_name),
      removed: Boolean(row.catalog_name && listed && !listed.has(row.catalog_name)),
      update: row.update_available ? { version: row.catalog_version ?? null } : null,
    }));
}

export interface PluginUpdates {
  /** Hermes looks once a day and installs what it finds, leaving out what needs a person. */
  auto: boolean;
  /** The plugins with a newer version, and that version where the catalog names one. */
  available: { name: string; version: string | null }[];
}

/** What Hermes knows of newer versions of a Bot's plugins, without asking the network for Git ones. */
export async function pluginUpdates(bot: BotConnection): Promise<PluginUpdates> {
  const [rows, auto] = await Promise.all([
    ownRows(bot),
    manage(bot, "auto_update", {}, autoSchema),
  ]);
  return {
    auto: auto.auto_apply,
    available: rows
      .filter((row) => row.update_available)
      .map((row) => ({ name: row.name, version: row.catalog_version ?? null })),
  };
}

/** Turns Hermes's daily plugin updates on or off for one Bot. */
export async function setPluginAutoUpdate(bot: BotConnection, on: boolean): Promise<boolean> {
  return (await manage(bot, "auto_update", { enable: on }, autoSchema)).auto_apply;
}

/** What came of updating one plugin. In every state but `updated` the plugin stayed as it was. */
export interface PluginUpdate {
  name: string;
  /**
   * `adds`: the new version does more than the installed one, so a person decides. `caution`:
   * Hermes's check found something a person may accept. `refused`: it found something nobody may.
   * `review`: one of these, found while updating every plugin, which does not say which.
   */
  state: "updated" | "current" | "adds" | "caution" | "refused" | "review" | "failed";
  /** What it adds or what the check found, or why it failed, in Hermes's words. */
  notes: string[];
}

const updateSchema = z.object({
  ok: z.boolean(),
  unchanged: z.boolean().nullish(),
  consent_required: z.boolean().nullish(),
  delta_lines: z.array(z.string()).nullish(),
  scan_blocked: z.boolean().nullish(),
  scan_verdict: z.string().nullish(),
  scan_findings: z.array(z.object({ description: z.string(), file: z.string() })).nullish(),
});
const updateAllSchema = z.object({
  results: z.array(
    z.object({
      name: z.string(),
      status: z.enum(["updated", "current", "failed", "needs_review"]),
      detail: z.string().nullish(),
    }),
  ),
});

const NOTES_SHOWN = 20;
const note = (text: string) => text.trim().slice(0, 300);
const reasonOf = (error: unknown) => (error instanceof Error ? [note(error.message)] : []);

async function updateOne(
  bot: BotConnection,
  name: string,
  accept: "adds" | "caution" | undefined,
): Promise<PluginUpdate> {
  const answer = await manage(
    bot,
    "update",
    {
      name,
      ...(accept === "adds" ? { accept_capabilities: true } : {}),
      ...(accept === "caution" ? { force: true } : {}),
    },
    updateSchema,
    INSTALL_TIMEOUT_MS,
  ).catch((error: unknown) => reasonOf(error));
  if (Array.isArray(answer)) return { name, state: "failed", notes: answer };
  if (answer.consent_required)
    return {
      name,
      state: "adds",
      notes: (answer.delta_lines ?? []).slice(0, NOTES_SHOWN).map(note),
    };
  if (answer.scan_blocked)
    return {
      name,
      state: answer.scan_verdict === "caution" ? "caution" : "refused",
      notes: (answer.scan_findings ?? [])
        .slice(0, NOTES_SHOWN)
        .map((finding) => note(`${finding.description} (${finding.file})`)),
    };
  return { name, state: answer.unchanged ? "current" : "updated", notes: [] };
}

async function updateEvery(bot: BotConnection): Promise<PluginUpdate[]> {
  const { results } = await manage(bot, "update_all", {}, updateAllSchema, INSTALL_TIMEOUT_MS);
  return results
    .filter((row) => !MANAGED.has(row.name))
    .map((row) => ({
      name: row.name,
      state: row.status === "needs_review" ? "review" : row.status,
      notes: row.detail ? [note(row.detail)] : [],
    }));
}

type UpdateJob = { state: JobState; at: number; results: PluginUpdate[] };
const updates = new WeakMap<BotConnection, Map<string, UpdateJob>>();

/**
 * Starts updating one plugin, or with no `name` every one that has an update; the result names the
 * job to follow, because a download can outlast a request. `accept` is a person's yes to what an
 * earlier try of the same plugin answered. Helpovi's own plugins are refused.
 */
export function startPluginUpdate(
  hub: HermesHub,
  profile: string,
  { name, accept }: { name?: string; accept?: "adds" | "caution" },
): string {
  if (name !== undefined) {
    assertPluginName(name);
    if (MANAGED.has(name)) throw new Error(`${name} is managed by Helpovi`);
  }
  const bot = hub.bot(profile);
  const jobs = updates.get(bot) ?? new Map<string, UpdateJob>();
  updates.set(bot, jobs);
  const now = Date.now();
  for (const [id, job] of jobs) if (now - job.at > JOB_KEPT_MS) jobs.delete(id);
  const id = randomUUID();
  jobs.set(id, { state: "running", at: now, results: [] });
  const settle = (state: JobState, results: PluginUpdate[]) =>
    jobs.set(id, { state, at: Date.now(), results });
  void (async () => {
    const results =
      name === undefined ? await updateEvery(bot) : [await updateOne(bot, name, accept)];
    if (results.some((each) => each.state === "updated"))
      await refreshPromptsAfterSave(hub, profile);
    settle("done", results);
  })().catch(() => settle("failed", []));
  return id;
}

/** Where an update stands; a job this server does not know (after a restart) reads as failed. */
export function pluginUpdateState(
  bot: BotConnection,
  id: string,
): { state: JobState; results: PluginUpdate[] } {
  const job = updates.get(bot)?.get(id);
  return job ? { state: job.state, results: job.results } : { state: "failed", results: [] };
}

/** The Bot has no such plugin of its own: not installed, part of Hermes, or kept by Helpovi. */
export class PluginUnknown extends Error {
  constructor() {
    super("The Bot has no such plugin");
    this.name = "PluginUnknown";
  }
}

async function ownPlugin(bot: BotConnection, name: string) {
  const row = (await ownRows(bot)).find((each) => each.name === name);
  if (!row) throw new PluginUnknown();
  return row;
}

/** Removes an installed plugin with its settings and sign-in; the keys a person saved stay. */
export async function removePlugin(hub: HermesHub, profile: string, name: string): Promise<void> {
  const bot = hub.bot(profile);
  await ownPlugin(bot, name);
  await manage(bot, "remove", { name }, z.object({ ok: z.literal(true) }), 60_000);
  await refreshPromptsAfterSave(hub, profile);
}

/** The keys an installed plugin reads and whether the Bot holds each; never a value. */
export async function pluginKeys(
  hub: HermesHub,
  profile: string,
  name: string,
): Promise<{ name: string; saved: boolean }[]> {
  const row = await ownPlugin(hub.bot(profile), name);
  const entry = (await readPluginCatalog(hub)).plugins.find(
    (each) => each.name === (row.catalog_name ?? row.name),
  );
  const asked = new Set([
    ...(entry?.needsKeys ?? []),
    ...(row.settings_schema ?? []).flatMap(({ type, env }) =>
      type === "secret" && env ? env : [],
    ),
  ]);
  const names = [...asked].filter(isKeyName);
  if (names.length === 0) return [];
  const held = await botHasKeys(hub.api, profile, names);
  return names.map((key) => ({ name: key, saved: held.has(key) }));
}

/** Saves a key an installed plugin reads, in the Bot's credential store, for the plugin alone. */
export async function savePluginKey(
  hub: HermesHub,
  profile: string,
  plugin: string,
  name: string,
  value: string,
): Promise<void> {
  if (!(await pluginKeys(hub, profile, plugin)).some((key) => key.name === name))
    throw new PluginUnknown();
  await saveNamedKey(hub.api, profile, name, value);
  const bot = hub.bot(profile);
  await bot.call("reload.env", {}, z.unknown()).catch(() => undefined);
  refreshServers(bot);
}
