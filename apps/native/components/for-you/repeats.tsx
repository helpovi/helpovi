import type { Repeat } from "@novogent/api/schemas/actions";
import { useRepeat } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Text } from "@novogent/ui-native/components/text";
import { Repeat as RepeatIcon } from "lucide-react-native";

import { useBotRights } from "@/components/bot-page/rights";
import { useBotNames } from "@/components/company/rule-change";
import { go } from "@/lib/go";

import { NoticeCard } from "./notice-card";

/** The Bots that go on trying the same step, one card each: what was tried, and what to do about it. */
export function Repeats({ repeats }: { repeats: readonly Repeat[] }) {
  return repeats.map((repeat) => (
    <RepeatCard key={`${repeat.botId}:${repeat.turn}`} repeat={repeat} />
  ));
}

function RepeatCard({ repeat }: { repeat: Repeat }) {
  const { t } = useTranslation();
  const { may } = useBotRights(repeat.botId);
  const { title, lines, detail, draft, busy, stopping, stop, leave } = useRepeat(
    repeat,
    useBotNames()(repeat.botId),
  );
  const topic = repeat.topic ? `&topic=${encodeURIComponent(repeat.topic)}` : "";
  return (
    <NoticeCard
      testID={`repeat-${repeat.botId}`}
      tone="warning"
      icon={RepeatIcon}
      title={title}
      lines={lines}
      actions={
        <>
          <Button
            testID="stop-repeat"
            size="sm"
            variant="primary"
            busy={stopping}
            disabled={busy}
            onPress={stop}
          >
            {t("shell.forYou.repeat.stop")}
          </Button>
          {may("message") ? (
            <Button
              testID="tell-repeat"
              size="sm"
              onPress={() => go(`/bots/${repeat.botId}?text=${encodeURIComponent(draft)}${topic}`)}
            >
              {t("shell.forYou.repeat.tell")}
            </Button>
          ) : null}
          <Button testID="leave-repeat" size="sm" disabled={busy} onPress={leave}>
            {t("shell.forYou.repeat.leave")}
          </Button>
        </>
      }
    >
      {detail ? (
        <Text size="footnote" tone="ink-2" numberOfLines={2} className="mt-0.5">
          {detail}
        </Text>
      ) : null}
    </NoticeCard>
  );
}
