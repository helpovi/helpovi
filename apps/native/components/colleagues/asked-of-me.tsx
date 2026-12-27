import {
  ANSWER_MAX,
  DECLINE_MAX,
  type ReceivedRequest,
  REQUEST_PROMPT_MAX,
} from "@novogent/api/schemas/colleagues";
import { mainRosterRow } from "@novogent/core";
import {
  useAcceptRequest,
  useAnswerRequest,
  useOwnAnswer,
  useWhenBack,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { hueForBot } from "@novogent/tokens";
import { Button } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Icon } from "@novogent/ui-native/components/icon";
import { Select } from "@novogent/ui-native/components/select";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { CircleAlert, HandHelping } from "lucide-react-native";
import { type ReactNode, useState } from "react";
import { View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { fromPhone } from "@/components/company/card-reply";
import { useShell } from "@/components/shell/shell-context";
import { go } from "@/lib/go";

type Opened = "accept" | "answer" | "decline" | null;

/**
 * What colleagues ask of the person, one card each: what is wanted and by when, what their Bot
 * would do, and the three ways to settle it. Nothing goes to the colleague before Send.
 */
export function AskedOfMe({ requests }: { requests: readonly ReceivedRequest[] }) {
  const { t } = useTranslation();
  if (requests.length === 0) return null;
  return (
    <View
      testID="for-you-colleagues"
      accessibilityLabel={t("colleagues.mine.label")}
      className="gap-3"
    >
      {requests.map((request) => (
        <AskedCard key={request.id} request={request} />
      ))}
    </View>
  );
}

function AskedCard({ request }: { request: ReceivedRequest }) {
  const { t } = useTranslation();
  const when = useWhenBack();
  const [opened, setOpened] = useState<Opened>(null);
  const { id, title, prompt, from, state, due } = request;
  const accepted = state === "accepted";
  const time = t(due < Date.now() ? "colleagues.mine.late" : "colleagues.mine.due", {
    when: when(due),
  });
  const close = () => setOpened(null);
  return (
    <View testID={`request-${id}`} className="gap-3 rounded-3xl bg-elevated p-4 shadow-card">
      <View className="flex-row items-start gap-3">
        <View className="size-9 items-center justify-center rounded-full bg-highlight">
          <Icon icon={HandHelping} size={18} tone="highlight-ink" />
        </View>
        <View className="flex-1 gap-0.5">
          <Text size="title" accessibilityRole="header">
            {title}
          </Text>
          <Text size="footnote" tone="ink-2">
            {`${t("colleagues.mine.asks", { name: from.name })} · ${time}`}
          </Text>
        </View>
      </View>
      {accepted ? (
        <AtWork request={request} />
      ) : (
        <View accessible className="gap-0.5 rounded-xl bg-fill-1 px-3.5 py-3">
          <Text size="footnote" tone="ink-2" strong>
            {t("colleagues.mine.does")}
          </Text>
          <Text size="subhead">{prompt}</Text>
        </View>
      )}
      <View className="flex-row flex-wrap justify-end gap-2">
        <Button testID="decline-request" variant="quiet" onPress={() => setOpened("decline")}>
          {t("colleagues.decline.action")}
        </Button>
        {accepted ? (
          <Button testID="answer-request" variant="primary" onPress={() => setOpened("answer")}>
            {t("colleagues.answer.review")}
          </Button>
        ) : (
          <>
            <Button testID="answer-request" onPress={() => setOpened("answer")}>
              {t("colleagues.answer.own")}
            </Button>
            <Button testID="accept-request" variant="primary" onPress={() => setOpened("accept")}>
              {t("colleagues.accept.action")}
            </Button>
          </>
        )}
      </View>
      <AcceptSheet request={request} open={opened === "accept"} close={close} />
      <AnswerSheet request={request} open={opened === "answer"} close={close} />
      <DeclineSheet request={request} open={opened === "decline"} close={close} />
    </View>
  );
}

/** Which Bot works on it, with the way into that chat. */
function AtWork({ request }: { request: ReceivedRequest }) {
  const { t } = useTranslation();
  const { roster } = useShell();
  const { botId, topic, from } = request;
  const bot = roster.rows.find((row) => row.id === botId && row.can.message);
  if (!bot || !topic)
    return (
      <Text size="subhead" tone="ink-2">
        {t("colleagues.mine.closed")}
      </Text>
    );
  return (
    <View className="flex-row flex-wrap items-center gap-3 rounded-xl bg-fill-1 px-3.5 py-3">
      <BotFace botId={bot.id} hue={hueForBot(bot.bot)} size={32} />
      <Text size="subhead" className="min-w-32 flex-1">
        {t("colleagues.mine.working", { bot: bot.bot.name, name: from.name })}
      </Text>
      <Button
        testID="open-request-chat"
        size="sm"
        onPress={() => go(`/bots/${bot.id}?topic=${encodeURIComponent(topic)}`)}
      >
        {t("colleagues.answer.chat")}
      </Button>
    </View>
  );
}

interface SheetProps {
  request: ReceivedRequest;
  open: boolean;
  close: () => void;
}

/** What a sheet is for, over its fields. */
function SheetForm({ about, children }: { about?: string; children: ReactNode }) {
  return (
    <View className="gap-4.5 px-5 pt-1 pb-2">
      {about ? (
        <Text size="subhead" tone="ink-2">
          {about}
        </Text>
      ) : null}
      {children}
    </View>
  );
}

function AcceptSheet({ request, open, close }: SheetProps) {
  const { t } = useTranslation();
  // Kept outside the sheet, so one closed on the way and opened again starts no second chat.
  const accept = useAcceptRequest(request, { mark: fromPhone, open: close });
  return (
    <Sheet open={open} onClose={close} title={t("colleagues.accept.title")}>
      <SheetForm about={t("colleagues.accept.detail", { name: request.from.name })}>
        <AcceptForm request={request} accept={accept} />
      </SheetForm>
    </Sheet>
  );
}

function AcceptForm({
  request,
  accept,
}: {
  request: ReceivedRequest;
  accept: ReturnType<typeof useAcceptRequest>;
}) {
  const { t } = useTranslation();
  const { roster } = useShell();
  const bots = roster.rows.filter((row) => row.can.message);
  const [picked, setPicked] = useState<string | null>(null);
  const [prompt, setPrompt] = useState(request.prompt);
  const bot = bots.find((row) => row.id === picked) ?? mainRosterRow(bots) ?? bots[0];
  if (!bot)
    return (
      <Notice tone="warning" icon={CircleAlert}>
        {t("colleagues.accept.noBot")}
      </Notice>
    );
  return (
    <>
      <Select
        testID="request-bot"
        label={t("colleagues.accept.bot")}
        value={bot.id}
        disabled={accept.busy}
        options={bots.map((row) => ({ value: row.id, label: row.bot.name }))}
        onChange={setPicked}
      />
      <Field
        testID="request-prompt"
        label={t("colleagues.accept.prompt")}
        hint={t("colleagues.accept.promptHint", { name: request.from.name })}
        multiline
        maxLength={REQUEST_PROMPT_MAX}
        value={prompt}
        onChangeText={setPrompt}
      />
      {accept.failure ? (
        <Notice tone="danger" icon={CircleAlert}>
          {accept.failure}
        </Notice>
      ) : null}
      <Button
        testID="start-request"
        variant="primary"
        size="lg"
        busy={accept.busy}
        disabled={!prompt.trim()}
        onPress={() => accept.start({ botId: bot.id, prompt })}
      >
        {t("colleagues.accept.start")}
      </Button>
    </>
  );
}

/** The person's answer, which starts with their Bot's last words; only Send gives it away. */
export function AnswerSheet({ request, open, close }: SheetProps) {
  const { t } = useTranslation();
  const { name } = request.from;
  return (
    <Sheet open={open} onClose={close} title={t("colleagues.answer.title", { name })}>
      <SheetForm about={t("colleagues.answer.detail", { name })}>
        <AnswerForm request={request} close={close} />
      </SheetForm>
    </Sheet>
  );
}

function AnswerForm({ request, close }: Omit<SheetProps, "open">) {
  const { t } = useTranslation();
  const answer = useOwnAnswer(request);
  const send = useAnswerRequest(request, close);
  const hint = answer.working
    ? t("colleagues.answer.working")
    : answer.fromBot
      ? t("colleagues.answer.fromBot")
      : undefined;
  return (
    <>
      <Field
        testID="request-answer"
        label={t("colleagues.answer.label")}
        hint={hint}
        multiline
        maxLength={ANSWER_MAX}
        value={answer.text}
        onChangeText={answer.change}
      />
      <Button
        testID="send-answer"
        variant="primary"
        size="lg"
        busy={send.busy}
        disabled={!answer.text.trim()}
        onPress={() => send.share(answer.text)}
      >
        {t("colleagues.answer.send", { name: request.from.name })}
      </Button>
    </>
  );
}

function DeclineSheet({ request, open, close }: SheetProps) {
  const { t } = useTranslation();
  return (
    <Sheet open={open} onClose={close} title={t("colleagues.decline.title")}>
      <SheetForm>
        <DeclineForm request={request} close={close} />
      </SheetForm>
    </Sheet>
  );
}

function DeclineForm({ request, close }: Omit<SheetProps, "open">) {
  const { t } = useTranslation();
  const [word, setWord] = useState("");
  const send = useAnswerRequest(request, close);
  return (
    <>
      <Field
        testID="decline-word"
        label={t("colleagues.decline.word", { name: request.from.name })}
        hint={t("colleagues.decline.optional")}
        autoComplete="off"
        maxLength={DECLINE_MAX}
        value={word}
        onChangeText={setWord}
      />
      <Button
        testID="confirm-decline"
        variant="primary"
        size="lg"
        busy={send.busy}
        onPress={() => send.decline(word)}
      >
        {t("colleagues.decline.action")}
      </Button>
    </>
  );
}
