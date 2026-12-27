import { useLocalSearchParams } from "expo-router";

import { MeetingScreen } from "@/components/meetings/meeting-screen";

/** One call a Bot took notes in. */
export default function MeetingRoute() {
  const { botId, meetingId } = useLocalSearchParams<{ botId: string; meetingId: string }>();
  return <MeetingScreen key={meetingId} botId={botId} id={meetingId} />;
}
