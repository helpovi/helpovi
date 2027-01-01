import type { PluginFilter } from "./plugins.ts";

const PLUGIN = /^[a-z0-9][a-z0-9._-]{0,99}$/;

/** What the address of the plugins page asks for. */
export interface PluginsSearch {
  view?: "installed";
  q?: string;
  kind?: string;
  reviewed?: true;
  /** The open plugin, by its name in the catalog. */
  plugin?: string;
  /** The Bot the person came from. */
  bot?: string;
}

const text = (value: unknown) => (typeof value === "string" && value !== "" ? value : undefined);

/** Reads the page's address, where a phone writes `reviewed` as a word. */
export function parsePluginsSearch(search: Record<string, unknown>): PluginsSearch {
  const plugin = text(search.plugin);
  return {
    view: search.view === "installed" ? "installed" : undefined,
    q: text(search.q)?.slice(0, 100),
    kind: text(search.kind)?.slice(0, 40),
    reviewed: search.reviewed === true || search.reviewed === "true" ? true : undefined,
    plugin: plugin && PLUGIN.test(plugin) ? plugin : undefined,
    bot: text(search.bot),
  };
}

/** The catalog's filter as the page's address holds it. */
export const pluginFilterOf = (search: PluginsSearch): PluginFilter => ({
  query: search.q ?? "",
  category: search.kind,
  reviewed: search.reviewed === true,
});

export const pluginFilterSearch = (filter: PluginFilter): Partial<PluginsSearch> => ({
  q: filter.query || undefined,
  kind: filter.category,
  reviewed: filter.reviewed || undefined,
});
