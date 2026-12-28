import { useHasChannelChats } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Row, Tile } from "@helpovi/ui-native/components/list";
import { MessagesSquare } from "lucide-react-native";

import { go } from "@/lib/go";

/** The row on a Bot's page that opens what people write to it in messaging apps, once some did. */
export function ChannelChatsRow({ botId }: { botId: string }) {
  const { t } = useTranslation();
  if (!useHasChannelChats(botId)) return null;
  return (
    <Row
      testID="bot-conversations"
      leading={<Tile icon={MessagesSquare} />}
      title={t("messaging.chats.title")}
      opens
      onPress={() => go(`/bots/${botId}/conversations`)}
    />
  );
}
