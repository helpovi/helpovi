import { type BotChat, type TimelineEntry, useReadReplies } from "@novogent/core";
import { useVoiceStatus } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import type { MenuAction } from "@novogent/ui-native/components/select";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { Switch } from "@novogent/ui-native/components/switch";
import { Text } from "@novogent/ui-native/components/text";
import { Volume2 } from "lucide-react-native";
import { useCallback, useSyncExternalStore } from "react";
import { View } from "react-native";

import { useReadText } from "@/components/voice/read-aloud";
import { useVoicePlatform } from "@/lib/audio";
import { useSession } from "@/lib/session";

const keyOf = (botId: string) => `novogent:read-aloud:${botId}`;
const listeners = new Set<() => void>();
const listen = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

/** Whether this phone reads a Bot's replies aloud as they finish; off until somebody turns it on. */
export function useReadsReplies(botId: string): [boolean, (on: boolean) => void] {
  const { storage } = useSession();
  const on = useSyncExternalStore(listen, () => storage.getItem(keyOf(botId)) === "on");
  const set = useCallback(
    (next: boolean) => {
      if (next) storage.setItem(keyOf(botId), "on");
      else storage.removeItem(keyOf(botId));
      for (const listener of listeners) listener();
    },
    [storage, botId],
  );
  return [on, set];
}

/**
 * Reads the reply to each message sent from here, where the person turned it on. The function it
 * returns is called inside the tap that sends.
 */
export function useRepliesAloud({
  botId,
  name,
  calling,
  chat,
  entries,
}: {
  botId: string;
  name: string;
  /** A call holds the speaker and says its replies itself. */
  calling: boolean;
  chat: BotChat;
  entries: TimelineEntry[];
}): () => void {
  const platform = useVoicePlatform();
  const [on] = useReadsReplies(botId);
  const read = useReadText(botId, name);
  return useReadReplies({ on, calling, platform, chat, entries, read });
}

/** The chat menu's way to `ReadRepliesSheet`; none while the Bot cannot speak or be written to. */
export function useReadRepliesItems(
  botId: string,
  talks: boolean,
  onOpen: () => void,
): MenuAction[] {
  const { t } = useTranslation();
  const { data: voice } = useVoiceStatus(botId, talks);
  if (!talks || voice?.speaks === false) return [];
  return [{ label: t("voice.replies.read"), icon: Volume2, onPress: onOpen }];
}

/** The switch that reads this Bot's replies aloud here, with what that costs. */
export function ReadRepliesSheet({
  botId,
  open,
  onClose,
}: {
  botId: string;
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const [on, set] = useReadsReplies(botId);
  const { data: voice } = useVoiceStatus(botId, open);
  const label = t("voice.replies.read");
  return (
    <Sheet open={open} onClose={onClose} title={label}>
      <View className="gap-2 px-5 pb-4">
        <View className="min-h-11 flex-row items-center gap-3">
          <Text className="flex-1">{label}</Text>
          <Switch testID="read-replies" checked={on} onCheckedChange={set} label={label} />
        </View>
        {voice && voice.inUse !== "hermes" ? (
          <Text size="footnote" tone="ink-2">
            {t(voice.inUse === "other" ? "voice.replies.mayCost" : "voice.replies.costs")}
          </Text>
        ) : null}
      </View>
    </Sheet>
  );
}
