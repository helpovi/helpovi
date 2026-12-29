import { execFile } from "node:child_process";
import { promisify } from "node:util";

import { z } from "zod";

import type { HermesHub } from "./hub";
import { hermesProcessEnv } from "./install";

// Hermes's curated plugin catalog through `hermes plugins search --json`, which reads the published
// catalog with Hermes's own cache, list of removed plugins and offline copy.

const run = promisify(execFile);

/** Catalog and plugin names as Hermes writes them; never starting with "-", so never an option. */
export const PLUGIN_NAME = /^[a-z0-9][a-z0-9._-]{0,99}$/;

// Plugins for Hermes's own desktop app change a screen Helpovi never shows.
const HIDDEN_CATEGORIES = new Set(["desktop"]);
const CATALOG_KEPT_MS = 10 * 60_000;
// Hermes takes catalog pictures from GitHub alone, where an address holds the reviewed commit.
const PICTURE_HOSTS = /^(?:github\.com|(?:[a-z0-9-]+\.)*githubusercontent\.com)$/;
const PLATFORM_NAMES: Record<string, string> = { windows: "win32", macos: "darwin" };

export async function hermesCli(hub: HermesHub, args: string[]): Promise<string> {
  const { stdout } = await run(hub.install.bin, args, {
    env: hermesProcessEnv(hub.install),
    timeout: 90_000,
    // The whole catalog is over 8 MB and grows.
    maxBuffer: 64 << 20,
  });
  return stdout;
}

const capabilitiesSchema = z
  .object({
    provides_tools: z.array(z.string()).nullish(),
    provides_hooks: z.array(z.string()).nullish(),
    requires_env: z.array(z.union([z.string(), z.object({ name: z.string() }).loose()])).nullish(),
  })
  .loose();

const entrySchema = z
  .object({
    name: z.string(),
    sha: z.string().nullish(),
    title: z.string().nullish(),
    description: z.string().nullish(),
    maintainer: z.string().nullish(),
    tier: z.string().nullish(),
    category: z.string().nullish(),
    version: z.string().nullish(),
    repo: z.string().nullish(),
    docs_url: z.string().nullish(),
    image: z.string().nullish(),
    screenshots: z.array(z.string()).nullish(),
    platforms: z.array(z.string()).nullish(),
    capabilities: capabilitiesSchema.nullish(),
    known_issues: z.array(z.string()).nullish(),
    needs_newer_hermes: z.unknown().nullish(),
  })
  .loose();

export interface CatalogPlugin {
  name: string;
  /** The reviewed commit it installs from. */
  sha: string;
  title: string;
  description: string;
  maintainer: string;
  /** Hermes's review tier: `official`, `verified` or `community`. */
  tier: string;
  category: string;
  version: string | null;
  repo: string | null;
  docsUrl: string | null;
  /** The address of its picture on GitHub. */
  image: string | null;
  screenshots: string[];
  tools: string[];
  hooks: number;
  /** Settings it reads from the environment, usually a service key. */
  needsKeys: string[];
  /** What its maintainers say does not work, or needs a further step. */
  knownIssues: string[];
  /** The entry takes another Hermes version than this installation runs. */
  tooNew: boolean;
  /** Whether it works on this server's operating system. */
  runsHere: boolean;
}

const httpsOrNull = (value: string | null | undefined): string | null =>
  value?.startsWith("https://") ? value : null;

/** Whether an address is one Hermes allows for a catalog picture. */
export function isPictureAddress(value: string): boolean {
  const url = URL.parse(value);
  return url?.protocol === "https:" && PICTURE_HOSTS.test(url.hostname) && url.port === "";
}

