import { createFileRoute } from "@tanstack/react-router";

import { OwnerReadGroupScreen } from "@/components/owner-reads/chat-screen";

export const Route = createFileRoute("/_auth/conversations/groups/$groupId")({
  component: GroupRoute,
});

function GroupRoute() {
  const { groupId } = Route.useParams();
  return <OwnerReadGroupScreen key={groupId} groupId={groupId} />;
}
