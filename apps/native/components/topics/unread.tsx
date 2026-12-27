import { MARKED_UNREAD } from "@novogent/api/schemas/seen";
import { topicView } from "@novogent/api/schemas/topic-id";
import type { Topic } from "@novogent/api/schemas/topics";
import { View } from "react-native";

import { useShell } from "@/components/shell/shell-context";

/** Whether the person marked a topic of the Bot as unread and has not opened it since. */
export function useMarkedUnread(botId: string): (topic: Topic) => boolean {
  const { seen } = useShell().roster;
  return (topic) => seen[topicView(botId, topic.id)] === MARKED_UNREAD;
}

/** Beside the name of such a topic, whose row says the same in its label. */
export function UnreadMark({ topic }: { topic: Topic }) {
  return <View testID={`topic-unread-${topic.id}`} className="size-2.5 rounded-full bg-accent" />;
}
