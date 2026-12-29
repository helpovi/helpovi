import type { CatalogPlugin, InstalledPlugin } from "@helpovi/api/schemas/plugins";
import {
  pluginFrom,
  pluginTitle,
  type useInstalledPlugins,
  useOwner,
  usePluginEntry,
  usePluginForNewBots,
  type usePluginInstalls,
  useStoreWords,
} from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { hueForBot } from "@helpovi/tokens";
import { Button, buttonVariants, IconButton } from "@helpovi/ui/components/button";
import { Switch } from "@helpovi/ui/components/switch";
import { cn } from "@helpovi/ui/lib/utils";
import { Ellipsis, ExternalLink } from "lucide-react";
import { useState, type ReactNode } from "react";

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
  const { tier } = useStoreWords();
  const entry = usePluginEntry(name);
  const plugin = entry.data;
  const meta = plugin
    ? [
        tier(plugin),
        plugin.maintainer
          ? t("abilities.plugins.store.by", { maintainer: plugin.maintainer })
          : null,
        plugin.version ? t("abilities.plugins.store.version", { version: plugin.version }) : null,
      ].filter(Boolean)
    : [];
  return (
    <Sheet
      open={name !== undefined}
      onOpenChange={(open) => !open && onClose()}
      width="wide"
      title={plugin ? <span lang="en">{pluginTitle(plugin)}</span> : t("plugins.title")}
      description={meta.join(" · ") || undefined}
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
  const { t, i18n } = useTranslation();
  const list = (items: string[]) =>
    new Intl.ListFormat(i18n.language, { type: "unit" }).format(items);
  const lines = [
    plugin.tools.length > 0
      ? t("abilities.plugins.store.tools", {
          count: plugin.tools.length,
          tools: list(plugin.tools),
        })
      : null,
    plugin.hooks > 0 ? t("plugins.hooks", { count: plugin.hooks }) : null,
    plugin.needsKeys.length > 0 ? t("plugins.keys", { keys: list(plugin.needsKeys) }) : null,
  ].filter((line) => line !== null);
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
  installed: { installed, bots, pending, turn },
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
  const { owner, known } = useOwner();
  const { rows } = useShell().roster;
  const machines = useBotMachines();
  const botName = useBotNames();
  const title = pluginTitle(plugin);
  const later = usePluginForNewBots(plugin);
  /** The Bots marked while the person picks several; null while each has its switch. */
  const [picked, setPicked] = useState<ReadonlySet<string> | null>(null);

  if (installed.isPending) return <ListSkeleton rows={2} />;
  if (installed.isError)
    return <LoadError message={t("plugins.botsFailed")} onRetry={() => void installed.refetch()} />;
  if (bots.length === 0)
    return <p className="px-1 text-subhead text-pretty text-ink-2">{t("plugins.noBots")}</p>;

  // The Bot the person came from, then the order of their own list.
  const place = new Map(rows.map((row, index) => [row.id, index]));
  const at = (botId: string) => (botId === first ? -1 : (place.get(botId) ?? rows.length));
  const sorted = [...bots].sort((a, b) => at(a.botId) - at(b.botId));
  const note = plugin.tooNew
    ? t("abilities.plugins.store.tooNew")
    : known && !owner
      ? t("abilities.plugins.store.ownerOnly")
      : t("plugins.consent");

  const each = sorted.map(({ botId, plugins }) => {
    const bot = rows.find((row) => row.id === botId)?.bot;
    const has = pluginFrom(plugin.name, plugins);
    const install = installs.of(botId, plugin.name);
    const running = !has && install !== undefined && !install.failed;
    // The catalog knows this server's system; a Bot on another computer may run it.
    const wrongSystem = !plugin.runsHere && (bot?.machine?.primary ?? true);
    return {
      botId,
      plugins,
      bot,
      has,
      install,
      running,
      wrongSystem,
      on: has ? has.on : running,
      busy: running || (has !== undefined && pending(botId, has.name)),
      // Turning it on installs it first where the Bot does not have it.
      can: owner && (has !== undefined || (plugins !== null && !plugin.tooNew && !wrongSystem)),
    };
  });
  const change = ({ botId, has }: (typeof each)[number], on: boolean) => {
    if (has) turn(botId, has.name, on);
    else if (on) void installs.start(botId, plugin);
  };
  const able = each.filter((row) => row.can);
  const onCount = each.filter((row) => row.on).length;
  const newBots = (
    <Row
      id="plugin-new-bots"
      title={t("plugins.newBots")}
      subtitle={t("plugins.newBotsDetail")}
      wrap
      trailing={
        <Switch
          checked={later.on === true}
          label={t("plugins.switchNew", { plugin: title })}
          disabled={!owner || later.on === undefined || (plugin.tooNew && !later.on)}
          busy={later.busy}
          onCheckedChange={later.turn}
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
            subtitle={t("plugins.onCount", { count: onCount, total: each.length })}
            trailing={
              <Switch
                checked={able.length > 0 && able.every((row) => row.on)}
                label={t("plugins.switchAll", { plugin: title })}
                disabled={able.length === 0}
                busy={able.some((row) => row.busy)}
                onCheckedChange={(on) => {
                  for (const row of able) if (row.on !== on) change(row, on);
                }}
              />
            }
          />
          {newBots}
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
                  disabled={able.length === 0 || able.some((row) => row.busy)}
                  onClick={() =>
                    setPicked(new Set(each.filter((row) => row.on).map((row) => row.botId)))
                  }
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
                  onToggle={() => {
                    const next = new Set(picked);
                    if (!next.delete(botId)) next.add(botId);
                    setPicked(next);
                  }}
                />
              ) : null,
            )}
          </ul>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setPicked(null)}>
              {t("accounts.cancel")}
            </Button>
            <Button
              data-action="apply-plugin-bots"
              variant="primary"
              onClick={() => {
                for (const row of able) if (row.on !== picked.has(row.botId)) change(row, !row.on);
                setPicked(null);
              }}
            >
              {t("plugins.apply")}
            </Button>
          </div>
        </section>
      ) : (
        <ListGroup title={t("plugins.bots")} footer={each.length > 1 ? undefined : note}>
          {each.length > 1 ? null : newBots}
          {each.map((entry) => {
            const { botId, plugins, bot, has, install, running, wrongSystem } = entry;
            const machine = machines.get(botId);
            const name = machine?.botName ?? botName(botId);
            let state: ReactNode;
            if (has) state = t(has.on ? "plugins.on" : "plugins.off");
            else if (plugins === null) state = t("plugins.offline");
            else if (running) state = t("plugins.installing");
            else if (install?.failed)
              state = (
                <span role="alert" className="text-danger">
                  {install.why ? (
                    <>
                      {t("abilities.plugins.store.refused", { reason: "" }).trim()}{" "}
                      <span lang="en" className="[overflow-wrap:anywhere]">
                        {install.why}
                      </span>
                    </>
                  ) : (
                    t("abilities.plugins.store.installFailed")
                  )}
                </span>
              );
            else if (wrongSystem) state = t("plugins.wrongSystem");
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
