import { useLocalSearchParams } from "expo-router";

import { FollowingScreen } from "@/components/following/following-screen";

/** What a Bot looks after between chats; `?matter=` names the matter that is open at first. */
export default function FollowingRoute() {
  const { botId, matter } = useLocalSearchParams<{ botId: string; matter?: string }>();
  return <FollowingScreen key={botId} botId={botId} matter={matter} />;
}
