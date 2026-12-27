import type { Meeting } from "@novogent/api/schemas/meetings";
import { useMeetingActions, useMeetingCard, useMeetingWords } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Icon } from "@novogent/ui-native/components/icon";
import { Text } from "@novogent/ui-native/components/text";
import { Video, X } from "lucide-react-native";
import { View } from "react-native";

import { go } from "@/lib/go";

/**
 * One call as its card shows it: where it stands, what the person can do about it, and "Leave now"
 * while it runs. Over the message box (`inChat`) it also opens the notes and closes once it ended.
 */
export function CallCard({
  meeting,
  now,
  name,
  inChat = false,
}: {
  meeting: Meeting;
  /** When it was read, which its minutes count to. */
  now: number;
  name: string;
  inChat?: boolean;
}) {
  const { t } = useTranslation();
  const words = useMeetingWords(name);
  const { leave, close } = useMeetingActions(name);
  const ended = meeting.state === "ended";
  const written = meeting.notes === "done";
  const more = ended ? (written ? null : words.reason(meeting)) : words.hint(meeting);
  return (
    <View
      testID={`meeting-${meeting.state}`}
      accessibilityLabel={t("meetings.title")}
      className={`flex-row gap-3 bg-elevated py-3 ps-4 pe-2 ${
        inChat ? "rounded-2xl" : "rounded-3xl shadow-card"
      }`}
    >
      <View className="pt-0.5">
        <Icon icon={Video} tone="ink-2" />
      </View>
      <View className="flex-1 gap-2">
        <View>
          <Text size="subhead" strong numberOfLines={2}>
            {words.title(meeting)}
          </Text>
          <Text size="footnote" tone="ink-2" accessibilityLiveRegion="polite">
            {words.stage(meeting, now)}
          </Text>
          {more ? (
            <Text size="footnote" tone="ink-2">
              {more}
            </Text>
          ) : null}
        </View>
        {ended ? null : (
          <View className="flex-row">
            <Button
              testID="leave-call"
              size="sm"
              busy={leave.isPending}
              onPress={() => leave.mutate(meeting.id)}
            >
              {t("meetings.leave")}
            </Button>
          </View>
        )}
        {inChat && ended && (written || meeting.notes === "failed") ? (
          <View className="flex-row">
            <Button
              testID="open-notes"
              size="sm"
              onPress={() => go(`/bots/${meeting.botId}/meetings/${meeting.id}`)}
            >
              {t("meetings.open")}
            </Button>
          </View>
        ) : null}
      </View>
      {inChat && ended && meeting.notes !== "writing" ? (
        <IconButton
          testID="close-call"
          icon={X}
          label={t("meetings.close")}
          onPress={() => close.mutate(meeting.id)}
        />
      ) : null}
    </View>
  );
}

/** The person's call over the message box of the Bot's chat, until they closed or read it. */
export function ChatCall({ botId, name }: { botId: string; name: string }) {
  const { meeting, now } = useMeetingCard(botId);
  return meeting ? <CallCard inChat meeting={meeting} now={now} name={name} /> : null;
}
