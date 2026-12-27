import type { MailNotice } from "@novogent/api/schemas/mail";
import { useMailNotice } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Text } from "@novogent/ui-native/components/text";
import { MailWarning } from "lucide-react-native";

import { useBotNames } from "@/components/company/rule-change";
import { go } from "@/lib/go";

import { OwnCard } from "./notice-card";

/**
 * Mail in the person's name that started nothing or whose answer did not go, one card each. The
 * server answers none of it by mail, because somebody else may have written it.
 */
export function MailNotices({ notices }: { notices: readonly MailNotice[] }) {
  return notices.map((notice) => <MailNoticeCard key={notice.id} notice={notice} />);
}

function MailNoticeCard({ notice }: { notice: MailNotice }) {
  const { t } = useTranslation();
  const { topic, botId } = notice;
  const { title, body, line, see } = useMailNotice(notice, useBotNames()(botId));
  return (
    <OwnCard
      testID={`mail-${notice.what}`}
      icon={MailWarning}
      title={title}
      line={line}
      actions={
        <>
          {topic ? (
            <Button onPress={() => go(`/bots/${botId}?topic=${encodeURIComponent(topic)}`)}>
              {t("chat.pins.show")}
            </Button>
          ) : null}
          <Button
            testID="see-mail"
            variant="primary"
            busy={see.isPending}
            onPress={() => see.mutate()}
          >
            {t("mail.notice.seen")}
          </Button>
        </>
      }
    >
      <Text size="subhead" className="mt-1.5">
        {body}
      </Text>
    </OwnCard>
  );
}
