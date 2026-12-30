import { useStartFresh, useSummarize } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { Text } from "@helpovi/ui-native/components/text";
import { SquarePen } from "lucide-react-native";
import { View } from "react-native";

/** From this share the chat is close to summarizing its earliest messages. */
const NEARLY_FULL = 85;

/** How full the chat is, as a bar. */
export function FullnessBar({ full, label }: { full: number; label: string }) {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: full }}
      className="h-1.5 overflow-hidden rounded-full bg-fill-2"
    >
      <View
        style={{ width: `${full}%` }}
        className={`h-full rounded-full ${full >= NEARLY_FULL ? "bg-warning" : "bg-accent"}`}
      />
    </View>
  );
}

/**
 * Starts the chat afresh or summarizes its earlier messages, once the Bot is free, and says when it
 * could not.
 */
export function MakeRoom({
  botId,
  topic,
  busy,
  name,
}: {
  botId: string;
  topic: string | null;
  busy: boolean;
  name: string;
}) {
  const { t } = useTranslation();
  const fresh = useStartFresh(botId, topic);
  const summary = useSummarize(botId, topic);
  const pending = fresh.pending || summary.pending;
  return (
    <View className="items-start gap-1">
      <View className="flex-row flex-wrap gap-2">
        <Button
          testID="start-fresh"
          icon={SquarePen}
          disabled={busy || summary.pending}
          busy={fresh.pending}
          onPress={fresh.run}
        >
          {t("chat.fresh.start")}
        </Button>
        <Button
          testID="summarize"
          variant="quiet"
          disabled={busy || fresh.pending}
          busy={summary.pending}
          onPress={summary.run}
        >
          {t(summary.pending ? "chat.info.summarizing" : "chat.info.summarize")}
        </Button>
      </View>
      {busy && !pending ? (
        <Text size="footnote" tone="ink-2">
          {t("chat.info.makeRoomBusy", { name })}
        </Text>
      ) : fresh.failed || summary.failed ? (
        <Text size="footnote" tone="danger" accessibilityRole="alert">
          {t(fresh.failed ? "chat.fresh.failed" : "chat.info.summarizeFailed")}
        </Text>
      ) : null}
    </View>
  );
}
