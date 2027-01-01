import type { CatalogPlugin, InstalledPlugin } from "@helpovi/api/schemas/plugins";
import {
  pluginTitle,
  type useInstalledPlugins,
  usePluginBots,
  usePluginEntry,
  usePluginFacts,
  type usePluginInstalls,
} from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { hueForBot } from "@helpovi/tokens";
import { Button, buttonVariants, IconButton } from "@helpovi/ui/components/button";
import { Switch } from "@helpovi/ui/components/switch";
import { cn } from "@helpovi/ui/lib/utils";
import { Ellipsis, ExternalLink } from "lucide-react";
import { useState } from "react";

import { BotFace } from "@/components/bot-face";
import { Sheet } from "@/components/bot-page/sheet";
import { BotCheckRow } from "@/components/group/bot-check-row";
import { useBotMachines } from "@/components/roster/machines";
import { ListGroup, Row } from "@/components/settings/list";
import { useShell } from "@/components/shell/shell-context";
import { EmptyState, ListSkeleton, LoadError, Notice } from "@/components/states";
import { useBotNames } from "@/lib/use-bot-names";

import { pluginPicture } from "./picture";

type Installed = ReturnType<typeof useInstalledPlugins>;
type Installs = ReturnType<typeof usePluginInstalls>;

/** Longer descriptions fold, so the Bots under them stay in reach. */
const FOLDS_FROM = 420;

/** A plugin of the catalog in a sheet: what it is, a switch for each Bot and one for all of them. */
export function PluginDetailSheet({
  name,
  first,
  installed,
  installs,
  onOptions,
  onClose,
}: {
  /** The plugin's name in the catalog; none closes the sheet. */
  name: string | undefined;
  /** The Bot the person came from, listed first. */
  first: string | undefined;
  installed: Installed;
  installs: Installs;
  onOptions: (botId: string, plugin: InstalledPlugin) => void;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const { meta } = usePluginFacts();
  const entry = usePluginEntry(name);
  const plugin = entry.data;
  return (
    <Sheet
      open={name !== undefined}
      onOpenChange={(open) => !open && onClose()}
      width="wide"
      title={plugin ? <span lang="en">{pluginTitle(plugin)}</span> : t("plugins.title")}
      description={plugin ? meta(plugin) : undefined}
    >
      {entry.isPending ? (
        <ListSkeleton rows={4} />
      ) : !plugin ? (
        entry.error && "code" in entry.error && entry.error.code === "NOT_FOUND" ? (
          <EmptyState quiet>{t("plugins.gone")}</EmptyState>
        ) : (
          <LoadError message={t("plugins.loadFailed")} onRetry={() => void entry.refetch()} />
        )
      ) : (
        <div className="space-y-5 pb-1" data-plugin-detail={plugin.name}>
          <Pictures plugin={plugin} />
          <About plugin={plugin} />
          <Adds plugin={plugin} />
          {plugin.knownIssues.length > 0 ? (
            <Notice tone="warning">
              <p className="font-medium">{t("plugins.issues")}</p>
              <ul lang="en" className="mt-1 list-disc space-y-1 ps-4 text-footnote">
                {plugin.knownIssues.map((issue) => (
                  <li key={issue} className="[overflow-wrap:anywhere]">
                    {issue}
                  </li>
                ))}
              </ul>
            </Notice>
          ) : null}
          {plugin.category === "memory" ? (
            <p className="px-1 text-footnote text-pretty text-ink-2">{t("plugins.memoryNote")}</p>
          ) : null}
          <PluginBots
            plugin={plugin}
            first={first}
            installed={installed}
            installs={installs}
            onOptions={onOptions}
          />
        </div>
      )}
    </Sheet>
  );
}

function Pictures({ plugin }: { plugin: CatalogPlugin }) {
  const { t } = useTranslation();
  const [failed, setFailed] = useState<ReadonlySet<string>>(new Set());
  const all = plugin.screenshots.length > 0 ? plugin.screenshots : [plugin.image];
  const shown = all.filter((path) => path !== null).filter((path) => !failed.has(path));
  if (shown.length === 0) return null;
  return (
    <ul
      // A row that scrolls is reachable by the keyboard.
      tabIndex={shown.length > 1 ? 0 : undefined}
      className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 [scrollbar-width:none] min-[900px]:-mx-7 min-[900px]:px-7"
    >
      {shown.map((path, index) => (
        <li
          key={path}
          className={cn("flex-none snap-center", shown.length > 1 ? "w-[85%]" : "w-full")}
        >
          <img
            src={pluginPicture(path)}
            alt={t("plugins.picture", { number: index + 1, plugin: pluginTitle(plugin) })}
            loading="lazy"
            decoding="async"
            onError={() => setFailed((paths) => new Set(paths).add(path))}
            className="aspect-[2/1] w-full rounded-xl bg-fill-1 object-contain"
          />
        </li>
      ))}
    </ul>
  );
}

function About({ plugin }: { plugin: CatalogPlugin }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const folds = plugin.description.length > FOLDS_FROM;
  const link = plugin.docsUrl ?? plugin.repo;
  if (!plugin.description && !link) return null;
  return (
    <div className="px-1">
      {plugin.description ? (
        <p
          lang="en"
          className={cn(
            "text-subhead text-pretty [overflow-wrap:anywhere] whitespace-pre-line text-ink-2 select-text",
            folds && !open && "line-clamp-5",
          )}
        >
          {plugin.description}
        </p>
      ) : null}
      <div className="-ms-4 mt-1 flex flex-wrap">
        {folds ? (
          <Button variant="accent" aria-expanded={open} onClick={() => setOpen(!open)}>
            {t(open ? "plugins.showLess" : "plugins.showAll")}
          </Button>
        ) : null}
        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "accent" }), "focus-visible:-outline-offset-2")}
          >
            {t("abilities.plugins.store.docs")}
            <ExternalLink aria-hidden />
          </a>
        ) : null}
      </div>
    </div>
  );
}

