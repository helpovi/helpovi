import { topicView } from "@helpovi/api/schemas/topic-id";
import type { Topic } from "@helpovi/api/schemas/topics";
import { unreadKey } from "@helpovi/core";
import { View } from "react-native";

import { useShell } from "@/components/shell/shell-context";

/** What the unread mark of a topic of the Bot is called, until the person opens it; null for none. */
export function useTopicUnread(botId: string): (topic: Topic) => ReturnType<typeof unreadKey> {
  const { seen } = useShell().roster;
  return (topic) => unreadKey(seen[topicView(botId, topic.id)]);
}

/** Beside the name of such a topic, whose row says the same in its label. */
export function UnreadMark({ topic }: { topic: Topic }) {
  return <View testID={`topic-unread-${topic.id}`} className="size-2.5 rounded-full bg-accent" />;
}
