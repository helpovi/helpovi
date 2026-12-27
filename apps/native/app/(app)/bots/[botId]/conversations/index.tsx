import { useLocalSearchParams } from "expo-router";

import { ChannelChatsScreen } from "@/components/channel-chats/list-screen";

/** What people write to a Bot in messaging apps. */
export default function ConversationsRoute() {
  const { botId } = useLocalSearchParams<{ botId: string }>();
  return <ChannelChatsScreen key={botId} botId={botId} />;
}
