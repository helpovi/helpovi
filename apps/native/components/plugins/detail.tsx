import type { CatalogPlugin, InstalledPlugin } from "@helpovi/api/schemas/plugins";
import { errorCode } from "@helpovi/core";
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
import { Button, IconButton } from "@helpovi/ui-native/components/button";
import { Card, ListGroup, Row } from "@helpovi/ui-native/components/list";
import { Sheet } from "@helpovi/ui-native/components/sheet";
import { EmptyState, ListSkeleton, LoadError, Notice } from "@helpovi/ui-native/components/states";
import { Switch } from "@helpovi/ui-native/components/switch";
import { Text } from "@helpovi/ui-native/components/text";
import { Image } from "expo-image";
import { Ellipsis, ExternalLink, TriangleAlert } from "lucide-react-native";
import { useState } from "react";
import { ScrollView, View } from "react-native";

import { Lines } from "@/components/abilities/section";
import { BotFace } from "@/components/bot-face";
import { useBotNames } from "@/components/company/rule-change";
import { BotCheckRow } from "@/components/group/bot-check-row";
import { useBotMachines } from "@/components/roster/machines";
import { useShell } from "@/components/shell/shell-context";
import { openLink } from "@/lib/browser";
import { useSession } from "@/lib/session";

import { usePluginPicture } from "./picture";

interface BotsProps {
  /** The Bot the person came from, listed first. */
  first: string | undefined;
  installed: ReturnType<typeof useInstalledPlugins>;
  installs: ReturnType<typeof usePluginInstalls>;
  onOptions: (botId: string, plugin: InstalledPlugin) => void;
}

/** Longer descriptions fold, so the Bots under them stay in reach. */
const FOLDS_FROM = 420;
/** The width of one of several pictures in the row that scrolls. */
const PICTURE = 288;

/** A plugin of the catalog in a sheet: what it is, a switch for each Bot and one for all of them. */
export function PluginDetailSheet({
  name,
  onClose,
  ...bots
}: BotsProps & {
  /** The plugin's name in the catalog; none closes the sheet. */
  name: string | undefined;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const { meta } = usePluginFacts();
  // The plugin stays while its sheet leaves.
  const [last, setLast] = useState(name);
  if (name !== undefined && name !== last) setLast(name);
  const entry = usePluginEntry(name ?? last);
  const plugin = entry.data;
  return (
    <Sheet
      open={name !== undefined}
      onClose={onClose}
      title={plugin ? pluginTitle(plugin) : t("plugins.title")}
    >
      <View testID="plugin-detail" className="gap-5 px-4 pt-1">
        {entry.isPending ? (
          <ListSkeleton rows={4} />
        ) : !plugin ? (
          errorCode(entry.error) === "NOT_FOUND" ? (
            <EmptyState title={t("plugins.gone")} />
          ) : (
            <LoadError message={t("plugins.loadFailed")} onRetry={() => void entry.refetch()} />
          )
        ) : (
          <>
            <Text size="footnote" tone="ink-2" className="px-1">
              {meta(plugin)}
            </Text>
            <Pictures plugin={plugin} />
            <About key={plugin.name} plugin={plugin} />
            <Adds plugin={plugin} />
            {plugin.knownIssues.length > 0 ? (
              <Notice tone="warning" icon={TriangleAlert}>
                {[t("plugins.issues"), ...plugin.knownIssues].join("\n\n")}
              </Notice>
            ) : null}
            {plugin.category === "memory" ? (
              <Text size="footnote" tone="ink-2" className="px-1">
                {t("plugins.memoryNote")}
              </Text>
            ) : null}
            <PluginBots key={`bots-${plugin.name}`} plugin={plugin} {...bots} />
          </>
        )}
      </View>
    </Sheet>
  );
}

function Pictures({ plugin }: { plugin: CatalogPlugin }) {
  const { t } = useTranslation();
  const sourceOf = usePluginPicture();
  const [failed, setFailed] = useState<ReadonlySet<string>>(new Set());
  const all = plugin.screenshots.length > 0 ? plugin.screenshots : [plugin.image];
  const shown = all.filter((path) => path !== null).filter((path) => !failed.has(path));
  const pictures = shown.map((path, index) => (
    <View
      key={path}
      className="aspect-2/1 overflow-hidden rounded-xl bg-fill-1"
      style={{ width: shown.length > 1 ? PICTURE : "100%" }}
    >
      <Image
        source={sourceOf(path)}
        accessible
        accessibilityLabel={t("plugins.picture", {
          number: index + 1,
          plugin: pluginTitle(plugin),
        })}
        contentFit="contain"
        onError={() => setFailed((paths) => new Set(paths).add(path))}
        style={{ width: "100%", height: "100%" }}
      />
    </View>
  ));
  if (shown.length < 2) return pictures;
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="-mx-4"
      contentContainerStyle={{ gap: 12, paddingHorizontal: 16 }}
    >
      {pictures}
    </ScrollView>
  );
}

