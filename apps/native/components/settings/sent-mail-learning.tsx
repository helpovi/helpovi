import { START_APPS } from "@novogent/api/schemas/routine-starts";
import {
  LEARNED_QUESTION_MAX,
  LEARNED_TEXT_MAX,
  type Learned,
  STYLE_LINE_MAX,
} from "@novogent/api/schemas/writing-style";
import { useMailboxChoice, type useWritingPage } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Card, ListGroup } from "@novogent/ui-native/components/list";
import { Segmented } from "@novogent/ui-native/components/segmented";
import { Select } from "@novogent/ui-native/components/select";
import { ListSkeleton, LoadError, Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { Info, TriangleAlert } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { useMainBot } from "@/components/company/company-plan";
import { useBotNames } from "@/components/company/rule-change";
import { useShell } from "@/components/shell/shell-context";
import { go } from "@/lib/go";

type WritingPage = ReturnType<typeof useWritingPage>;

/** Learning from mail the person sent: the choice, the reading, what it brought and forgetting it. */
export function SentMailLearning({ page }: { page: WritingPage }) {
  const { t } = useTranslation();
  const [again, setAgain] = useState(false);
  const { learning, limits } = page;
  const state = learning?.state ?? "none";
  const reading = state === "reading";
  const read = state === "read";
  return (
    <>
      {reading || page.trouble || (read && learning) ? (
        <View accessibilityLiveRegion="polite" className="gap-3">
          {reading ? (
            <Notice icon={Info}>{t("readyJobs.style.reading", { count: limits.count })}</Notice>
          ) : null}
          {page.trouble ? (
            <Notice tone="warning" icon={TriangleAlert}>
              {page.trouble}
            </Notice>
          ) : null}
          {read && learning ? (
            <Notice icon={Info}>
              {t("readyJobs.style.read", {
                count: learning.conversations,
                mailbox: learning.mailbox ?? "",
              })}
            </Notice>
          ) : null}
        </View>
      ) : null}

      {read && page.groups.length === 0 ? (
        <Text size="subhead" tone="ink-2" className="px-1">
          {t("readyJobs.style.nothing")}
        </Text>
      ) : null}
      <Review page={page} />

      {read ? (
        <View className="gap-3">
          {learning?.more ? null : (
            <Text size="footnote" tone="ink-2" className="px-1">
              {t("readyJobs.style.allRead", { most: limits.most })}
            </Text>
          )}
          <View className="flex-row flex-wrap gap-2">
            {learning?.more ? (
              <Button
                testID="learn-more"
                variant="primary"
                busy={page.learnMore.isPending}
                onPress={() => page.learnMore.mutate()}
              >
                {t("readyJobs.style.more")}
              </Button>
            ) : null}
            {again || (learning?.conversations ?? 0) >= limits.most ? null : (
              <Button onPress={() => setAgain(true)}>{t("readyJobs.style.learn.other")}</Button>
            )}
          </View>
        </View>
      ) : null}

      {reading || (read && !again) ? null : (
        <LearnForm page={page} onStarted={() => setAgain(false)} />
      )}
      {page.begun ? <Forget page={page} /> : null}
    </>
  );
}

type Choice = ReturnType<typeof useMailboxChoice>;

/** What is read, by whom and which conversations, before the press that is the person's yes. */
function LearnForm({ page, onStarted }: { page: WritingPage; onStarted: () => void }) {
  const { t } = useTranslation();
  const nameOf = useBotNames();
  const choice = useMailboxChoice();
  const { mailbox } = choice;
  const { count } = page.limits;

  const body = () => {
    if (choice.pending) return <ListSkeleton rows={2} />;
    if (choice.failed)
      return (
        <LoadError message={t("readyJobs.style.learn.mailboxesFailed")} onRetry={choice.retry} />
      );
    if (!mailbox) return <NoMailbox choice={choice} />;
    return (
      <Card className="gap-5 p-4">
        {choice.own.length > 1 ? (
          <Select
            testID="learn-mailbox"
            label={t("readyJobs.style.learn.mailbox")}
            value={mailbox.key}
            options={choice.own.map(({ key, label, botId }) => ({
              value: key,
              label,
              detail: nameOf(botId),
            }))}
            onChange={choice.pickMailbox}
          />
        ) : (
          <Text size="subhead" strong>
            {mailbox.label}
          </Text>
        )}
        <Segmented<"label" | "search">
          legend={t("readyJobs.style.learn.by")}
          value={choice.by}
          options={[
            { value: "label", label: t("readyJobs.style.learn.byLabel") },
            { value: "search", label: t("readyJobs.style.learn.bySearch") },
          ]}
          onChange={choice.setBy}
        />
        <Conversations choice={choice} />
        <Text size="footnote" tone="ink-2">
          {t("readyJobs.style.learn.privacy", { bot: nameOf(mailbox.botId) })}
        </Text>
        <Button
          testID="learn-start"
          variant="primary"
          busy={page.learn.isPending}
          disabled={!choice.wish}
          onPress={() => {
            if (choice.wish)
              page.learn.mutate(choice.wish, {
                onSuccess: ({ refused }) => {
                  if (!refused) onStarted();
                },
              });
          }}
        >
          {t("readyJobs.style.learn.start", { count })}
        </Button>
      </Card>
    );
  };

  return (
    <View className="gap-3">
      <View className="gap-1 px-1">
        <Text size="title" accessibilityRole="header">
          {t("readyJobs.style.learn.title")}
        </Text>
        <Text size="subhead" tone="ink-2">
          {t("readyJobs.style.learn.text", { count })}
        </Text>
      </View>
      {body()}
      {choice.unread ? (
        <Text size="footnote" tone="ink-2" className="px-1">
          {t("readyJobs.style.learn.unread")}
        </Text>
      ) : null}
    </View>
  );
}

/** Which conversations of the mailbox are read: those under a label, or those words find. */
function Conversations({ choice }: { choice: Choice }) {
  const { t } = useTranslation();
  const { labels } = choice;
  if (choice.by === "search")
    return (
      <Field
        testID="mail-search"
        label={t("readyJobs.style.learn.search")}
        hint={t("readyJobs.style.learn.searchHint")}
        maxLength={200}
        autoComplete="off"
        value={choice.words}
        onChangeText={choice.setWords}
      />
    );
  if (labels.pending) return <ListSkeleton rows={1} />;
  if (labels.failed)
    return (
      <Notice
        tone="warning"
        icon={TriangleAlert}
        action={
          <Button size="sm" onPress={labels.retry}>
            {t("common.retry")}
          </Button>
        }
      >
        {t("readyJobs.style.learn.labelsFailed")}
      </Notice>
    );
  if (labels.listed.length === 0)
    return (
      <Text size="subhead" tone="ink-2">
        {t("readyJobs.style.learn.noLabels")}
      </Text>
    );
  return (
    <Select
      testID="learn-label"
      label={t("readyJobs.style.learn.label")}
      value={labels.value}
      placeholder={t("readyJobs.style.learn.pickLabel")}
      options={labels.listed.map(({ id: value, name }) => ({ value, label: name }))}
      onChange={labels.pick}
    />
  );
}

/** Why no mailbox can be read yet, and where that is put right. */
function NoMailbox({ choice }: { choice: Choice }) {
  const { t } = useTranslation();
  const main = useMainBot();
  const { owner } = useShell().roster;
  const { other, connectOn } = choice;
  // The Bot of the mailbox in question first, then the main one, then any the reader manages.
  const botId = [other?.botId, main?.id].find((id) => id && connectOn.includes(id)) ?? connectOn[0];
  const stands = other && other.stands !== "own" ? other.stands : null;
  const words = !stands
    ? t(botId ? "readyJobs.style.none.connect" : "readyJobs.style.none.ask")
    : owner || (stands === "signIn" && botId)
      ? t(`readyJobs.style.none.${stands}`, { mailbox: other?.label ?? "" })
      : stands === "notOwn"
        ? t(botId ? "readyJobs.style.none.notOwnConnect" : "readyJobs.style.none.notOwnAsk")
        : t(`readyJobs.style.none.${stands}Ask`, { mailbox: other?.label ?? "" });
  return (
    <Card className="items-start gap-3 p-4">
      <Text size="subhead">{words}</Text>
      {botId ? (
        <Button
          testID="learn-connect"
          onPress={() => go(`/bots/${botId}/connections?app=${START_APPS.mail}`)}
        >
          {t("readyJobs.style.none.open")}
        </Button>
      ) : null}
    </Card>
  );
}

/** Everything learned, each to keep, change or delete. A rule waits for a press of its own. */
function Review({ page }: { page: WritingPage }) {
  const { t } = useTranslation();
  if (page.groups.length === 0) return null;
  return (
    <>
      {page.groups.map(({ kind, items }) => (
        <ListGroup
          key={kind}
          title={t(`readyJobs.style.kinds.${kind}`)}
          aside={String(items.length)}
          footer={kind === "rule" ? t("readyJobs.style.ruleNote") : undefined}
        >
          {items.map((item) => (
            <LearnedItem key={item.id} item={item} page={page} />
          ))}
        </ListGroup>
      ))}
      {page.waiting.length > 1 ? (
        <Button
          testID="keep-all"
          busy={page.keepAll.isPending}
          onPress={() => page.keepAll.mutate(page.waiting)}
        >
          {t("readyJobs.style.keepAll")}
        </Button>
      ) : null}
    </>
  );
}

function LearnedItem({ item, page }: { item: Learned; page: WritingPage }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { id, question, text, times, kept } = item;
  const name = question ?? text;
  if (open) return <ChangeItem item={item} page={page} close={() => setOpen(false)} />;
  const about = [
    kept ? t("readyJobs.style.kept") : null,
    times > 0 ? t("readyJobs.style.seen", { count: times }) : null,
  ]
    .filter(Boolean)
    .join(" · ");
  return (
    <View className="gap-2 px-4 py-3">
      {question ? <Text strong>{question}</Text> : null}
      <Text size="subhead">{text}</Text>
      {about ? (
        <Text size="footnote" tone="ink-2">
          {about}
        </Text>
      ) : null}
      <View className="flex-row flex-wrap gap-2">
        {kept ? null : (
          <Button
            size="sm"
            accessibilityLabel={t("readyJobs.style.keepThis", { text: name })}
            busy={page.keep.isPending && page.keep.variables.id === id}
            onPress={() => page.keep.mutate({ id })}
          >
            {t("readyJobs.style.keep")}
          </Button>
        )}
        <Button
          size="sm"
          accessibilityLabel={t("readyJobs.style.changeThis", { text: name })}
          onPress={() => setOpen(true)}
        >
          {t("readyJobs.style.change")}
        </Button>
        <Button
          size="sm"
          variant="quietDanger"
          accessibilityLabel={t("readyJobs.style.dropThis", { text: name })}
          busy={page.drop.isPending && page.drop.variables === id}
          onPress={() => page.drop.mutate(id)}
        >
          {t("readyJobs.style.drop")}
        </Button>
      </View>
    </View>
  );
}

/** One learned thing in the person's words; saving it keeps it. */
function ChangeItem({
  item,
  page,
  close,
}: {
  item: Learned;
  page: WritingPage;
  close: () => void;
}) {
  const { t } = useTranslation();
  const [question, setQuestion] = useState(item.question ?? "");
  const [text, setText] = useState(item.text);
  const answers = item.kind === "answer";
  return (
    <View className="gap-3 px-4 py-3">
      {answers ? (
        <Field
          label={t("readyJobs.style.question")}
          maxLength={LEARNED_QUESTION_MAX}
          value={question}
          onChangeText={setQuestion}
        />
      ) : null}
      <Field
        label={t(answers ? "readyJobs.style.answer" : "readyJobs.style.text")}
        multiline
        autoFocus
        maxLength={item.kind === "tone" ? STYLE_LINE_MAX : LEARNED_TEXT_MAX}
        value={text}
        onChangeText={setText}
      />
      <View className="flex-row flex-wrap gap-2">
        <Button
          variant="primary"
          busy={page.keep.isPending}
          disabled={!text.trim() || (answers && !question.trim())}
          onPress={() =>
            page.keep.mutate(
              { id: item.id, text, ...(answers ? { question } : {}) },
              { onSuccess: close },
            )
          }
        >
          {t("readyJobs.style.keep")}
        </Button>
        <Button onPress={close}>{t("readyJobs.style.cancel")}</Button>
      </View>
    </View>
  );
}

/** Deletes everything that came from the mail; it asks once, because nothing brings it back. */
function Forget({ page }: { page: WritingPage }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  if (!open)
    return (
      <Button testID="forget-learned" variant="quietDanger" onPress={() => setOpen(true)}>
        {t("readyJobs.style.forget")}
      </Button>
    );
  return (
    <Card className="gap-3 p-4">
      <Text size="subhead" accessibilityLiveRegion="polite">
        {t("readyJobs.style.forgetNote")}
      </Text>
      <View className="flex-row flex-wrap gap-2">
        <Button
          testID="forget-learned-confirm"
          variant="danger"
          busy={page.forget.isPending}
          onPress={() => page.forget.mutate()}
        >
          {t("readyJobs.style.forgetConfirm")}
        </Button>
        <Button onPress={() => setOpen(false)}>{t("readyJobs.style.cancel")}</Button>
      </View>
    </Card>
  );
}
