import type { ChatInfo } from "@novogent/api/schemas/chat";
import type { MemoryStanding } from "@novogent/api/schemas/missing-parts";
import { useCostlyReply, useMemoryLine, useSummarize } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Icon } from "@novogent/ui-native/components/icon";
import { Text } from "@novogent/ui-native/components/text";
import { BrainCog, CircleDollarSign, Hand, X, type LucideIcon } from "lucide-react-native";
import type { ReactNode } from "react";
import { View } from "react-native";

import { useBotRights } from "@/components/bot-page/rights";
import { go } from "@/lib/go";

/** A line over the message box: what it says, what can be done about it, and closing it if it can be. */
export function BoxLine({
  icon,
  actions,
  onClose,
  children,
  testID,
}: {
  icon: LucideIcon;
  actions?: ReactNode;
  onClose?: () => void;
  children: string;
  testID: string;
}) {
  const { t } = useTranslation();
  return (
    <View testID={testID} className="flex-row items-start gap-2.5 rounded-2xl bg-elevated ps-3.5">
      <View className="pt-3.25">
        <Icon icon={icon} size={18} tone="ink-2" />
      </View>
      <View className={`min-w-0 flex-1 gap-2 py-3 ${onClose ? "" : "pe-3.5"}`}>
        <Text size="footnote" accessibilityLiveRegion="polite">
          {children}
        </Text>
        {actions ? <View className="flex-row flex-wrap gap-2">{actions}</View> : null}
      </View>
      {onClose ? <IconButton icon={X} label={t("chat.above.close")} onPress={onClose} /> : null}
    </View>
  );
}

/** The line that says a Bot waits for an answer while its card is out of view. */
export function AskAwayLine({ name, onShow }: { name: string; onShow: () => void }) {
  const { t } = useTranslation();
  return (
    <BoxLine
      testID="box-line-ask"
      icon={Hand}
      actions={
        <Button testID="ask-away" size="sm" onPress={onShow}>
          {t("chat.above.ask.show")}
        </Button>
      }
    >
      {t("chat.above.ask.line", { name })}
    </BoxLine>
  );
}

/**
 * Everything over a chat's message box, in one order: whether the chat is connected, what still runs,
 * one line about the next message, what the Bot stands in, who reads along, and what waits to go.
 * Of the lines only the first shows, so they never pile up; `lines` holds them by urgency, and none
 * shows while the chat is not connected.
 */
export function AboveBox({
  connection,
  running,
  lines,
  tray,
  readers,
  later,
}: {
  connection: ReactNode;
  running: ReactNode;
  lines: readonly (ReactNode | null)[];
  tray: ReactNode;
  readers: ReactNode;
  later: ReactNode;
}) {
  return (
    <>
      {connection}
      {running}
      {connection ? null : (lines.find(Boolean) ?? null)}
      {tray}
      {readers}
      {later}
    </>
  );
}

/** The line that says the Bot works without its memory, or that a silence of it lost something. */
export function useMemoryBoxLine(
  botId: string,
  botName: string,
  standing: MemoryStanding,
): ReactNode | null {
  const { t } = useTranslation();
  const line = useMemoryLine(botId, standing);
  const opens = useBotRights(botId).may("owner");
  if (!line) return null;
  return (
    <BoxLine
      testID="box-line-memory"
      icon={BrainCog}
      onClose={line.close}
      actions={
        opens ? (
          <Button size="sm" onPress={() => go("/settings/memory")}>
            {t("chat.above.memory.open")}
          </Button>
        ) : null
      }
    >
      {t(`chat.above.memory.${line.kind}`, { name: botName })}
    </BoxLine>
  );
}

/** The line that tells a long chat's next reply is expensive, with the two ways around it. */
export function useCostLine({
  chat,
  botId,
  topic,
  info,
  busy,
  onNewTopic,
}: {
  chat: string;
  botId: string;
  topic: string | null;
  info: ChatInfo;
  busy: boolean;
  /** Starts a new topic with what stands in the message box. */
  onNewTopic: () => void;
}): ReactNode | null {
  const { t, i18n } = useTranslation();
  const costly = useCostlyReply(chat, info);
  const summarize = useSummarize(botId, topic);
  // While a reply is written the price of the next one is not known, and nothing can be summarized.
  if (!costly || busy) return null;
  const cost = new Intl.NumberFormat(i18n.language, { style: "currency", currency: "USD" }).format(
    costly.usd,
  );
  return (
    <BoxLine
      testID="box-line-cost"
      icon={CircleDollarSign}
      onClose={costly.close}
      actions={
        <>
          <Button size="sm" testID="cost-topic" onPress={onNewTopic}>
            {t("chat.above.cost.topic")}
          </Button>
          <Button
            size="sm"
            variant="quiet"
            testID="cost-summarize"
            busy={summarize.pending}
            onPress={summarize.run}
          >
            {t("chat.above.cost.summarize")}
          </Button>
        </>
      }
    >
      {summarize.failed ? t("chat.info.summarizeFailed") : t("chat.above.cost.line", { cost })}
    </BoxLine>
  );
}
