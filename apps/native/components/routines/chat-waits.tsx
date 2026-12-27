import type { PlacedWait } from "@novogent/api/schemas/waits";
import { useBotOf, useEveryWait, usePlacedWait } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Card } from "@novogent/ui-native/components/list";
import { LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { ShowInChat } from "@/components/for-you/reminders";

/**
 * What Bots wait for in the person's chats and when they come back there, beside the routines, so
 * that everything that starts by itself is found on one page. Nothing while there is none.
 */
export function ChatWaits() {
  const { t } = useTranslation();
  const { waits, failed, retry } = useEveryWait();
  if (failed)
    return <LoadError message={t("chat.waits.everywhereFailed")} onRetry={() => void retry()} />;
  if (waits.length === 0) return null;
  return (
    <View testID="chat-waits" className="gap-2">
      <View className="px-1">
        <Text size="title" accessibilityRole="header">
          {t("chat.waits.everywhere")}
        </Text>
        <Text size="footnote" tone="ink-2">
          {t("chat.waits.everywhereIntro")}
        </Text>
      </View>
      <Card>
        {waits.map((wait, index) => (
          <View key={wait.id}>
            {index > 0 ? <View className="mx-4 h-px bg-line" /> : null}
            <WaitRow wait={wait} />
          </View>
        ))}
      </Card>
    </View>
  );
}

function WaitRow({ wait }: { wait: PlacedWait }) {
  const { t } = useTranslation();
  const bot = useBotOf(wait.botId);
  const { text, cancel, busy } = usePlacedWait(wait, bot.name);
  return (
    <View testID={`wait-${wait.id}`} className="gap-2.5 px-4 py-3">
      <View className="flex-row items-center gap-3">
        <BotFace botId={wait.botId} hue={bot.hue} size={40} />
        <Text size="subhead" className="flex-1">
          {text}
        </Text>
      </View>
      <View className="flex-row flex-wrap justify-end gap-2">
        {wait.mine && wait.state === "waiting" ? (
          <Button testID="cancel-wait" disabled={busy} onPress={cancel}>
            {t("chat.waits.cancel")}
          </Button>
        ) : null}
        <ShowInChat
          chat={wait.topic === null ? wait.botId : `${wait.botId}/${wait.topic}`}
          rowId={null}
        />
      </View>
    </View>
  );
}
