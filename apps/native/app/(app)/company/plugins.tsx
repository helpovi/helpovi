import type { InstalledPlugin } from "@helpovi/api/schemas/plugins";
import {
  parsePluginsSearch,
  pluginFilterOf,
  pluginFilterSearch,
  type PluginsSearch,
  useInstalledPlugins,
  usePluginInstalls,
} from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Page } from "@helpovi/ui-native/components/page";
import { Segmented } from "@helpovi/ui-native/components/segmented";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";

import { PluginSheet } from "@/components/abilities/plugin-sheet";
import { useBotNames } from "@/components/company/rule-change";
import { PluginDetailSheet } from "@/components/plugins/detail";
import { DiscoverPlugins } from "@/components/plugins/discover";
import { InstalledPluginsList } from "@/components/plugins/installed";
import { useRoomy } from "@/lib/device";
import { back } from "@/lib/go";

/**
 * Hermes's plugin catalog for the whole company, and what each Bot has. A plugin opens in a sheet
 * (`?plugin=`) with every Bot the person manages, each with its switch, so one plugin reaches
 * several Bots from one place. `?bot=` puts the Bot the person came from first.
 */
export default function PluginsScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const roomy = useRoomy();
  const search = parsePluginsSearch(useLocalSearchParams());
  const botName = useBotNames();
  const installed = useInstalledPlugins();
  const installs = usePluginInstalls(botName);
  /** One plugin of one Bot, and the catalog's sheet it was opened from, which comes back after it. */
  const [options, setOptions] = useState<{
    botId: string;
    name: string;
    from: string | undefined;
  } | null>(null);
  const [open, setOpen] = useState(false);
  const setFilter = ({ reviewed, ...filter }: Partial<PluginsSearch>) =>
    router.setParams({ ...filter, reviewed: reviewed ? "true" : undefined });

  const managed = installed.bots
    .find((bot) => bot.botId === options?.botId)
    ?.plugins?.find((plugin) => plugin.name === options?.name);
  const openOptions = (botId: string, plugin: InstalledPlugin) => {
    setOptions({ botId, name: plugin.name, from: search.plugin });
    setOpen(true);
    if (search.plugin) router.setParams({ plugin: undefined });
  };

  return (
    <Page
      title={t("plugins.title")}
      intro={t("plugins.intro")}
      onBack={() => back("/company")}
      full={roomy}
    >
      <Segmented
        look="view"
        surface="ground"
        legend={t("plugins.views.label")}
        value={search.view ?? "discover"}
        options={(["discover", "installed"] as const).map((value) => ({
          value,
          label: t(`plugins.views.${value}`),
        }))}
        onChange={(next) =>
          router.setParams({ view: next === "installed" ? "installed" : undefined })
        }
      />
      {search.view === "installed" ? (
        <InstalledPluginsList
          installed={installed}
          onOptions={openOptions}
          onDiscover={() => router.setParams({ view: undefined })}
        />
      ) : (
        <DiscoverPlugins
          filter={pluginFilterOf(search)}
          onFilter={(filter) => setFilter(pluginFilterSearch(filter))}
          onOpen={(plugin) => router.setParams({ plugin })}
          bots={installed.bots}
        />
      )}
      <PluginDetailSheet
        name={search.plugin}
        first={search.bot}
        installed={installed}
        installs={installs}
        onOptions={openOptions}
        onClose={() => router.setParams({ plugin: undefined })}
      />
      {options && managed ? (
        <PluginSheet
          key={`${options.botId}/${options.name}`}
          botId={options.botId}
          name={botName(options.botId)}
          plugin={managed}
          update={managed.update ?? undefined}
          open={open}
          onClose={() => {
            setOpen(false);
            if (options.from) router.setParams({ plugin: options.from });
          }}
        />
      ) : null}
    </Page>
  );
}
