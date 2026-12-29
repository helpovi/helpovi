import { useLocalSearchParams } from "expo-router";

import { OwnerReadGroupScreen } from "@/components/owner-reads/chat-screen";

/** One group, for an owner to read. */
export default function GroupRoute() {
  const { groupId } = useLocalSearchParams<{ groupId: string }>();
  return <OwnerReadGroupScreen key={groupId} groupId={groupId} />;
}
