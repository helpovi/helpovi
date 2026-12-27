import type { ColleagueAnswer, SentRequest } from "@novogent/api/schemas/colleagues";
import { personId } from "@novogent/api/schemas/person";
import { inOrder, mainRosterRow } from "@novogent/core";
import { usePeoplePictures, useSentRequest, useWhenBack } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Icon } from "@novogent/ui-native/components/icon";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Select } from "@novogent/ui-native/components/select";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { Check, ChevronDown, ChevronUp, CircleAlert, Copy, PenLine } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { Markdown } from "@/components/chat/markdown";
import { useCopy } from "@/components/chat/use-copy";
import { fromPhone } from "@/components/company/card-reply";
import { PersonMark } from "@/components/marks";
import { useShell } from "@/components/shell/shell-context";
import { go } from "@/lib/go";

/** The person's own requests, the newest first; `open` stands open, else the newest does. */
export function SentRequests({
  requests,
  open,
}: {
  requests: readonly SentRequest[];
  open: string | undefined;
}) {
  const { t } = useTranslation();
  const pictures = usePeoplePictures(requests.length > 0);
  const shown = requests.some(({ id }) => id === open) ? open : requests[0]?.id;
  return (
    <View testID="sent-requests" className="gap-3">
      <Text size="title" accessibilityRole="header" className="px-1">
        {t("colleagues.sent.label")}
      </Text>
      {requests.map((request) => (
        <SentCard
          key={request.id}
          request={request}
          pictures={pictures}
          startsOpen={request.id === shown}
        />
      ))}
    </View>
  );
}

function SentCard({
  request,
  pictures,
  startsOpen,
}: {
  request: SentRequest;
  pictures: ReadonlyMap<string, string>;
  startsOpen: boolean;
}) {
  const { t } = useTranslation();
  const when = useWhenBack();
  const [open, setOpen] = useState(startsOpen);
  const [writing, setWriting] = useState(false);
  const { copied, copy } = useCopy();
  const { id, title, prompt, due, withdrawn, answers } = request;
  const { summary, tooLong, withdraw, writeUp, busy } = useSentRequest(request, {
    mark: fromPhone,
    open: ({ botId, topic }) => {
      setWriting(false);
      go(`/bots/${botId}?topic=${encodeURIComponent(topic)}`);
    },
  });
  const answered = answers.filter(({ state }) => state === "answered").length;
  const time = t(due < Date.now() ? "colleagues.sent.over" : "colleagues.sent.due", {
    when: when(due),
  });
  const line = withdrawn
    ? t("colleagues.sent.withdrawn")
    : `${time} · ${t("colleagues.sent.progress", { answered, people: answers.length })}`;
  return (
    <View testID={`sent-request-${id}`} className="rounded-3xl bg-elevated shadow-card">
      <Pressable
        testID="open-request"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={`${title}, ${line}`}
        onPress={() => setOpen((was) => !was)}
        className="min-h-14 flex-row items-center gap-3 px-4 py-3"
      >
        <View className="flex-1 gap-0.5">
          <Text size="title">{title}</Text>
          <Text size="footnote" tone="ink-2">
            {line}
          </Text>
        </View>
        <Icon icon={open ? ChevronUp : ChevronDown} size={16} tone="ink-3" />
      </Pressable>
      {open ? (
        <View className="gap-3 px-4 pb-4">
          <View accessible className="gap-0.5 rounded-xl bg-fill-1 px-3.5 py-3">
            <Text size="footnote" tone="ink-2" strong>
              {t("colleagues.sent.request")}
            </Text>
            <Text size="subhead">{prompt}</Text>
          </View>
          <View accessibilityLabel={t("colleagues.summary.label")}>
            {inOrder(answers).map((answer, index) => (
              <View
                key={answer.person.id}
                className={index > 0 ? "border-t border-line" : undefined}
              >
                <Answer
                  answer={answer}
                  picture={pictures.get(personId(answer.person.id)) ?? null}
                />
              </View>
            ))}
          </View>
          <View className="flex-row flex-wrap justify-end gap-2">
            {withdrawn ? (
              <Button testID="restore-request" busy={busy} onPress={() => withdraw(false)}>
                {t("colleagues.restore")}
              </Button>
            ) : (
              <Button
                testID="withdraw-request"
                variant="quietDanger"
                busy={busy}
                onPress={() => withdraw(true)}
              >
                {t("colleagues.withdraw")}
              </Button>
            )}
            <Button
              testID="copy-summary"
              icon={copied ? Check : Copy}
              onPress={() => void copy(summary)}
            >
              {t(copied ? "colleagues.summary.copied" : "colleagues.summary.copy")}
            </Button>
            {answered > 0 ? (
              <Button
                testID="write-up"
                variant="primary"
                icon={PenLine}
                onPress={() => setWriting(true)}
              >
                {t("colleagues.writeUp.action")}
              </Button>
            ) : null}
          </View>
        </View>
      ) : null}
      <Sheet
        open={writing}
        onClose={() => setWriting(false)}
        title={t("colleagues.writeUp.action")}
      >
        <View className="gap-4.5 px-5 pt-1 pb-2">
          {tooLong ? (
            <Notice tone="warning" icon={CircleAlert}>
              {t("colleagues.writeUp.tooLong")}
            </Notice>
          ) : (
            <WriteUp busy={busy} onPick={writeUp} />
          )}
        </View>
      </Sheet>
    </View>
  );
}

function Answer({ answer, picture }: { answer: ColleagueAnswer; picture: string | null }) {
  const { t } = useTranslation();
  const { person, state, text } = answer;
  return (
    <View testID={`answer-${person.id}`} className="gap-2 py-3">
      <View accessible className="flex-row flex-wrap items-center gap-x-3 gap-y-1">
        <PersonMark name={person.name} picture={picture} size={32} />
        <Text size="subhead" strong className="min-w-24 flex-1">
          {person.name}
        </Text>
        <Text size="footnote" tone="ink-2" className="shrink">
          {t(`colleagues.state.${state}`)}
        </Text>
      </View>
      {text ? <Markdown text={text} at={answer.at} /> : null}
    </View>
  );
}

/** The Bot that puts the answers together, in a new topic of the person's own. */
function WriteUp({ busy, onPick }: { busy: boolean; onPick: (botId: string) => void }) {
  const { t } = useTranslation();
  const { roster } = useShell();
  const bots = roster.rows.filter((row) => row.can.message);
  const [picked, setPicked] = useState<string | null>(null);
  const bot = bots.find((row) => row.id === picked) ?? mainRosterRow(bots) ?? bots[0];
  if (!bot)
    return (
      <Notice tone="warning" icon={CircleAlert}>
        {t("lessons.noBot")}
      </Notice>
    );
  return (
    <>
      <Select
        testID="write-up-bot"
        label={t("colleagues.writeUp.pick")}
        value={bot.id}
        options={bots.map((row) => ({ value: row.id, label: row.bot.name }))}
        onChange={setPicked}
      />
      <Button
        testID="start-write-up"
        variant="primary"
        size="lg"
        busy={busy}
        onPress={() => onPick(bot.id)}
      >
        {t("colleagues.accept.start")}
      </Button>
    </>
  );
}
