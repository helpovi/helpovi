import type { Bot } from "@helpovi/api/schemas/bots";
import type {
  CatalogPlugin,
  InstalledPlugin,
  InstalledPlugins,
} from "@helpovi/api/schemas/plugins";
import { useTranslation } from "@helpovi/i18n";
import { useEffect, useEffectEvent, useState } from "react";

import { useStoreWords } from "./abilities-tools.ts";
import { useOwner } from "./abilities.ts";
import {
  type PluginFilter,
  pluginFrom,
  pluginTitle,
  type useInstalledPlugins,
  usePluginForNewBots,
  type usePluginInstalls,
} from "./plugins.ts";

const TYPING_MS = 250;
const KINDS = new Set([
  "tools",
  "models",
  "automation",
  "memory",
  "general",
  "web",
  "platform",
  "voice",
]);

/** The words of the catalog's search field, which reach the filter once the typing pauses. */
export function usePluginWords(filter: PluginFilter, onFilter: (next: PluginFilter) => void) {
  const [typed, setTyped] = useState(filter.query);
  const search = useEffectEvent((query: string) => {
    if (query !== filter.query) onFilter({ ...filter, query });
  });
  useEffect(() => {
    const timer = setTimeout(() => search(typed.trim().slice(0, 100)), TYPING_MS);
    return () => clearTimeout(timer);
  }, [typed]);
  return [typed, setTyped] as const;
}

/** The kinds the catalog can be narrowed to, led by all of them; none while it names no kind. */
export function usePluginKinds(
  categories: readonly { name: string; count: number }[],
  chosen: string | undefined,
): { value: string; label: string; count?: number }[] {
  const { t } = useTranslation();
  const kindOf = (name: string, count: number) => ({
    value: name,
    label: KINDS.has(name) ? t(`plugins.kind.${name}`) : name,
    count,
  });
  const kinds = categories.map(({ name, count }) => kindOf(name, count));
  // The chosen kind stays pressable when the words leave nothing in it.
  if (chosen && !kinds.some((kind) => kind.value === chosen)) kinds.push(kindOf(chosen, 0));
  return kinds.length > 0 ? [{ value: "all", label: t("plugins.kind.all") }, ...kinds] : [];
}

/** The last line of a plugin's card: why it cannot run, which Bots have it, or whose it is. */
export function usePluginCardLine(
  bots: InstalledPlugins,
  botName: (botId: string) => string,
): (plugin: CatalogPlugin) => { text: string; has: boolean } {
  const { t, i18n } = useTranslation();
  const { tier } = useStoreWords();
  return (plugin) => {
    if (plugin.tooNew) return { text: t("abilities.plugins.store.tooNew"), has: false };
    if (!plugin.runsHere) return { text: t("plugins.wrongSystem"), has: false };
    const having = bots.filter((bot) => pluginFrom(plugin.name, bot.plugins));
    if (having.length === 0) return { text: tier(plugin), has: false };
    return {
      has: true,
      text:
        having.length > 2
          ? t("plugins.haveCount", { count: having.length })
          : t("plugins.has", {
              names: new Intl.ListFormat(i18n.language, { type: "unit" }).format(
                having.map((bot) => botName(bot.botId)),
              ),
            }),
    };
  };
}

/** What a plugin of the catalog says of itself: whose it is, and what it adds to a Bot. */
export function usePluginFacts() {
  const { t, i18n } = useTranslation();
  const { tier } = useStoreWords();
  const list = (items: string[]) =>
    new Intl.ListFormat(i18n.language, { type: "unit" }).format(items);
  return {
    meta: (plugin: CatalogPlugin): string =>
      [
        tier(plugin),
        plugin.maintainer
          ? t("abilities.plugins.store.by", { maintainer: plugin.maintainer })
          : null,
        plugin.version ? t("abilities.plugins.store.version", { version: plugin.version }) : null,
      ]
        .filter(Boolean)
        .join(" · "),
    adds: (plugin: CatalogPlugin): string[] =>
      [
        plugin.tools.length > 0
          ? t("abilities.plugins.store.tools", {
              count: plugin.tools.length,
              tools: list(plugin.tools),
            })
          : null,
        plugin.hooks > 0 ? t("plugins.hooks", { count: plugin.hooks }) : null,
        plugin.needsKeys.length > 0 ? t("plugins.keys", { keys: list(plugin.needsKeys) }) : null,
      ].filter((line) => line !== null),
  };
}

