import { useLocalSearchParams } from "expo-router";

import { OwnerReadsScreen } from "@/components/owner-reads/list-screen";

/** Everyone's conversations, for an owner to read. */
export default function ConversationsRoute() {
  const { person, bot } = useLocalSearchParams<{ person?: string; bot?: string }>();
  return <OwnerReadsScreen from={{ person: person || null, bot: bot || null }} />;
}
