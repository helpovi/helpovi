import type { InstalledPlugin } from "@helpovi/api/schemas/plugins";
import { readableName } from "@helpovi/core";
import {
  pluginBotsInOrder,
  useInstalledPluginLine,
  type useInstalledPlugins,
  useOwner,
} from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { hueForBot } from "@helpovi/tokens";
import { Button, IconButton } from "@helpovi/ui-native/components/button";
import { ListGroup, Row } from "@helpovi/ui-native/components/list";
import { EmptyState, ListSkeleton, LoadError } from "@helpovi/ui-native/components/states";
import { Switch } from "@helpovi/ui-native/components/switch";
import { Text } from "@helpovi/ui-native/components/text";
import { Ellipsis } from "lucide-react-native";
import { View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { useBotNames } from "@/components/company/rule-change";
import { useBotMachines } from "@/components/roster/machines";
import { useShell } from "@/components/shell/shell-context";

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
  const lineOf = useInstalledPluginLine();

  if (installed.isPending) return <ListSkeleton rows={4} />;
  if (installed.isError)
    return <LoadError message={t("plugins.botsFailed")} onRetry={() => void installed.refetch()} />;
  const shown = pluginBotsInOrder(bots, rows).filter(
    (bot) => bot.plugins === null || bot.plugins.length > 0,
  );
  if (shown.length === 0)
    return (
      <EmptyState
        title={t("plugins.empty")}
        action={
          <Button testID="find-plugins" variant="primary" onPress={onDiscover}>
            {t("plugins.discover")}
          </Button>
        }
      />
    );

  return (
    <View testID="installed-plugins" className="gap-5">
      {known && !owner ? (
        <Text size="footnote" tone="ink-2" className="px-1">
          {t("abilities.plugins.ownerOnly")}
        </Text>
      ) : null}
      {shown.map(({ botId, plugins }) => {
        const bot = rows.find((row) => row.id === botId)?.bot;
        const name = machines.get(botId)?.botName ?? botName(botId);
        return (
          <View key={botId} className="gap-2">
            <View className="flex-row items-center gap-2 px-1">
              <BotFace botId={botId} hue={hueForBot(bot ?? { id: botId })} size={24} />
              <Text size="subhead" strong accessibilityRole="header" className="flex-1">
                {name}
              </Text>
            </View>
            <ListGroup>
              {plugins === null ? (
                <Row title={t("plugins.offline")} />
              ) : (
                plugins.map((plugin) => {
                  const title = readableName(plugin.name);
                  const id = `${botId}-${plugin.name}`;
                  return (
                    <Row
                      key={plugin.name}
                      title={title}
                      subtitle={lineOf(plugin)}
                      trailing={
                        <View className="flex-row items-center gap-1">
                          {owner ? (
                            <IconButton
                              testID={`installed-options-${id}`}
                              icon={Ellipsis}
                              label={t("abilities.plugins.manage", { plugin: title })}
                              onPress={() => onOptions(botId, plugin)}
                            />
                          ) : null}
                          <Switch
                            testID={`installed-switch-${id}`}
                            checked={plugin.on}
                            label={t("plugins.switch", { plugin: title, name })}
                            disabled={!owner}
                            busy={pending(botId, plugin.name)}
                            onCheckedChange={(on) => turn(botId, plugin.name, on)}
                          />
                        </View>
                      }
                    />
                  );
                })
              )}
            </ListGroup>
          </View>
        );
      })}
    </View>
  );
}
