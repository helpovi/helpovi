import { useTranslation } from "@novogent/i18n";
import { Row, Tile } from "@novogent/ui-native/components/list";
import { Eye } from "lucide-react-native";

import { go } from "@/lib/go";

/** The row on a Bot's page that opens what it looks after between chats. */
export function FollowingRow({ botId, name }: { botId: string; name: string }) {
  const { t } = useTranslation();
  return (
    <Row
      testID="bot-following"
      leading={<Tile icon={Eye} />}
      title={t("following.open", { name })}
      subtitle={t("following.openNote")}
      opens
      onPress={() => go(`/bots/${botId}/following`)}
    />
  );
}
