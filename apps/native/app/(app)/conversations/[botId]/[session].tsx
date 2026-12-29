import { useLocalSearchParams } from "expo-router";

import { OwnerReadChatScreen } from "@/components/owner-reads/chat-screen";

/** One conversation somebody has with a Bot, for an owner to read. */
export default function ConversationRoute() {
  const { botId, session } = useLocalSearchParams<{ botId: string; session: string }>();
  return <OwnerReadChatScreen key={`${botId}/${session}`} botId={botId} session={session} />;
}
