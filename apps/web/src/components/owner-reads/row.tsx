import { useTranslation } from "@helpovi/i18n";
import { MessagesSquare } from "lucide-react";

import { LinkRow, Tile } from "@/components/settings/list";

/** Opens everyone's conversations for an owner: all of them, one Bot's or one person's. */
export function OwnerReadsRow({ bot, person }: { bot?: string; person?: string }) {
  const { t } = useTranslation();
  return (
    <LinkRow
      id="everyone-conversations"
      to="/conversations"
      search={{ bot, person }}
      icon={
        <Tile>
          <MessagesSquare />
        </Tile>
      }
      title={t(
        bot ? "people.chats.botRow" : person ? "people.chats.personRow" : "people.chats.title",
      )}
      subtitle={bot || person ? undefined : t("people.chats.hint")}
    />
  );
}
