import { FirstBotAction } from "./first-bot";
import { homeRosterRow } from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { Pressable } from "@helpovi/ui-native/components/pressable";
import { Text } from "@helpovi/ui-native/components/text";
import { useToast } from "@helpovi/ui-native/components/toast";
import { MessageCircle } from "lucide-react-native";
import { ScrollView, View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { useForYou } from "@/components/for-you/use-for-you";
import { HermesRepairLink } from "@/components/settings/hermes-offline";
import { useShell } from "@/components/shell/shell-context";
import { backTo, go } from "@/lib/go";

import { HomeComposer } from "./home-composer";
import { WaitingTile } from "./waiting";

/**
 * The page beside the list while no chat is open: the person's Bot with the way to its chat, and the
 * first Bots that wait for them. With several Bots and none chosen it asks which one is theirs;
 * without a Bot, or while Hermes cannot be reached, it says so instead.
 */
export function HomePane() {
  const { t } = useTranslation();
  const { roster } = useShell();
  const toast = useToast();
  const main = homeRosterRow(roster.rows, roster.primaryId);
  const open = roster.rows.filter((row) => row.can.message);
  const { waiting } = useForYou();
  const problem =
    roster.status === "offline" || roster.status === "unreachable" ? roster.status : null;
  if (roster.status === "loading" && !main) return <View className="flex-1 bg-bg" />;
  if (problem || (!main && open.length <= 1)) return <CalmPane problem={problem} />;
  const keeps = main?.bot.isDefault;
  const name = main?.bot.name ?? "";
  return (
    <ScrollView
      className="flex-1 bg-bg"
      contentContainerStyle={{ flexGrow: 1, justifyContent: "center", padding: 32 }}
    >
      <View className="w-full max-w-xl items-center gap-7 self-center">
        <View className="items-center gap-3">
          <BotFace botId={main?.id ?? "helpovi"} size={96} state={main?.face} featured />
          <Text size="large" accessibilityRole="header" className="text-center">
            {main
              ? t(keeps ? "roster.pane.keepsTrack" : "roster.pane.yours", { name })
              : t("roster.home.title")}
          </Text>
          <Text size="subhead" tone="ink-2" className="max-w-100 text-center">
            {main
              ? t(keeps ? "roster.pane.giveWork" : "roster.pane.writeHere", { name })
              : t("roster.home.text")}
          </Text>
        </View>
        {main?.can.message ? (
          <View className="w-full">
            <HomeComposer key={main.id} bot={main.bot} />
          </View>
        ) : main ? (
          <Button
            testID="home-chat"
            variant="primary"
            icon={MessageCircle}
            onPress={() => go(`/bots/${main.id}`)}
          >
            {name}
          </Button>
        ) : null}
        {!main ? (
          <View className="w-full flex-row flex-wrap justify-center gap-3">
            {open.map((row) => (
              <Pressable
                key={row.id}
                testID={`home-choice-${row.id}`}
                onPress={() =>
                  void roster
                    .setPrimary(row.id)
                    .catch(() => toast({ text: t("roster.home.failed") }))
                }
                className="w-40 items-center gap-3 rounded-3xl bg-elevated p-4 shadow-card"
              >
                <BotFace botId={row.id} size={56} state={row.face} />
                <Text strong numberOfLines={1}>
                  {row.bot.name}
                </Text>
                {row.bot.description ? (
                  <Text size="footnote" tone="ink-2" numberOfLines={1}>
                    {row.bot.description}
                  </Text>
                ) : null}
              </Pressable>
            ))}
          </View>
        ) : null}
        {main && waiting.length > 0 ? (
          <View className="w-full gap-2.5">
            <View className="flex-row flex-wrap items-center justify-between gap-3 px-1">
              <Text size="title" accessibilityRole="header" className="min-w-32 flex-1">
                {t("roster.pane.waiting")}
              </Text>
              <Button size="sm" onPress={() => backTo("/waiting")}>
                {t("roster.pane.openForYou")}
              </Button>
            </View>
            <View className="flex-row flex-wrap gap-3">
              {waiting.slice(0, 3).map((card) => (
                <View key={card.ask.id} className="min-w-52 flex-1">
                  <WaitingTile card={card} />
                </View>
              ))}
            </View>
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}

/** The home's pane without a Bot to give work to: no Bot yet, or Hermes out of reach. */
function CalmPane({ problem }: { problem: "offline" | "unreachable" | null }) {
  const { t } = useTranslation();
  const { roster } = useShell();
  const [title, text] =
    problem === "offline"
      ? (["roster.state.offlineTitle", "roster.state.offlineText"] as const)
      : problem === "unreachable"
        ? (["roster.state.unreachableTitle", "roster.state.unreachableText"] as const)
        : roster.canMake
          ? (["roster.pane.title", "roster.pane.text"] as const)
          : (["roster.state.noneTitle", "roster.state.noneText"] as const);
  return (
    <ScrollView
      className="flex-1 bg-bg"
      contentContainerStyle={{ flexGrow: 1, justifyContent: "center", padding: 32 }}
    >
      <View className="items-center gap-3 self-center">
        <BotFace botId="helpovi" size={96} state={problem ? "offline" : "idle"} />
        <Text size="large" accessibilityRole="header" className="text-center">
          {t(title)}
        </Text>
        <Text size="subhead" tone="ink-2" className="max-w-100 text-center">
          {t(text)}
        </Text>
        <View className="flex-row flex-wrap justify-center gap-2 pt-2">
          {problem ? (
            <>
              {problem === "unreachable" ? <HermesRepairLink /> : null}
              <Button onPress={roster.retry}>{t("common.retry")}</Button>
            </>
          ) : (
            <FirstBotAction />
          )}
        </View>
      </View>
    </ScrollView>
  );
}