function Adds({ plugin }: { plugin: CatalogPlugin }) {
  const { t } = useTranslation();
  const lines = usePluginFacts().adds(plugin);
  if (lines.length === 0) return null;
  return (
    <div className="rounded-xl bg-fill-1 px-4 py-3">
      <p className="text-subhead font-medium">{t("abilities.plugins.store.adds")}</p>
      <ul className="mt-1.5 flex flex-col gap-1 text-footnote text-pretty [overflow-wrap:anywhere] text-ink-2">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  );
}

function PluginBots({
  plugin,
  first,
  installed,
  installs,
  onOptions,
}: {
  plugin: CatalogPlugin;
  first: string | undefined;
  installed: Installed;
  installs: Installs;
  onOptions: (botId: string, plugin: InstalledPlugin) => void;
}) {
  const { t } = useTranslation();
  const { rows } = useShell().roster;
  const machines = useBotMachines();
  const botName = useBotNames();
  const { owner, title, note, each, change, all, newBots, pick } = usePluginBots({
    plugin,
    first,
    rows,
    installed,
    installs,
  });
  const { picked } = pick;
  const { installed: query, bots } = installed;

  if (query.isPending) return <ListSkeleton rows={2} />;
  if (query.isError)
    return <LoadError message={t("plugins.botsFailed")} onRetry={() => void query.refetch()} />;
  if (bots.length === 0)
    return <p className="px-1 text-subhead text-pretty text-ink-2">{t("plugins.noBots")}</p>;

  const newBotsRow = (
    <Row
      id="plugin-new-bots"
      title={t("plugins.newBots")}
      subtitle={t("plugins.newBotsDetail")}
      wrap
      trailing={
        <Switch
          checked={newBots.on}
          label={t("plugins.switchNew", { plugin: title })}
          disabled={!newBots.can}
          busy={newBots.busy}
          onCheckedChange={newBots.turn}
        />
      }
    />
  );

  return (
    <>
      {each.length > 1 ? (
        <ListGroup footer={note}>
          <Row
            id="plugin-all-bots"
            title={t("plugins.allBots")}
            subtitle={t("plugins.onCount", { count: all.count, total: each.length })}
            trailing={
              <Switch
                checked={all.on}
                label={t("plugins.switchAll", { plugin: title })}
                disabled={!all.can}
                busy={all.busy}
                onCheckedChange={all.turn}
              />
            }
          />
          {newBotsRow}
          {picked ? null : (
            <Row
              id="plugin-some-bots"
              title={t("plugins.someBots")}
              subtitle={t("plugins.someBotsDetail")}
              wrap
              trailing={
                <Button
                  data-action="pick-plugin-bots"
                  variant="secondary"
                  size="sm"
                  disabled={!pick.can}
                  onClick={pick.start}
                >
                  {t("plugins.pick")}
                </Button>
              }
            />
          )}
        </ListGroup>
      ) : null}
      {picked ? (
        <section aria-label={t("plugins.someBots")} className="space-y-3">
          <ul className="card overflow-hidden py-1">
            {each.map(({ botId, bot, can, on }, index) =>
              bot ? (
                <BotCheckRow
                  key={botId}
                  bot={bot}
                  machine={machines.get(botId)}
                  on={can ? picked.has(botId) : on}
                  locked={!can}
                  reason={can ? null : t("plugins.cannotPick")}
                  last={index === each.length - 1}
                  onToggle={() => pick.toggle(botId)}
                />
              ) : null,
            )}
          </ul>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={pick.cancel}>
              {t("accounts.cancel")}
            </Button>
            <Button data-action="apply-plugin-bots" variant="primary" onClick={pick.apply}>
              {t("plugins.apply")}
            </Button>
          </div>
        </section>
      ) : (
        <ListGroup title={t("plugins.bots")} footer={each.length > 1 ? undefined : note}>
          {each.length > 1 ? null : newBotsRow}
          {each.map((entry) => {
            const { botId, bot, has, failed } = entry;
            const machine = machines.get(botId);
            const name = machine?.botName ?? botName(botId);
            const state = failed ? (
              <span role="alert" className="text-danger">
                {failed.why ? (
                  <>
                    {t("abilities.plugins.store.refused", { reason: "" }).trim()}{" "}
                    <span lang="en" className="[overflow-wrap:anywhere]">
                      {failed.why}
                    </span>
                  </>
                ) : (
                  t("abilities.plugins.store.installFailed")
                )}
              </span>
            ) : (
              entry.state
            );
            return (
              <Row
                key={botId}
                id={`plugin-bot-${botId}`}
                wrap
                icon={
                  <span data-tile className="flex-none">
                    <BotFace botId={botId} hue={hueForBot(bot ?? { id: botId })} size={32} />
                  </span>
                }
                title={name}
                subtitle={state}
                trailing={
                  <span className="flex items-center gap-1">
                    {has && owner ? (
                      <IconButton
                        data-action="plugin-options"
                        label={t("abilities.plugins.manage", { plugin: title })}
                        onClick={() => onOptions(botId, has)}
                      >
                        <Ellipsis aria-hidden />
                      </IconButton>
                    ) : null}
                    <Switch
                      checked={entry.on}
                      label={t("plugins.switch", { plugin: title, name })}
                      disabled={!entry.can}
                      busy={entry.busy}
                      onCheckedChange={(on) => change(entry, on)}
                    />
                  </span>
                }
              />
            );
          })}
        </ListGroup>
      )}
    </>
  );
}
