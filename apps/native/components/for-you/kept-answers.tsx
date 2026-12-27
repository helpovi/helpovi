import { type KeptAnswer, readableAnswer } from "@novogent/core";
import { useKeptAnswer, useSettledWaits } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Text } from "@novogent/ui-native/components/text";
import { X } from "lucide-react-native";
import { ScrollView, View } from "react-native";

import { useCopy } from "@/components/chat/use-copy";
import { useShell } from "@/components/shell/shell-context";

/** The answers begun to something that no longer waits, above the list of what still does. */
export function SettledWaits() {
  return <KeptAnswers answers={useSettledWaits(useShell().roster)} />;
}

/**
 * What a person was writing when its question closed: the words stay with what they were about, to
 * copy, to send to the Bot's chat or to let go. They never move to another question.
 */
export function KeptAnswers({ answers }: { answers: readonly KeptAnswer[] }) {
  if (answers.length === 0) return null;
  return (
    <View className="gap-2">
      {answers.map((answer) => (
        <Kept key={answer.key} answer={answer} />
      ))}
    </View>
  );
}

function Kept({ answer }: { answer: KeptAnswer }) {
  const { t } = useTranslation();
  const row = useShell().roster.rows.find(({ id }) => id === answer.botId);
  const name = row?.bot.name ?? "";
  const act = useKeptAnswer(answer, name);
  const { copied, copy } = useCopy();
  return (
    <View testID="kept-answer" className="rounded-3xl bg-elevated p-4 shadow-card">
      <View className="flex-row items-start gap-2">
        <View accessible accessibilityLiveRegion="polite" className="flex-1 gap-0.5">
          <Text strong>{t("asks.settled.title")}</Text>
          <Text size="footnote" tone="ink-2">
            {answer.title}
          </Text>
        </View>
        <View className="-me-2 -mt-2">
          <IconButton
            testID="let-go"
            icon={X}
            label={t("asks.settled.letGo")}
            onPress={act.letGo}
          />
        </View>
      </View>
      <ScrollView nestedScrollEnabled className="mt-2.5 max-h-48 rounded-xl bg-fill-1">
        <Text size="subhead" selectable className="px-3.5 py-2.5">
          {readableAnswer(answer.text)}
        </Text>
      </ScrollView>
      <View className="mt-3 flex-row flex-wrap justify-end gap-2">
        <Button testID="copy-answer" onPress={() => void copy(readableAnswer(answer.text))}>
          {copied ? t("asks.settled.copied") : t("asks.settled.copy")}
        </Button>
        {row?.can.message ? (
          <Button testID="send-answer" variant="primary" busy={act.busy} onPress={act.send}>
            {t("asks.settled.send", { name })}
          </Button>
        ) : null}
      </View>
    </View>
  );
}
