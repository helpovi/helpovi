import { useLocalSearchParams } from "expo-router";

import { MeetingsScreen } from "@/components/meetings/list-screen";

/** A Bot's notes of calls; the page itself says what the person may do there. */
export default function MeetingsRoute() {
  const { botId } = useLocalSearchParams<{ botId: string }>();
  return <MeetingsScreen key={botId} botId={botId} />;
}
