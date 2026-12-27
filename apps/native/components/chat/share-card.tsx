import { useDayName, useShareAsk, useTeamOfShare } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { useBotNames } from "@/components/company/rule-change";
import { AskDone, AskFrame, Rise, useAsker } from "@/components/for-you/ask-card";

import { Buttons } from "./ask-card";

/**
 * A Bot's question whether others may know one thing the person just said, where it asked in the
 * chat: the exact sentence a yes shares, who would read it, and Only me. No answer keeps it theirs.
 */
export function ShareCard({
  botId,
  topic,
  callId,
}: {
  botId: string;
  topic: string | null;
  callId: string;
}) {
  const { t } = useTranslation();
  const asker = useAsker(botId, null);
  const teamOf = useTeamOfShare(useBotNames());
  const dayName = useDayName();
  const { view, sending, answer } = useShareAsk({ botId, topic, callId });
  if (view.kind === "hidden") return null;
  if (view.kind === "answered")
    return (
      <AskDone
        botId={botId}
        hue={asker.hue}
        title={t(`asks.share.outcome.${view.outcome}`)}
        line={t(`asks.share.outcomeLine.${view.outcome}`)}
      />
    );
  const team = teamOf(view.memory);
  const label = team ? t("asks.share.titleTeam", { name: team }) : t("asks.share.title");
  return (
    <Rise>
      <AskFrame
        question
        ask="share"
        label={label}
        face={<BotFace botId={botId} hue={asker.hue} size={28} state="waiting" />}
        name={asker.name}
        meta={asker.meta}
        kind="question"
        text={label}
      >
        <View className="gap-1 rounded-lg bg-fill-1 px-3.5 py-3">
          <Text testID="share-text" size="subhead" selectable>
            {view.text}
          </Text>
          {view.until ? (
            <Text size="footnote" tone="ink-2">
              {t("memory.learned.until", { day: dayName(view.until) })}
            </Text>
          ) : null}
        </View>
        {view.replaces ? (
          <Text size="footnote" className="mt-3">
            {t(view.decides ? "asks.share.replaces" : "asks.share.contradicts", {
              text: view.replaces,
            })}
          </Text>
        ) : null}
        <Text size="footnote" tone="ink-2" className="mt-3">
          {`${team ? t("asks.share.readersTeam", { name: team }) : t("asks.share.readers")} ${t("asks.share.rest")}`}
        </Text>
        <Buttons>
          <Button
            testID="only-me"
            variant="quiet"
            busy={sending === false}
            disabled={sending !== null}
            onPress={() => answer(false)}
          >
            {t("asks.share.no")}
          </Button>
          <Button
            testID="share"
            variant="primary"
            busy={sending === true}
            disabled={sending !== null}
            onPress={() => answer(true)}
          >
            {t("asks.share.yes")}
          </Button>
        </Buttons>
      </AskFrame>
    </Rise>
  );
}
