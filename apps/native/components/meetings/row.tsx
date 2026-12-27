import { useTranslation } from "@novogent/i18n";
import { Row, Tile } from "@novogent/ui-native/components/list";
import { Video } from "lucide-react-native";

import { useBotRights } from "@/components/bot-page/rights";
import { go } from "@/lib/go";

/** The row on a Bot's page that opens its notes of calls, for whoever may give it work. */
export function MeetingsRow({ botId }: { botId: string }) {
  const { t } = useTranslation();
  const { may } = useBotRights(botId);
  if (!may("assign")) return null;
  return (
    <Row
      testID="bot-meetings"
      leading={<Tile icon={Video} />}
      title={t("meetings.title")}
      opens
      onPress={() => go(`/bots/${botId}/meetings`)}
    />
  );
}
