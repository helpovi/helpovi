import { useLocalSearchParams } from "expo-router";

import { BotMailScreen } from "@/components/mail/bot-mail";

/** The mail address of one Bot. */
export default function BotMailRoute() {
  const { botId } = useLocalSearchParams<{ botId: string }>();
  return <BotMailScreen key={botId} botId={botId} />;
}
