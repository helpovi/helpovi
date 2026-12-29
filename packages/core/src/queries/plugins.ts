import type { InstalledPlugin, InstalledPlugins } from "@helpovi/api/schemas/plugins";
import { useTranslation } from "@helpovi/i18n";
import {
  keepPreviousData,
  useInfiniteQuery,
  useQueries,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useEffect, useEffectEvent, useRef, useState } from "react";

import { readableName } from "../knowledge/index.ts";
import { useApi } from "./api.ts";
import { changeCached } from "./change-cached.ts";

const PAGE = 24;
const quietly = { meta: { ownErrorState: true } };

/** What the catalog is narrowed to. */
export interface PluginFilter {
  query: string;
  category: string | undefined;
  /** Only what Hermes made or checked. */
  reviewed: boolean;
}

/** Hermes's plugin catalog a page at a time; what is shown stays while a changed filter loads. */
export function usePluginCatalog({ query, category, reviewed }: PluginFilter) {
  const { orpc } = useApi();
  const catalog = useInfiniteQuery({
    ...orpc.plugins.catalog.infiniteOptions({
      input: (offset: number) => ({
        query,
        reviewed,
        offset,
        limit: PAGE,
        ...(category ? { category } : {}),
      }),
      initialPageParam: 0,
      getNextPageParam: (page) => page.next ?? undefined,
    }),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60_000,
    ...quietly,
  });
  const first = catalog.data?.pages[0];
  return {
    catalog,
    plugins: catalog.data?.pages.flatMap((page) => page.plugins) ?? [],
    total: first?.total ?? 0,
    categories: first?.categories ?? [],
  };
}

/** One plugin of the catalog, by its name there; none asks nothing. */
export function usePluginEntry(name: string | undefined) {
  const { orpc } = useApi();
  return useQuery({
    ...orpc.plugins.entry.queryOptions({ input: { name: name ?? "-" } }),
    enabled: name !== undefined,
    staleTime: 5 * 60_000,
    ...quietly,
  });
}

/** The name a catalog plugin goes by: the title its maker gave it, or its name in words. */
export const pluginTitle = (plugin: { name: string; title: string }): string =>
  plugin.title === plugin.name ? readableName(plugin.name) : plugin.title;

/** The plugin a Bot has from this entry of the catalog, whose own name can differ from it. */
export const pluginFrom = (
  entry: string,
  plugins: readonly InstalledPlugin[] | null | undefined,
): InstalledPlugin | undefined =>
  plugins?.find((plugin) => (plugin.catalogName ?? plugin.name) === entry);

/** The plugins of every Bot the reader manages, and their switches. */
export function useInstalledPlugins() {
  const { t } = useTranslation();
  const { client, orpc, tell } = useApi();
  const queryClient = useQueryClient();
  const queryKey = orpc.plugins.installed.queryKey();
  const installed = useQuery({ ...orpc.plugins.installed.queryOptions(), ...quietly });
  const [pending, setPending] = useState<ReadonlySet<string>>(new Set());

  const put = (botId: string, name: string, on: boolean) =>
    changeCached<InstalledPlugins>(queryClient, queryKey, (bots) =>
      bots.map((bot) =>
        bot.botId === botId
          ? {
              ...bot,
              plugins:
                bot.plugins?.map((each) => (each.name === name ? { ...each, on } : each)) ?? null,
            }
          : bot,
      ),
    );

  const turn = async (botId: string, name: string, on: boolean): Promise<void> => {
    const key = `${botId}/${name}`;
    setPending((keys) => new Set(keys).add(key));
    await put(botId, name, on);
    try {
      await client.abilities.setPlugin({ botId, name, on });
      const input = { botId };
      void queryClient.invalidateQueries({ queryKey: orpc.abilities.plugins.queryKey({ input }) });
      void queryClient.invalidateQueries({ queryKey: orpc.abilities.tools.queryKey({ input }) });
    } catch {
      await put(botId, name, !on);
      tell({
        tone: "error",
        text: t("abilities.plugins.changeFailed", { plugin: readableName(name) }),
      });
    } finally {
      setPending((keys) => new Set([...keys].filter((each) => each !== key)));
    }
  };

  return {
    installed,
    bots: installed.data ?? [],
    pending: (botId: string, name: string) => pending.has(`${botId}/${name}`),
    turn: (botId: string, name: string, on: boolean) => void turn(botId, name, on),
  };
}

