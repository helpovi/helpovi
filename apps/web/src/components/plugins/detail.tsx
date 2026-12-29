import type { CatalogPlugin, InstalledPlugin } from "@helpovi/api/schemas/plugins";
import {
  pluginFrom,
  pluginTitle,
  type useInstalledPlugins,
  useOwner,
  usePluginEntry,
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

/** A plugin of the catalog in a sheet: what it is, and each Bot with its install, switch or options. */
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

  return (
    <ListGroup title={t("plugins.bots")} footer={note}>
      {sorted.map(({ botId, plugins }) => {
        const bot = rows.find((row) => row.id === botId)?.bot;
        const machine = machines.get(botId);
        const name = machine?.botName ?? botName(botId);
        const has = pluginFrom(plugin.name, plugins);
        const install = installs.of(botId, plugin.name);
        const running = install !== undefined && !install.failed;
        // The catalog knows this server's system; a Bot on another computer may run it.
        const wrongSystem = !plugin.runsHere && (bot?.machine?.primary ?? true);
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
              has ? (
                <span className="flex items-center gap-1">
                  {owner ? (
                    <IconButton
                      data-action="plugin-options"
                      label={t("abilities.plugins.manage", { plugin: title })}
                      onClick={() => onOptions(botId, has)}
                    >
                      <Ellipsis aria-hidden />
                    </IconButton>
                  ) : null}
                  <Switch
                    checked={has.on}
                    label={t("plugins.switch", { plugin: title, name })}
                    disabled={!owner}
                    busy={pending(botId, has.name)}
                    onCheckedChange={(on) => turn(botId, has.name, on)}
                  />
                </span>
              ) : plugins === null || !owner ? null : (
                <Button
                  data-action="install-plugin"
                  variant={botId === first ? "primary" : "secondary"}
                  size="sm"
                  aria-label={t("plugins.installTo", { plugin: title, name })}
                  disabled={plugin.tooNew || wrongSystem}
                  busy={running}
                  onClick={() => void installs.start(botId, plugin)}
                >
                  {t("abilities.plugins.store.install")}
                </Button>
              )
            }
          />
        );
      })}
    </ListGroup>
  );
}
