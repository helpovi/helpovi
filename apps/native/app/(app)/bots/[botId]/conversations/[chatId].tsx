import { useLocalSearchParams } from "expo-router";

import { ChannelChatScreen } from "@/components/channel-chats/chat-screen";

/** One conversation a Bot has in a messaging app. */
export default function ConversationRoute() {
  const { botId, chatId } = useLocalSearchParams<{ botId: string; chatId: string }>();
  return <ChannelChatScreen key={chatId} botId={botId} chatId={chatId} />;
}
