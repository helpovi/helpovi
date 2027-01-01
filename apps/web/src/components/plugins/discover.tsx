import type { CatalogPlugin } from "@helpovi/api/schemas/plugins";
import {
  type PluginFilter,
  pluginTitle,
  type useInstalledPlugins,
  usePluginCardLine,
  usePluginCatalog,
  usePluginKinds,
  usePluginWords,
} from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui/components/button";
import { FilterPills } from "@helpovi/ui/components/filter-pills";
import { SearchField } from "@helpovi/ui/components/search-field";
import { Switch } from "@helpovi/ui/components/switch";
import { cn } from "@helpovi/ui/lib/utils";
import { Check } from "lucide-react";
import { useDeferredValue, useId } from "react";

import { EmptyState, ListSkeleton, LoadError } from "@/components/states";
import { useBotNames } from "@/lib/use-bot-names";

import { PluginPicture } from "./picture";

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
  bots: ReturnType<typeof useInstalledPlugins>["bots"];
}) {
  const { t } = useTranslation();
  const hint = useId();
  const reviewedLabel = useId();
  const [typed, setTyped] = usePluginWords(filter, onFilter);
  const { catalog, plugins, total, categories } = usePluginCatalog(filter);
  const stale = useDeferredValue(catalog.isPlaceholderData);
  const kinds = usePluginKinds(categories, filter.category);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <div className="min-w-[min(100%,18rem)] flex-1">
          <SearchField
            id="plugin-search"
            label={t("plugins.search")}
            value={typed}
            onChange={setTyped}
            describedBy={hint}
          />
        </div>
        <div className="flex min-h-11 items-center gap-3 px-1 compact:min-h-0">
          <span id={reviewedLabel} className="text-subhead">
            {t("plugins.reviewed")}
          </span>
          <Switch
            id="plugins-reviewed"
            checked={filter.reviewed}
            label={t("plugins.reviewed")}
            onCheckedChange={(reviewed) => onFilter({ ...filter, reviewed })}
          />
        </div>
      </div>
      <p id={hint} className="px-1 text-footnote text-pretty text-ink-2">
        {t("plugins.searchHint")}
      </p>
      {kinds.length > 0 ? (
        <FilterPills
          label={t("plugins.kinds")}
          value={filter.category ?? "all"}
          options={kinds}
          onChange={(kind) => onFilter({ ...filter, category: kind === "all" ? undefined : kind })}
        />
      ) : null}

      {catalog.isPending ? (
        <ListSkeleton rows={6} />
      ) : catalog.isError ? (
        <LoadError message={t("plugins.loadFailed")} onRetry={() => void catalog.refetch()} />
      ) : (
        <>
          <p role="status" className="px-1 text-footnote text-ink-2 tabular-nums">
            {t("plugins.count", { count: total })}
          </p>
          {plugins.length === 0 ? (
            <EmptyState>{t("plugins.noMatch")}</EmptyState>
          ) : (
            <ul
              id="plugin-cards"
              aria-busy={stale || undefined}
              className={cn(
                "grid grid-cols-1 gap-3 min-[560px]:grid-cols-2 min-[1100px]:grid-cols-3 min-[900px]:gap-4",
                stale && "opacity-60",
              )}
            >
              {plugins.map((plugin) => (
                <PluginCard
                  key={plugin.name}
                  plugin={plugin}
                  bots={bots}
                  onOpen={() => onOpen(plugin.name)}
                />
              ))}
            </ul>
          )}
          {catalog.hasNextPage ? (
            <Button
              data-action="more-plugins"
              onClick={() => void catalog.fetchNextPage()}
              busy={catalog.isFetchingNextPage}
              className="mx-auto flex"
            >
              {t("plugins.more")}
            </Button>
          ) : null}
        </>
      )}
    </div>
  );
}

function PluginCard({
  plugin,
  bots,
  onOpen,
}: {
  plugin: CatalogPlugin;
  bots: ReturnType<typeof useInstalledPlugins>["bots"];
  onOpen: () => void;
}) {
  const line = usePluginCardLine(bots, useBotNames())(plugin);
  return (
    <li className="min-w-0">
      <button
        type="button"
        data-catalog-plugin={plugin.name}
        onClick={onOpen}
        className="card pressable flex h-full w-full flex-col overflow-hidden text-start"
      >
        <PluginPicture plugin={plugin} />
        <span className="flex flex-1 flex-col gap-1 px-4 pt-3 pb-3.5">
          <span lang="en" className="truncate font-heading text-body font-medium">
            {pluginTitle(plugin)}
          </span>
          {plugin.description ? (
            <span lang="en" className="line-clamp-2 text-footnote text-ink-2">
              {plugin.description}
            </span>
          ) : null}
          <span className="mt-auto pt-1.5 text-caption text-pretty text-ink-2">
            {line.has ? (
              <span className="flex items-center gap-1 font-medium text-ink">
                <Check className="size-3.5 shrink-0 text-success" aria-hidden />
                {line.text}
              </span>
            ) : (
              line.text
            )}
          </span>
        </span>
      </button>
    </li>
  );
}