/** What stands under an installed plugin's name. */
export function useInstalledPluginLine(): (plugin: InstalledPlugin) => string | undefined {
  const { t } = useTranslation();
  return (plugin) => {
    if (plugin.removed) return t("abilities.plugins.removed");
    if (plugin.update) return t("abilities.plugins.hasUpdate");
    if (!plugin.fromCatalog) return t("abilities.plugins.fromGit");
    return plugin.version
      ? t("abilities.plugins.store.version", { version: plugin.version })
      : undefined;
  };
}

/** The Bots in the order of the person's own list, the one they came `first` from leading. */
export function pluginBotsInOrder(
  bots: InstalledPlugins,
  rows: readonly { id: string }[],
  first?: string,
): InstalledPlugins {
  const place = new Map(rows.map((row, index) => [row.id, index]));
  const at = (botId: string) => (botId === first ? -1 : (place.get(botId) ?? rows.length));
  return [...bots].sort((a, b) => at(a.botId) - at(b.botId));
}

/** One plugin of the catalog in every Bot the person manages, and its switches there. */
export function usePluginBots({
  plugin,
  first,
  rows,
  installed: { bots, pending, turn },
  installs,
}: {
  plugin: CatalogPlugin;
  /** The Bot the person came from, listed first. */
  first: string | undefined;
  rows: readonly { id: string; bot: Bot }[];
  installed: ReturnType<typeof useInstalledPlugins>;
  installs: ReturnType<typeof usePluginInstalls>;
}) {
  const { t } = useTranslation();
  const { owner, known } = useOwner();
  const later = usePluginForNewBots(plugin);
  /** The Bots marked while the person picks several; null while each has its switch. */
  const [picked, setPicked] = useState<ReadonlySet<string> | null>(null);

  const each = pluginBotsInOrder(bots, rows, first).map(({ botId, plugins }) => {
    const bot = rows.find((row) => row.id === botId)?.bot;
    const has = pluginFrom(plugin.name, plugins);
    const install = installs.of(botId, plugin.name);
    const running = !has && install !== undefined && !install.failed;
    // The catalog knows this server's system; a Bot on another computer may run it.
    const wrongSystem = !plugin.runsHere && (bot?.machine?.primary ?? true);
    return {
      botId,
      bot,
      has,
      on: has ? has.on : running,
      busy: running || (has !== undefined && pending(botId, has.name)),
      // Turning it on installs it first where the Bot does not have it.
      can: owner && (has !== undefined || (plugins !== null && !plugin.tooNew && !wrongSystem)),
      /** Hermes's reason, in English, for an install that failed; null when it gave none. */
      failed: !has && plugins !== null && install?.failed ? { why: install.why } : undefined,
      state: has
        ? t(has.on ? "plugins.on" : "plugins.off")
        : plugins === null
          ? t("plugins.offline")
          : running
            ? t("plugins.installing")
            : wrongSystem
              ? t("plugins.wrongSystem")
              : undefined,
    };
  });
  const change = ({ botId, has }: (typeof each)[number], on: boolean) => {
    if (has) turn(botId, has.name, on);
    else if (on) void installs.start(botId, plugin);
  };
  const able = each.filter((row) => row.can);
  const busy = able.some((row) => row.busy);

  return {
    owner,
    title: pluginTitle(plugin),
    note: plugin.tooNew
      ? t("abilities.plugins.store.tooNew")
      : known && !owner
        ? t("abilities.plugins.store.ownerOnly")
        : t("plugins.consent"),
    each,
    change,
    all: {
      on: able.length > 0 && able.every((row) => row.on),
      count: each.filter((row) => row.on).length,
      can: able.length > 0,
      busy,
      turn: (on: boolean) => {
        for (const row of able) if (row.on !== on) change(row, on);
      },
    },
    newBots: {
      on: later.on === true,
      can: owner && later.on !== undefined && (!plugin.tooNew || later.on),
      busy: later.busy,
      turn: later.turn,
    },
    pick: {
      picked,
      can: able.length > 0 && !busy,
      start: () => setPicked(new Set(each.filter((row) => row.on).map((row) => row.botId))),
      toggle: (botId: string) => {
        const next = new Set(picked);
        if (!next.delete(botId)) next.add(botId);
        setPicked(next);
      },
      cancel: () => setPicked(null),
      apply: () => {
        if (!picked) return;
        for (const row of able) if (row.on !== picked.has(row.botId)) change(row, !row.on);
        setPicked(null);
      },
    },
  };
}
