import type { InstalledPlugin } from "@helpovi/api/schemas/plugins";
import { type PluginFilter, useInstalledPlugins, usePluginInstalls } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Segmented } from "@helpovi/ui/components/segmented";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { PluginSheet } from "@/components/abilities/plugin-sheet";
import { Page } from "@/components/page";
import { PluginDetailSheet } from "@/components/plugins/detail";
import { DiscoverPlugins } from "@/components/plugins/discover";
import { InstalledPluginsList } from "@/components/plugins/installed";
import { useBotNames } from "@/lib/use-bot-names";

const text = (value: unknown) => (typeof value === "string" && value !== "" ? value : undefined);
const PLUGIN = /^[a-z0-9][a-z0-9._-]{0,99}$/;

interface PluginsSearch {
  view?: "installed";
  q?: string;
  kind?: string;
  reviewed?: true;
  /** The open plugin, by its name in the catalog. */
  plugin?: string;
  /** The Bot the person came from. */
  bot?: string;
}

export const Route = createFileRoute("/_auth/company/plugins")({
  validateSearch: (search: Record<string, unknown>): PluginsSearch => {
    const plugin = text(search.plugin);
    return {
      view: search.view === "installed" ? "installed" : undefined,
      q: text(search.q)?.slice(0, 100),
      kind: text(search.kind)?.slice(0, 40),
      reviewed: search.reviewed === true ? true : undefined,
      plugin: plugin && PLUGIN.test(plugin) ? plugin : undefined,
      bot: text(search.bot),
    };
  },
  component: PluginsScreen,
});

/**
 * Hermes's plugin catalog for the whole company, and what each Bot has. A plugin opens in a sheet
 * (`?plugin=`) with every Bot the person manages, each with its install button or its switch, so one
 * plugin reaches several Bots from one place. `?bot=` puts the Bot the person came from first.
 */
function PluginsScreen() {
  const { t } = useTranslation();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const botName = useBotNames();
  const installed = useInstalledPlugins();
  const installs = usePluginInstalls(botName);
  const [options, setOptions] = useState<{ botId: string; name: string } | null>(null);
  const view = search.view ?? "discover";
  const change = (next: Partial<PluginsSearch>, replace = true) =>
    void navigate({ search: (now) => ({ ...now, ...next }), replace, resetScroll: false });

  const managed: InstalledPlugin | undefined = installed.bots
    .find((bot) => bot.botId === options?.botId)
    ?.plugins?.find((plugin) => plugin.name === options?.name);
  const openOptions = (botId: string, plugin: InstalledPlugin) =>
    setOptions({ botId, name: plugin.name });

  return (
    <Page
      title={t("plugins.title")}
      intro={t("plugins.intro")}
      back={{ to: "/company" }}
      width="wide"
    >
      <Segmented
        look="view"
        legend={t("plugins.views.label")}
        value={view}
        options={(["discover", "installed"] as const).map((value) => ({
          value,
          label: t(`plugins.views.${value}`),
          name: t(`plugins.views.${value}`),
        }))}
        onChange={(next) => change({ view: next === "installed" ? next : undefined })}
        className="max-w-80"
      />
      {view === "installed" ? (
        <InstalledPluginsList
          installed={installed}
          onOptions={openOptions}
          onDiscover={() => change({ view: undefined })}
        />
      ) : (
        <DiscoverPlugins
          filter={{
            query: search.q ?? "",
            category: search.kind,
            reviewed: search.reviewed === true,
          }}
          onFilter={(filter: PluginFilter) =>
            change({
              q: filter.query || undefined,
              kind: filter.category,
              reviewed: filter.reviewed || undefined,
            })
          }
          onOpen={(plugin) => change({ plugin }, false)}
          bots={installed.bots}
        />
      )}
      <PluginDetailSheet
        name={search.plugin}
        first={search.bot}
        installed={installed}
        installs={installs}
        onOptions={openOptions}
        onClose={() => change({ plugin: undefined })}
      />
      {options && managed ? (
        <PluginSheet
          key={`${options.botId}/${options.name}`}
          botId={options.botId}
          name={botName(options.botId)}
          plugin={managed}
          update={managed.update ?? undefined}
          onClose={() => setOptions(null)}
        />
      ) : null}
    </Page>
  );
}
