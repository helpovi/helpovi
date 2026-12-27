import { useLocalSearchParams } from "expo-router";

import { RoomScreen } from "@/components/group/room-screen";

/**
 * One group chat, at its notes (`view=notes`) or at the message a notification opens it at (`at`).
 * Another group is another room, so nothing of the last one stays in it.
 */
export default function GroupRoute() {
  const { groupId, view, at } = useLocalSearchParams<{
    groupId: string;
    view?: string;
    at?: string;
  }>();
  return (
    <RoomScreen
      key={groupId}
      groupId={groupId}
      view={view === "notes" ? "notes" : "messages"}
      {...(at && at.length <= 200 ? { at } : {})}
    />
  );
}