function About({ plugin }: { plugin: CatalogPlugin }) {
  const { t } = useTranslation();
  const { workspace } = useSession();
  const [open, setOpen] = useState(false);
  const folds = plugin.description.length > FOLDS_FROM;
  const link = plugin.docsUrl ?? plugin.repo;
  if (!plugin.description && !link) return null;
  return (
    <View className="gap-2 px-1">
      {plugin.description ? (
        <Text
          size="subhead"
          tone="ink-2"
          selectable
          accessibilityLanguage="en"
          numberOfLines={folds && !open ? 5 : undefined}
        >
          {plugin.description}
        </Text>
      ) : null}
      <View className="flex-row flex-wrap gap-2">
        {folds ? (
          <Button
            size="sm"
            accessibilityState={{ expanded: open }}
            onPress={() => setOpen((now) => !now)}
          >
            {t(open ? "plugins.showLess" : "plugins.showAll")}
          </Button>
        ) : null}
        {link ? (
          <Button
            size="sm"
            icon={ExternalLink}
            accessibilityRole="link"
            onPress={() => void openLink(link, workspace.origin)}
          >
            {t("abilities.plugins.store.docs")}
          </Button>
        ) : null}
      </View>
    </View>
  );
}

function Adds({ plugin }: { plugin: CatalogPlugin }) {
  const { t } = useTranslation();
  const lines = usePluginFacts().adds(plugin);
  if (lines.length === 0) return null;
  return (
    <View className="gap-1.5 rounded-xl bg-fill-1 px-4 py-3">
      <Text size="subhead" strong>
        {t("abilities.plugins.store.adds")}
      </Text>
      <Lines lines={lines} />
    </View>
  );
}

function PluginBots({
  plugin,
  first,
  installed,
  installs,
  onOptions,
}: BotsProps & { plugin: CatalogPlugin }) {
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
    return (
      <Text size="subhead" tone="ink-2" className="px-1">
        {t("plugins.noBots")}
      </Text>
    );

  const several = each.length > 1;
  const newBotsRow = (
    <Row
      title={t("plugins.newBots")}
      subtitle={t("plugins.newBotsDetail")}
      trailing={
        <Switch
          testID="plugin-new-bots"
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
      {several ? (
        <ListGroup footer={note}>
          <Row
            title={t("plugins.allBots")}
            subtitle={t("plugins.onCount", { count: all.count, total: each.length })}
            trailing={
              <Switch
                testID="plugin-all-bots"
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
              title={t("plugins.someBots")}
              subtitle={t("plugins.someBotsDetail")}
              trailing={
                <Button
                  testID="pick-plugin-bots"
                  size="sm"
                  disabled={!pick.can}
                  onPress={pick.start}
                >
                  {t("plugins.pick")}
                </Button>
              }
            />
          )}
        </ListGroup>
      ) : null}
      {picked ? (
        <View accessibilityLabel={t("plugins.someBots")} className="gap-3">
          <Card>
            {each.map(({ botId, bot, can, on }) =>
              bot ? (
                <BotCheckRow
                  key={botId}
                  bot={bot}
                  machine={machines.get(botId)}
                  on={can ? picked.has(botId) : on}
                  locked={!can}
                  reason={can ? null : t("plugins.cannotPick")}
                  onToggle={() => pick.toggle(botId)}
                />
              ) : null,
            )}
          </Card>
          <View className="flex-row flex-wrap justify-end gap-2">
            <Button testID="cancel-plugin-bots" onPress={pick.cancel}>
              {t("accounts.cancel")}
            </Button>
            <Button testID="apply-plugin-bots" variant="primary" onPress={pick.apply}>
              {t("plugins.apply")}
            </Button>
          </View>
        </View>
      ) : (
        <ListGroup title={t("plugins.bots")} footer={several ? undefined : note}>
          {several ? null : newBotsRow}
          {each.map((entry) => {
            const { botId, bot, has, failed } = entry;
            const name = machines.get(botId)?.botName ?? botName(botId);
            return (
              <Row
                key={botId}
                leading={<BotFace botId={botId} hue={hueForBot(bot ?? { id: botId })} size={32} />}
                title={name}
                subtitle={
                  failed
                    ? failed.why
                      ? t("abilities.plugins.store.refused", { reason: failed.why })
                      : t("abilities.plugins.store.installFailed")
                    : entry.state
                }
                subtitleTone={failed ? "danger" : "ink-2"}
                trailing={
                  <View className="flex-row items-center gap-1">
                    {has && owner ? (
                      <IconButton
                        testID={`plugin-bot-options-${botId}`}
                        icon={Ellipsis}
                        label={t("abilities.plugins.manage", { plugin: title })}
                        onPress={() => onOptions(botId, has)}
                      />
                    ) : null}
                    <Switch
                      testID={`plugin-bot-${botId}`}
                      checked={entry.on}
                      label={t("plugins.switch", { plugin: title, name })}
                      disabled={!entry.can}
                      busy={entry.busy}
                      onCheckedChange={(on) => change(entry, on)}
                    />
                  </View>
                }
              />
            );
          })}
        </ListGroup>
      )}
    </>
  );
}
