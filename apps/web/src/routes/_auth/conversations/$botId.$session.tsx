import { createFileRoute } from "@tanstack/react-router";

import { OwnerReadChatScreen } from "@/components/owner-reads/chat-screen";

export const Route = createFileRoute("/_auth/conversations/$botId/$session")({
  component: ConversationRoute,
});

function ConversationRoute() {
  const { botId, session } = Route.useParams();
  return <OwnerReadChatScreen key={`${botId}/${session}`} botId={botId} session={session} />;
}