/** Whether Bots added later get this plugin of the catalog; `on` is undefined until it is known. */
export function usePluginForNewBots(plugin: { name: string; title: string }) {
  const { t } = useTranslation();
  const { client, orpc, tell } = useApi();
  const queryClient = useQueryClient();
  const queryKey = orpc.plugins.forNewBots.queryKey();
  const names = useQuery({ ...orpc.plugins.forNewBots.queryOptions(), ...quietly });
  const [busy, setBusy] = useState(false);
  const put = (on: boolean) =>
    changeCached<string[]>(queryClient, queryKey, (all) => [
      ...all.filter((each) => each !== plugin.name),
      ...(on ? [plugin.name] : []),
    ]);
  const turn = async (on: boolean): Promise<void> => {
    setBusy(true);
    await put(on);
    try {
      await client.plugins.setForNewBots({ name: plugin.name, on });
    } catch {
      await put(!on);
      tell({
        tone: "error",
        text: t("abilities.plugins.changeFailed", { plugin: pluginTitle(plugin) }),
      });
    } finally {
      setBusy(false);
    }
  };
  return {
    on: names.data?.includes(plugin.name),
    busy,
    turn: (on: boolean) => void turn(on),
  };
}

/** An install under way or one that failed; a finished one is among the Bot's plugins. */
interface Install {
  botId: string;
  /** The plugin's name in the catalog. */
  name: string;
  title: string;
  /** Null until the server took it on. */
  job: string | null;
  failed: boolean;
  why: string | null;
}

/** Kept with the workspace's data, so an install is still followed after its page was left. */
const INSTALLS = ["plugin-installs"];
const NONE: Install[] = [];

/** Installs catalog plugins into Bots, each followed to its end while the page is open. */
export function usePluginInstalls(botName: (botId: string) => string) {
  const { t } = useTranslation();
  const { client, orpc, tell } = useApi();
  const queryClient = useQueryClient();
  const installs =
    useQuery<Install[]>({
      queryKey: INSTALLS,
      queryFn: () => NONE,
      initialData: NONE,
      staleTime: Infinity,
      gcTime: Infinity,
    }).data ?? NONE;

  const same = (a: Install, b: Pick<Install, "botId" | "name">) =>
    a.botId === b.botId && a.name === b.name;
  const keep = (install: Install) =>
    queryClient.setQueryData<Install[]>(INSTALLS, (all = NONE) => [
      ...all.filter((each) => !same(each, install)),
      install,
    ]);
  const drop = (install: Install) =>
    queryClient.setQueryData<Install[]>(INSTALLS, (all = NONE) =>
      all.filter((each) => !same(each, install)),
    );

  const followed = installs.filter((each) => each.job !== null && !each.failed);
  const progress = useQueries({
    queries: followed.map(({ botId, job }) => ({
      ...orpc.abilities.pluginInstallState.queryOptions({ input: { botId, job: job ?? "-" } }),
      refetchInterval: (query: { state: { data?: { state: string } | undefined } }) =>
        query.state.data && query.state.data.state !== "running" ? (false as const) : 2_000,
      ...quietly,
    })),
  });

  // How many Bots took each plugin since its last message: one message for a whole round.
  const taken = useRef(new Map<string, number>());
  const settle = useEffectEvent(async () => {
    for (const [index, install] of followed.entries()) {
      const read = progress[index];
      if (read?.isError) keep({ ...install, failed: true });
      else if (read?.data?.state === "failed")
        keep({ ...install, failed: true, why: read.data.why });
      else if (read?.data?.state === "done") {
        // The Bot's own list shows it before the install is forgotten, so no Install button flashes.
        await queryClient.invalidateQueries({ queryKey: orpc.plugins.installed.queryKey() });
        const input = { botId: install.botId };
        void queryClient.invalidateQueries({
          queryKey: orpc.abilities.plugins.queryKey({ input }),
        });
        void queryClient.invalidateQueries({ queryKey: orpc.abilities.tools.queryKey({ input }) });
        drop(install);
        const count = (taken.current.get(install.name) ?? 0) + 1;
        const left = queryClient.getQueryData<Install[]>(INSTALLS) ?? NONE;
        if (left.some((each) => each.name === install.name && !each.failed)) {
          taken.current.set(install.name, count);
          continue;
        }
        taken.current.delete(install.name);
        tell({
          tone: "success",
          text:
            count > 1
              ? t("plugins.installedMany", { plugin: install.title, count })
              : t("plugins.installed", { plugin: install.title, name: botName(install.botId) }),
        });
      }
    }
  });
  const ended = progress
    .map((read) => (read.isError ? "error" : (read.data?.state ?? "running")))
    .join();
  useEffect(() => {
    void settle();
  }, [ended]);

  return {
    of: (botId: string, name: string) => installs.find((each) => same(each, { botId, name })),
    start: async (botId: string, plugin: { name: string; title: string }) => {
      const install: Install = {
        botId,
        name: plugin.name,
        title: pluginTitle(plugin),
        job: null,
        failed: false,
        why: null,
      };
      keep(install);
      try {
        const { job } = await client.abilities.pluginInstall({ botId, name: plugin.name });
        keep({ ...install, job });
      } catch {
        keep({ ...install, failed: true });
      }
    },
  };
}
