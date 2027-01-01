import type { CatalogPlugin, InstalledPlugins } from "@helpovi/api/schemas/plugins";
import {
  type PluginFilter,
  pluginTitle,
  usePluginCardLine,
  usePluginCatalog,
  usePluginKinds,
  usePluginWords,
} from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { FilterPills } from "@helpovi/ui-native/components/filter-pills";
import { Icon } from "@helpovi/ui-native/components/icon";
import { ListGroup, Row } from "@helpovi/ui-native/components/list";
import { Pressable } from "@helpovi/ui-native/components/pressable";
import { SearchField } from "@helpovi/ui-native/components/search-field";
import { EmptyState, ListSkeleton, LoadError } from "@helpovi/ui-native/components/states";
import { Switch } from "@helpovi/ui-native/components/switch";
import { Text } from "@helpovi/ui-native/components/text";
import { Check } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { useBotNames } from "@/components/company/rule-change";

import { PluginPicture } from "./picture";

/** The least width of a card: one column on a phone, and as many as fit on an iPad. */
const CARD = 300;
const GAP = 12;

/** Hermes's catalog as cards: searched, narrowed to a kind or to what Hermes stands behind. */
export function DiscoverPlugins({
  filter,
  onFilter,
  onOpen,
  bots,
}: {
  filter: PluginFilter;
  onFilter: (next: PluginFilter) => void;
  onOpen: (name: string) => void;
  bots: InstalledPlugins;
}) {
  const { t } = useTranslation();
  const [typed, setTyped] = usePluginWords(filter, onFilter);
  const { catalog, plugins, total, categories } = usePluginCatalog(filter);
  const kinds = usePluginKinds(categories, filter.category);
  const lineOf = usePluginCardLine(bots, useBotNames());
  const [room, setRoom] = useState(0);
  const columns = Math.max(1, Math.floor((room + GAP) / (CARD + GAP)));
  const width = (room - GAP * (columns - 1)) / columns;
  const rows = Array.from({ length: Math.ceil(plugins.length / columns) }, (_, row) =>
    plugins.slice(row * columns, (row + 1) * columns),
  );

  return (
    <>
      <View className="gap-1.5">
        <SearchField
          testID="plugin-search"
          label={t("plugins.search")}
          surface="ground"
          value={typed}
          onChange={setTyped}
        />
        <Text size="footnote" tone="ink-2" className="px-1">
          {t("plugins.searchHint")}
        </Text>
      </View>
      <ListGroup>
        <Row
          title={t("plugins.reviewed")}
          trailing={
            <Switch
              testID="plugins-reviewed"
              checked={filter.reviewed}
              label={t("plugins.reviewed")}
              onCheckedChange={(reviewed) => onFilter({ ...filter, reviewed })}
            />
          }
        />
      </ListGroup>
      {kinds.length > 0 ? (
        <View className="-mx-4">
          <FilterPills
            label={t("plugins.kinds")}
            value={filter.category ?? "all"}
            options={kinds}
            onChange={(kind) =>
              onFilter({ ...filter, category: kind === "all" ? undefined : kind })
            }
          />
        </View>
      ) : null}
      {catalog.isPending ? (
        <ListSkeleton rows={6} />
      ) : catalog.isError ? (
        <LoadError message={t("plugins.loadFailed")} onRetry={() => void catalog.refetch()} />
      ) : (
        <>
          <Text
            size="footnote"
            tone="ink-2"
            accessibilityLiveRegion="polite"
            className="px-1 tabular-nums"
          >
            {t("plugins.count", { count: total })}
          </Text>
          {plugins.length === 0 ? (
            <View testID="plugins-no-match">
              <EmptyState title={t("plugins.noMatch")} />
            </View>
          ) : (
            <View
              accessibilityState={{ busy: catalog.isPlaceholderData }}
              onLayout={({ nativeEvent }) => setRoom(nativeEvent.layout.width)}
              className={catalog.isPlaceholderData ? "opacity-60" : ""}
              style={{ gap: GAP }}
            >
              {room === 0
                ? null
                : rows.map((row) => (
                    <View key={row[0]?.name} className="flex-row" style={{ gap: GAP }}>
                      {row.map((plugin) => (
                        <PluginCard
                          key={plugin.name}
                          plugin={plugin}
                          width={width}
                          line={lineOf(plugin)}
                          onOpen={() => onOpen(plugin.name)}
                        />
                      ))}
                    </View>
                  ))}
            </View>
          )}
          {catalog.hasNextPage ? (
            <View className="items-center">
              <Button
                testID="more-plugins"
                busy={catalog.isFetchingNextPage}
                onPress={() => void catalog.fetchNextPage()}
              >
                {t("plugins.more")}
              </Button>
            </View>
          ) : null}
        </>
      )}
    </>
  );
}

function PluginCard({
  plugin,
  width,
  line,
  onOpen,
}: {
  plugin: CatalogPlugin;
  /** In points: a width the cards share out themselves makes each far taller than it is. */
  width: number;
  line: { text: string; has: boolean };
  onOpen: () => void;
}) {
  const title = pluginTitle(plugin);
  return (
    <View style={{ width }}>
      <Pressable
        fill
        testID={`catalog-plugin-${plugin.name}`}
        accessibilityLabel={[title, plugin.description, line.text].filter(Boolean).join(", ")}
        onPress={onOpen}
        className="overflow-hidden rounded-3xl bg-elevated shadow-card"
      >
        <PluginPicture plugin={plugin} />
        <View className="grow gap-1 px-4 pt-3 pb-3.5">
          <Text strong numberOfLines={2} accessibilityLanguage="en">
            {title}
          </Text>
          {plugin.description ? (
            <Text size="footnote" tone="ink-2" numberOfLines={2} accessibilityLanguage="en">
              {plugin.description}
            </Text>
          ) : null}
          <View className="mt-auto flex-row items-center gap-1 pt-1.5">
            {line.has ? <Icon icon={Check} size={16} tone="success" /> : null}
            <Text
              size="caption"
              tone={line.has ? "ink" : "ink-2"}
              strong={line.has}
              className="flex-1"
            >
              {line.text}
            </Text>
          </View>
        </View>
      </Pressable>
    </View>
  );
}
