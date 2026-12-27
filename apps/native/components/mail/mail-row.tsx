import { useBotMail } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Row, Tile } from "@novogent/ui-native/components/list";
import { Mail } from "lucide-react-native";

import { useBotRights } from "@/components/bot-page/rights";
import { go } from "@/lib/go";

/** The row on a Bot's page that opens its mail address; without one only an owner has the row. */
export function MailRow({ botId, name }: { botId: string; name: string }) {
  const { t } = useTranslation();
  const { may } = useBotRights(botId);
  const { query } = useBotMail(botId);
  const address = query.data?.address;
  if (!address && !may("owner")) return null;
  return (
    <Row
      testID="bot-mail"
      leading={<Tile icon={Mail} />}
      title={t("mail.open", { name })}
      subtitle={address ?? (query.data ? t("mail.none") : undefined)}
      opens
      onPress={() => go(`/bots/${botId}/mail`)}
    />
  );
}
