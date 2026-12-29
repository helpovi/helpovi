import type { InstalledPlugin } from "@helpovi/api/schemas/plugins";
import { readableName } from "@helpovi/core";
import { useOwner, type useInstalledPlugins } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { hueForBot } from "@helpovi/tokens";
import { Button, IconButton } from "@helpovi/ui/components/button";
import { Switch } from "@helpovi/ui/components/switch";
import { Ellipsis } from "lucide-react";

import { BotFace } from "@/components/bot-face";
import { useBotMachines } from "@/components/roster/machines";
import { ListGroup, NoteRow, Row } from "@/components/settings/list";
import { useShell } from "@/components/shell/shell-context";
import { EmptyState, ListSkeleton, LoadError } from "@/components/states";
import { useBotNames } from "@/lib/use-bot-names";

/** What each Bot has, a list for each, with the switch and the way to its update, keys and removal. */
export function InstalledPluginsList({
  installed: { installed, bots, pending, turn },
  onOptions,
  onDiscover,
}: {
  installed: ReturnType<typeof useInstalledPlugins>;
  onOptions: (botId: string, plugin: InstalledPlugin) => void;
  onDiscover: () => void;
}) {
  const { t } = useTranslation();
  const { owner, known } = useOwner();
  const { rows } = useShell().roster;
  const machines = useBotMachines();
  const botName = useBotNames();

  if (installed.isPending) return <ListSkeleton rows={4} />;
  if (installed.isError)
    return <LoadError message={t("plugins.botsFailed")} onRetry={() => void installed.refetch()} />;
  const place = new Map(rows.map((row, index) => [row.id, index]));
  const at = (botId: string) => place.get(botId) ?? rows.length;
  const shown = bots
    .filter((bot) => bot.plugins === null || bot.plugins.length > 0)
    .sort((a, b) => at(a.botId) - at(b.botId));
  if (shown.length === 0)
    return (
      <EmptyState
        action={
          <Button variant="primary" onClick={onDiscover}>
            {t("plugins.discover")}
          </Button>
        }
      >
        {t("plugins.empty")}
      </EmptyState>
    );

  return (
    <div id="installed-plugins" className="mx-auto w-full max-w-160 space-y-5">
      {known && !owner ? (
        <p className="px-1 text-footnote text-pretty text-ink-2">
          {t("abilities.plugins.ownerOnly")}
        </p>
      ) : null}
      {shown.map(({ botId, plugins }) => {
        const bot = rows.find((row) => row.id === botId)?.bot;
        const name = machines.get(botId)?.botName ?? botName(botId);
        return (
          <ListGroup
            key={botId}
            title={
              <span className="flex items-center gap-2 text-subhead text-ink">
                <BotFace botId={botId} hue={hueForBot(bot ?? { id: botId })} size={24} />
                {name}
              </span>
            }
          >
            {plugins === null ? (
              <NoteRow title={t("plugins.offline")}>{null}</NoteRow>
            ) : (
              plugins.map((plugin) => {
                const title = readableName(plugin.name);
                return (
                  <Row
                    key={plugin.name}
                    wrap
                    title={title}
                    subtitle={
                      plugin.removed
                        ? t("abilities.plugins.removed")
                        : plugin.update
                          ? t("abilities.plugins.hasUpdate")
                          : !plugin.fromCatalog
                            ? t("abilities.plugins.fromGit")
                            : plugin.version
                              ? t("abilities.plugins.store.version", { version: plugin.version })
                              : undefined
                    }
                    trailing={
                      <span
                        className="flex items-center gap-1"
                        data-installed-plugin={`${botId}/${plugin.name}`}
                      >
                        {owner ? (
                          <IconButton
                            data-action="plugin-options"
                            label={t("abilities.plugins.manage", { plugin: title })}
                            onClick={() => onOptions(botId, plugin)}
                          >
                            <Ellipsis aria-hidden />
                          </IconButton>
                        ) : null}
                        <Switch
                          checked={plugin.on}
                          label={t("plugins.switch", { plugin: title, name })}
                          disabled={!owner}
                          busy={pending(botId, plugin.name)}
                          onCheckedChange={(on) => turn(botId, plugin.name, on)}
                        />
                      </span>
                    }
                  />
                );
              })
            )}
          </ListGroup>
        );
      })}
    </div>
  );
}
