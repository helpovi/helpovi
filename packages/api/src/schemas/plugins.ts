import { z } from "zod";

import { botPluginSchema, pluginNameSchema } from "./abilities.ts";

/** How many plugins one page of the catalog holds at most. */
export const PLUGIN_PAGE_MAX = 60;

/** A picture's path on this server, which fetches it from GitHub so that no client does. */
const picture = z.string().startsWith("/plugin-images/");

/** An entry of Hermes's curated plugin catalog. */
export const catalogPluginSchema = z.object({
  name: pluginNameSchema,
  title: z.string(),
  description: z.string(),
  maintainer: z.string(),
  /** Hermes's review tier: `official`, `verified` or `community`. */
  tier: z.string(),
  /** Hermes's word for what it is for, such as `tools`, `web` or `automation`. */
  category: z.string(),
  version: z.string().nullable(),
  repo: z.url().nullable(),
  docsUrl: z.url().nullable(),
  image: picture.nullable(),
  screenshots: z.array(picture),
  /** The tools it adds, by their technical names. */
  tools: z.array(z.string()),
  /** How many points of the Bot's work it hooks into. */
  hooks: z.number().int().nonnegative(),
  /** Settings it reads from the environment, usually a service key. */
  needsKeys: z.array(z.string()),
  /** What its maintainers say does not work, or needs a further step. */
  knownIssues: z.array(z.string()),
  /** It takes another Hermes version than this installation runs. */
  tooNew: z.boolean(),
  /** Whether it works on this server's operating system. */
  runsHere: z.boolean(),
});
export type CatalogPlugin = z.infer<typeof catalogPluginSchema>;

export const pluginCatalogInputSchema = z.object({
  /** Words the name, maker, tools or English description hold; empty lists everything. */
  query: z.string().trim().max(100).default(""),
  category: z.string().trim().min(1).max(40).optional(),
  /** Only what Hermes made or checked itself, without the community's. */
  reviewed: z.boolean().default(false),
  offset: z.number().int().min(0).max(100_000).default(0),
  limit: z.number().int().min(1).max(PLUGIN_PAGE_MAX).default(24),
});

export const pluginCatalogSchema = z.object({
  plugins: z.array(catalogPluginSchema),
  /** How many match in all. */
  total: z.number().int().nonnegative(),
  /** Where the next page starts; null at the end. */
  next: z.number().int().positive().nullable(),
  /** The kinds that hold a match for the words, the largest first. */
  categories: z.array(z.object({ name: z.string(), count: z.number().int().positive() })),
});
export type PluginCatalog = z.infer<typeof pluginCatalogSchema>;

/** A plugin in a Bot, with the catalog's name for it and the newer version it could take. */
export const installedPluginSchema = botPluginSchema.extend({
  /** Its entry in the catalog, whose name can differ from the plugin's own; null for none. */
  catalogName: z.string().nullable(),
  /** The newer version; its number is null when the catalog gives none. */
  update: z.object({ version: z.string().nullable() }).nullable(),
});
export type InstalledPlugin = z.infer<typeof installedPluginSchema>;

/** What each Bot the caller manages has; `plugins` is null while its Hermes does not answer. */
export const installedPluginsSchema = z.array(
  z.object({ botId: z.string(), plugins: z.array(installedPluginSchema).nullable() }),
);
export type InstalledPlugins = z.infer<typeof installedPluginsSchema>;