export function catalogPlugin(
  entry: z.infer<typeof entrySchema>,
  platform: string = process.platform,
): CatalogPlugin {
  const platforms = entry.platforms ?? [];
  return {
    name: entry.name,
    sha: entry.sha ?? "",
    title: entry.title?.trim() || entry.name,
    description: (entry.description ?? "").trim(),
    maintainer: (entry.maintainer ?? "").trim(),
    tier: (entry.tier ?? "community").trim(),
    category: (entry.category ?? "").trim() || "general",
    version: entry.version || null,
    repo: httpsOrNull(entry.repo),
    docsUrl: httpsOrNull(entry.docs_url),
    image: entry.image && isPictureAddress(entry.image) ? entry.image : null,
    screenshots: (entry.screenshots ?? []).filter(isPictureAddress),
    tools: entry.capabilities?.provides_tools ?? [],
    hooks: entry.capabilities?.provides_hooks?.length ?? 0,
    needsKeys: (entry.capabilities?.requires_env ?? []).map((key) =>
      typeof key === "string" ? key : key.name,
    ),
    knownIssues: (entry.known_issues ?? []).map((issue) => issue.trim()).filter(Boolean),
    tooNew: entry.needs_newer_hermes !== null && entry.needs_newer_hermes !== undefined,
    runsHere:
      platforms.length === 0 ||
      platforms.some(
        (name) => (PLATFORM_NAMES[name.toLowerCase()] ?? name.toLowerCase()) === platform,
      ),
  };
}

export interface PluginCatalog {
  /** The plugins a Bot can use, the ones Hermes vouches for first. */
  plugins: CatalogPlugin[];
  /** Every name Hermes lists, those left out of `plugins` included. */
  names: ReadonlySet<string>;
}

const TIERS = ["official", "verified"];
const rank = ({ tier }: CatalogPlugin) => {
  const at = TIERS.indexOf(tier);
  return at < 0 ? TIERS.length : at;
};

const byTrust = (a: CatalogPlugin, b: CatalogPlugin) =>
  Number(b.runsHere && !b.tooNew) - Number(a.runsHere && !a.tooNew) ||
  rank(a) - rank(b) ||
  Number(b.image !== null) - Number(a.image !== null) ||
  a.title.localeCompare(b.title, "en");

const kept = new WeakMap<HermesHub, { at: number; catalog: Promise<PluginCatalog> }>();

/** Hermes's catalog, read once for everybody who browses it within ten minutes. */
export function readPluginCatalog(hub: HermesHub): Promise<PluginCatalog> {
  const now = Date.now();
  const last = kept.get(hub);
  if (last && now - last.at < CATALOG_KEPT_MS) return last.catalog;
  const catalog = hermesCli(hub, ["plugins", "search", "--json"]).then((out) => {
    const { results } = z.object({ results: z.array(entrySchema) }).parse(JSON.parse(out));
    return {
      names: new Set(results.map((entry) => entry.name)),
      plugins: results
        .filter((entry) => PLUGIN_NAME.test(entry.name))
        .filter((entry) => !HIDDEN_CATEGORIES.has((entry.category ?? "").trim()))
        .map((entry) => catalogPlugin(entry))
        .sort(byTrust),
    };
  });
  kept.set(hub, { at: now, catalog });
  catalog.catch(() => {
    if (kept.get(hub)?.catalog === catalog) kept.delete(hub);
  });
  return catalog;
}

const plain = (text: string) => text.toLowerCase().replace(/[-_\s]+/g, " ");

/**
 * The plugins that hold every word, a match in the name or title before one in the tools and one in
 * the description last; within each the catalog's own order. No words match everything.
 */
export function searchPlugins(plugins: readonly CatalogPlugin[], query: string): CatalogPlugin[] {
  const words = plain(query).split(" ").filter(Boolean);
  if (words.length === 0) return [...plugins];
  const found: CatalogPlugin[][] = [[], [], []];
  for (const plugin of plugins) {
    const name = plain(`${plugin.name} ${plugin.title}`);
    const about = `${name} ${plain(`${plugin.maintainer} ${plugin.tools.join(" ")}`)}`;
    const all = `${about} ${plain(plugin.description)}`;
    const place = [name, about, all].findIndex((text) =>
      words.every((word) => text.includes(word)),
    );
    found[place]?.push(plugin);
  }
  return found.flat();
}
