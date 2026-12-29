import { useTranslation } from "@helpovi/i18n";
import { Row, Tile } from "@helpovi/ui-native/components/list";
import { MessagesSquare } from "lucide-react-native";

import { go } from "@/lib/go";

/** Opens everyone's conversations for an owner: all of them, one Bot's or one person's. */
export function OwnerReadsRow({
  bot,
  person,
  onOpen,
}: {
  bot?: string;
  person?: string;
  /** Runs before the page opens, such as closing the sheet the row is in. */
  onOpen?: () => void;
}) {
  const { t } = useTranslation();
  const query = bot
    ? `?bot=${encodeURIComponent(bot)}`
    : person
      ? `?person=${encodeURIComponent(person)}`
      : "";
  return (
    <Row
      testID="everyone-conversations"
      leading={<Tile icon={MessagesSquare} />}
      title={t(
        bot ? "people.chats.botRow" : person ? "people.chats.personRow" : "people.chats.title",
      )}
      subtitle={bot || person ? undefined : t("people.chats.hint")}
      opens
      onPress={() => {
        onOpen?.();
        go(`/conversations${query}`);
      }}
    />
  );
}
