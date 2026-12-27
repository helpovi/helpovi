import { cardStatusSchema, type CardView } from "@novogent/api/schemas/board";
import type { Bot } from "@novogent/api/schemas/bots";
import { conversationPlace } from "@novogent/api/schemas/conversation";
import {
  cardMoves,
  cardQuestions,
  type CardSource,
  checkDraft,
  checkStory,
  doneProblem,
  joinSource,
  splitSource,
} from "@novogent/core";
import {
  cardAnswerKey,
  cardStory,
  cardTarget,
  errorCodeOf,
  heldBy,
  plannable,
  type TaskChange,
  useAnswerDraft,
  useAnswerFiles,
  useAssignCard,
  useCard,
  useCardChoices,
  useCardNote,
  useCeilingNote,
  useChangeTask,
  useCommentCard,
  useEditCard,
  useHistoryLine,
  useMoveCard,
  usePlanOfCard,
  useSentLine,
  useSettledAnswers,
  useWaits,
  useWhen,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { hueForBot } from "@novogent/tokens";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Icon } from "@novogent/ui-native/components/icon";
import { Page } from "@novogent/ui-native/components/page";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Menu, Select } from "@novogent/ui-native/components/select";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { EmptyState, ListSkeleton, LoadError, Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import {
  Archive,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Clock,
  Gauge,
  Infinity as GoalIcon,
  Maximize2,
  PencilLine,
  TriangleAlert,
  X,
} from "lucide-react-native";
import { type ReactNode, useState } from "react";
import { View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CardTalks, useCardTalks } from "@/components/activity/between-bots";
import { BotFace } from "@/components/bot-face";
import { useBotOptions } from "@/components/bot-options";
import { AnswerWords } from "@/components/chat/answer-words";
import { UploadApi } from "@/components/chat/upload-api";
import { ClaimsMark } from "@/components/claims-mark";
import {
  cardPlace,
  CardQuestionsForm,
  OWN_WORDS,
  useAnswerCard,
  wordsAnswer,
} from "@/components/company/blocked-card";
import { CardCost } from "@/components/company/work-cost";
import { KeptAnswers } from "@/components/for-you/kept-answers";
import { ShowInChat, usePlaceName } from "@/components/for-you/reminders";
import { PersonMark } from "@/components/marks";
import { PlanLine } from "@/components/plans/plan-line";
import { Folded } from "@/components/settings/server-parts";
import { back, backTo, go } from "@/lib/go";

import { Untouched } from "./archive";
import { AddCardWait, CardFiles, Handling, Plan } from "./card-plan";
import { CheckFields, CheckStory, DoneWhen } from "./check";
import { CommentChoices } from "./comment-choices";
import { useBoardBots } from "./live";
import { BlockSheet, sendsBack, useMoveActions } from "./moves";
import { CardFace, StatusChip, StatusMark } from "./parts";
import { HandlingChoice } from "./plan-fields";
import { SendBackSheet } from "./send-back";

/** A small heading and its block, the card's one section style. */
function Block({ title, id, children }: { title: string; id: string; children: ReactNode }) {
  return (
    <View testID={id} className="gap-2">
      <Text size="footnote" tone="ink-2" strong accessibilityRole="header" className="px-1">
        {title}
      </Text>
      {children}
    </View>
  );
}

/** A block of the card's own words: what to do, what came of it. */
function Words({ children }: { children: string }) {
  return (
    <View className="rounded-2xl bg-elevated px-4 py-3">
      <Text size="subhead" selectable>
        {children}
      </Text>
    </View>
  );
}

/** The chat the card's words were taken from, with the way back to the message. */
function Source({ source: { chat, rowId } }: { source: CardSource }) {
  const { t } = useTranslation();
  const name = usePlaceName(chat);
  const group = conversationPlace(chat)?.kind === "group";
  return (
    <View testID="card-source" className="flex-row flex-wrap items-center gap-3 px-1">
      <Text size="footnote" tone="ink-2" className="min-w-40 flex-1">
        {t(group ? "board.card.sourceGroup" : "board.card.source", { name })}
      </Text>
      <ShowInChat chat={chat} rowId={rowId} />
    </View>
  );
}

/** Where the card stands and whether its Bot keeps going until done, as chips. */
function Standing({ card }: { card: CardView }) {
  const { t } = useTranslation();
  return (
    <>
      <StatusChip status={card.status} surface="ground" />
      {card.goalMode ? (
        <View className="min-h-6 shrink flex-row items-center gap-1.5 rounded-full bg-elevated px-2.5 py-0.5">
          <Icon icon={GoalIcon} size={14} />
          <Text size="caption" strong className="shrink">
            {t("board.goalMode")}
          </Text>
        </View>
      ) : null}
    </>
  );
}

/** Who changed the task and when, and both versions of it once it is opened. */
function Change({ change, at, bots }: { change: TaskChange; at: string; bots: Bot[] }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const by = bots.find(({ id }) => id === change.botId)?.name ?? change.by;
  const line = t("board.change.line", { name: by });
  return (
    <View className="gap-2">
      <Pressable
        testID="task-change"
        accessibilityLabel={`${line}, ${at}`}
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen((was) => !was)}
        className="min-h-11 flex-row items-center gap-2"
      >
        <Text size="footnote" className="flex-1">
          {line}
        </Text>
        <Icon icon={open ? ChevronUp : ChevronDown} size={14} tone="ink-3" />
        <Text size="caption" tone="ink-3" className="tabular-nums">
          {at}
        </Text>
      </Pressable>
      {open
        ? (["before", "after"] as const).map((version) => (
            <View
              key={version}
              testID={`task-${version}`}
              className="gap-0.5 rounded-xl bg-fill-1 px-3 py-2.5"
            >
              <Text size="caption" tone="ink-2">
                {t(`board.change.${version}`)}
              </Text>
              <Text size="footnote" strong selectable>
                {change[version].title}
              </Text>
              <Text size="footnote" selectable>
                {[
                  splitSource(change[version].body).body,
                  ...change[version].doneWhen.map((point) => `- ${point}`),
                  change[version].handling === "handle"
                    ? ""
                    : t(`board.handling.${change[version].handling}`),
                ]
                  .filter(Boolean)
                  .join("\n")}
              </Text>
            </View>
          ))
        : null}
    </View>
  );
}

/** What happened to the card, newest first, in the board's words. */
function History({ card, bots }: { card: CardView; bots: Bot[] }) {
  const when = useWhen();
  const line = useHistoryLine(bots);
  return (
    <View className="gap-2.5 rounded-2xl bg-elevated px-4 py-3">
      {cardStory(card).map((entry) =>
        entry.kind === "event" ? (
          <View key={entry.event.id} accessible className="flex-row items-baseline gap-3">
            <Text size="footnote" className="flex-1">
              {line(entry.event)}
            </Text>
            <Text size="caption" tone="ink-3" className="tabular-nums">
              {when.stamp(entry.at)}
            </Text>
          </View>
        ) : (
          <Change
            key={entry.change.id}
            change={entry.change}
            at={when.stamp(entry.at)}
            bots={bots}
          />
        ),
      )}
    </View>
  );
}

/** The comments, oldest first, each by its Bot's face or the person's mark, and the box that adds one. */
function Comments({ card, bot, bots }: { card: CardView; bot: Bot | undefined; bots: Bot[] }) {
  const { t } = useTranslation();
  const when = useWhen();
  const [text, setText] = useState("");
  const { pending, send } = useCommentCard(card.id, () => setText(""));
  const choices = useCardChoices(
    card.id,
    !card.transferTo && card.comments.some(({ author }) => bots.some(({ id }) => id === author)),
  );
  return (
    <View className="gap-2.5">
      {card.comments.length === 0 && !card.historyIncomplete ? (
        <Text size="footnote" tone="ink-2" className="px-1">
          {t("board.card.noComments")}
        </Text>
      ) : null}
      {card.comments.map((comment) => {
        const by = bots.find((each) => each.id === comment.author);
        return (
          <View key={comment.id} className="flex-row items-start gap-2.5">
            {by ? (
              <BotFace botId={by.id} hue={hueForBot(by)} size={28} />
            ) : (
              <PersonMark name={comment.author} picture={null} size={28} />
            )}
            <View className="flex-1 gap-0.5 rounded-2xl rounded-ss-sm bg-elevated px-3.5 py-2.5">
              <View className="flex-row items-baseline justify-between gap-2">
                <Text size="caption" strong className="shrink">
                  {by?.name ?? comment.author}
                </Text>
                <Text size="caption" tone="ink-3" className="tabular-nums">
                  {comment.read && comment.author !== bot?.id
                    ? `${when.stamp(comment.at)} · ${t("board.card.commentRead")}`
                    : when.stamp(comment.at)}
                </Text>
              </View>
              <Text size="footnote" selectable>
                {comment.text}
              </Text>
              {choices
                .filter((set) => set.commentAt === comment.at && set.botId === comment.author)
                .map((set) => (
                  <CommentChoices key={set.id} cardId={card.id} set={set} />
                ))}
            </View>
          </View>
        );
      })}
      {card.transferTo ? null : (
        <View className="gap-2 rounded-2xl bg-elevated p-3">
          <Field
            testID="comment"
            label={t("board.card.commentLabel")}
            hint={
              bot
                ? t(
                    card.status === "running"
                      ? "board.card.commentHintNow"
                      : "board.card.commentHint",
                    { bot: bot.name },
                  )
                : t("board.card.commentHintNobody")
            }
            value={text}
            onChangeText={setText}
            maxLength={4000}
            multiline
          />
          <View className="items-end">
            <Button
              testID="send-comment"
              variant="primary"
              disabled={!text.trim()}
              busy={pending}
              onPress={() => send(text.trim())}
            >
              {t("board.card.send")}
            </Button>
          </View>
        </View>
      )}
    </View>
  );
}

/**
 * Changes a card's words, what done means and who checks it. While a Bot works on the card this
 * changes the task under it: the run ends and starts again on the new version.
 */
function EditSheet({ card, bots, onClose }: { card: CardView; bots: Bot[]; onClose: () => void }) {
  const { t } = useTranslation();
  const [title, setTitle] = useState(card.title);
  // Where the card was taken from is no part of the words a person edits, and stays.
  const { body: kept, source } = splitSource(card.body);
  const [body, setBody] = useState(kept);
  const [check, setCheck] = useState(() => checkDraft(card));
  const [checkChanged, setCheckChanged] = useState(false);
  const [handling, setHandling] = useState(card.handling);
  const running = card.status === "running";
  const worker = bots.find((each) => each.id === card.botId);
  const edit = useEditCard(card.id, onClose);
  const task = useChangeTask(card.id, worker, onClose);
  const save = () => {
    const words = {
      title: title.trim(),
      body: joinSource(body.trim(), source),
      ...(checkChanged ? { check } : {}),
    };
    if (running) task.save({ ...words, handling });
    // The run may end while the sheet is open, and the choice made in it still counts.
    else edit.save(handling === card.handling ? words : { ...words, handling });
  };
  return (
    <Sheet
      open
      onClose={onClose}
      title={t(running ? "board.change.title" : "board.card.editTitle")}
      footer={
        <Button
          testID="save-card"
          variant="primary"
          size="lg"
          disabled={!title.trim() || doneProblem(check.text) !== null}
          busy={edit.pending || task.pending}
          onPress={save}
        >
          {t(running ? "board.change.title" : "board.card.save")}
        </Button>
      }
    >
      <View className="gap-5 px-5">
        {running ? (
          <Text size="subhead" tone="ink-2">
            {t("board.change.note", { bot: worker?.name ?? t("board.unknownBot") })}
          </Text>
        ) : null}
        <Field
          label={t("board.newCard.name")}
          value={title}
          onChangeText={setTitle}
          maxLength={200}
        />
        <Field
          label={t("board.newCard.details")}
          value={body}
          onChangeText={setBody}
          maxLength={10_000}
          multiline
        />
        <CheckFields
          value={check}
          onChange={(next) => {
            setCheck(next);
            setCheckChanged(true);
          }}
          maker={card.maker ?? card.botId ?? ""}
          bots={bots}
        />
        {running ? <HandlingChoice value={handling} onChange={setHandling} /> : null}
      </View>
    </Sheet>
  );
}

/**
 * Who does the card, where it moves, edit and archive, each answered by Hermes and undone from its
 * notice; an archived card comes back through the same moves.
 */
function Actions({ card, bots }: { card: CardView; bots: Bot[] }) {
  const { t } = useTranslation();
  const [moving, setMoving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [blocking, setBlocking] = useState(false);
  const [returning, setReturning] = useState(false);
  const { move, pending } = useMoveCard();
  const assignment = useAssignCard(card, bots);
  const actions = useMoveActions();
  const busy = pending || assignment.pending;
  // While another Bot checks it, the card still belongs to the one that did the work.
  const holder = card.maker ?? card.botId;
  const bot = bots.find((each) => each.id === holder);
  const name = bot?.name ?? (holder ? t("board.unknownBot") : t("board.onNobody"));
  const botOptions = useBotOptions(bots);

  const destination = card.transferTo;
  if (destination) {
    const target = bots.find((each) => each.id === destination);
    return (
      <Notice
        tone="warning"
        icon={TriangleAlert}
        action={
          <Button
            testID="retry-assignment"
            variant="primary"
            size="sm"
            busy={busy}
            onPress={() => assignment.assign(destination)}
          >
            {t("common.retry")}
          </Button>
        }
      >
        {`${t("board.card.transferPending")}. ${t("board.card.transferTo", {
          bot: target?.name ?? t("board.unknownBot"),
        })}`}
      </Notice>
    );
  }

  return (
    <View className="gap-2">
      <Select
        label={t("board.card.giveTo")}
        value={holder ?? ""}
        options={[
          ...botOptions,
          ...(holder && !bot ? [{ value: holder, label: name }] : []),
          { value: "", label: t("board.newCard.nobody") },
        ]}
        onChange={(next) => {
          if (next !== (holder ?? "")) assignment.assign(next || null);
        }}
        trigger={(open) => (
          <Pressable
            testID="assign-card"
            accessibilityLabel={t("board.card.giveToNamed", { bot: name })}
            disabled={busy || !!card.maker}
            onPress={open}
            className="min-h-13 flex-row items-center gap-2.5 rounded-full bg-elevated py-2 ps-3 pe-4 shadow-card"
          >
            <CardFace bot={bot} size={28} status={card.status} />
            <View className="flex-1">
              <Text size="subhead" strong>
                {name}
              </Text>
              {bot?.section ? (
                <Text size="caption" tone="ink-2">
                  {bot.section}
                </Text>
              ) : null}
            </View>
            <Icon icon={ChevronDown} size={16} tone="ink-2" />
          </Pressable>
        )}
      />
      <View className="flex-row flex-wrap items-center gap-2">
        {cardMoves(card.status).length > 0 ? (
          <Button
            testID="move-card"
            variant="primary"
            icon={ArrowRight}
            disabled={busy}
            onPress={() => setMoving(true)}
          >
            {t("board.card.moveTo")}
          </Button>
        ) : null}
        <View className="flex-1" />
        <IconButton
          testID="edit-card"
          icon={PencilLine}
          variant="raised"
          disabled={busy}
          label={t(card.status === "running" ? "board.change.title" : "board.card.edit")}
          onPress={() => setEditing(true)}
        />
        {card.status === "archived" ? null : (
          <IconButton
            testID="archive-card"
            icon={Archive}
            variant="raised"
            disabled={busy}
            label={t("board.card.archive")}
            onPress={() => move(card, "archived")}
          />
        )}
      </View>
      <Menu
        open={moving}
        onClose={() => setMoving(false)}
        title={t("board.card.moveTo")}
        actions={actions(
          card.status,
          (to) => {
            if (sendsBack(card.status, to)) setReturning(true);
            else if (to === "blocked") setBlocking(true);
            else move(card, to);
          },
          false,
        )}
      />
      {editing ? <EditSheet card={card} bots={bots} onClose={() => setEditing(false)} /> : null}
      {returning ? <SendBackSheet card={card} onOpenChange={setReturning} /> : null}
      {blocking ? (
        <BlockSheet
          open
          title={card.title}
          onClose={() => setBlocking(false)}
          onBlock={(reason) => {
            setBlocking(false);
            move(card, "blocked", { reason });
          }}
        />
      ) : null}
    </View>
  );
}

/** An answer begun to a question this card no longer asks. */
function Settled({ card }: { card: CardView }) {
  const open = card.waiting && cardAnswerKey(card.id, card.waiting.since);
  const answers = useSettledAnswers(({ key }) =>
    key.startsWith(cardAnswerKey(card.id, null)) ? key === open : null,
  );
  return answers.length > 0 ? <KeptAnswers answers={answers} /> : null;
}

/**
 * A card waiting on a person: what it waits for, and the answer that settles it. Questions with
 * choices show as the form a chat's question has. The answer goes on the card as a comment in the
 * person's name and the card goes back to work. A failed card shows what it failed on and is tried
 * again, with a note or without.
 */
function Waiting({
  card,
  waiting: { stuck, reason, refused, since },
  bot,
}: {
  card: CardView;
  waiting: NonNullable<CardView["waiting"]>;
  bot: Bot | undefined;
}) {
  const { t } = useTranslation();
  const failed = stuck === "failed";
  const sent = useSentLine()(card.sends);
  const asked = { id: card.id, title: card.title, botId: card.botId, since };
  const asks = failed ? null : cardQuestions(reason);
  const answer = useAnswerCard(card.id, bot, since);
  const draft = useAnswerDraft(cardPlace(asked), wordsAnswer);
  const given = useAnswerFiles(draft.written, draft.change);
  const value = wordsAnswer(draft.written);
  // An answer begun earlier opens where it was left.
  const [answering, setAnswering] = useState(value !== "");
  const send = () =>
    void draft.send(() =>
      answer.mutateAsync(value).then(
        () => {
          setAnswering(false);
          return true;
        },
        () => false,
      ),
    );
  if (asks)
    return (
      <View className="rounded-2xl bg-elevated px-4 py-3">
        <Text size="subhead" strong accessibilityRole="header">
          {t(`board.stuck.${stuck}`)}
        </Text>
        <CardQuestionsForm card={asked} asks={asks} bot={bot} />
      </View>
    );
  return (
    <View className="gap-3 rounded-2xl bg-warning-soft px-4 py-3">
      <View className="flex-row items-start gap-3">
        <Icon icon={TriangleAlert} tone="warning" />
        <View className="flex-1 gap-0.5">
          <Text size="subhead" strong>
            {t(`board.stuck.${refused ? "refused" : stuck}`)}
          </Text>
          {reason && refused ? (
            <Text size="subhead" selectable>
              {t("chat.run.refusedReason", { reason })}
            </Text>
          ) : reason && failed ? (
            <Folded label={t("settings.hermesUpdate.hermesSays")} text={reason} />
          ) : reason ? (
            <Text size="subhead" selectable>
              {reason}
            </Text>
          ) : null}
          {sent && failed ? (
            <Text testID="maybe-sent" size="subhead">
              {sent}
            </Text>
          ) : null}
        </View>
      </View>
      {answering ? (
        <>
          <AnswerWords
            testID="card-answer"
            label={t("board.card.answerLabel")}
            files={given.of(OWN_WORDS)}
            value={draft.written.words[OWN_WORDS] ?? ""}
            onValue={(text) => draft.change((was) => ({ ...was, words: { [OWN_WORDS]: text } }))}
          />
          <Text size="footnote" tone="ink-2">
            {t(failed ? "board.card.retryHint" : "board.card.answerHint")}
          </Text>
          <View className="items-end">
            <Button
              testID="answer-card"
              variant="primary"
              disabled={(!value && !failed) || given.uploading}
              busy={answer.isPending}
              onPress={send}
            >
              {t(failed ? "board.card.retry" : "board.card.send")}
            </Button>
          </View>
        </>
      ) : (
        <View className="ms-8 items-start">
          <Button testID="reply-card" variant="primary" onPress={() => setAnswering(true)}>
            {t(failed ? "board.card.retry" : "board.card.reply")}
          </Button>
        </View>
      )}
    </View>
  );
}

/**
 * The cards this one waits for, was split into or holds up, each with where it stands. What it
 * waits for is changed here; its parts are its Bot's.
 */
function Links({ card, onOpen }: { card: CardView; onOpen: (id: string) => void }) {
  const { t } = useTranslation();
  const waits = useWaits(card);
  const relations = (["splitInto", "waitsOn", "waitedBy"] as const).filter(
    (relation) =>
      card.links.some((link) => link.relation === relation) ||
      (relation === "waitsOn" && waits.editable),
  );
  return relations.map((relation) => {
    const links = card.links.filter((link) => link.relation === relation);
    // Finished work goes to the archive by itself and still counts.
    const done = links.filter(({ status }) => status === "done" || status === "archived").length;
    const own = relation === "waitsOn";
    return (
      <Block
        key={relation}
        id={`card-links-${relation}`}
        title={
          links.length === 0
            ? t(`board.card.${relation}`)
            : `${t(`board.card.${relation}`)} · ${done}/${links.length}`
        }
      >
        {links.length === 0 ? (
          <Text size="footnote" tone="ink-2" className="px-1">
            {t("board.waits.none")}
          </Text>
        ) : (
          <View className="rounded-2xl bg-elevated p-1">
            {links.map((link) => {
              const place = t(`board.columns.${link.status}`, { defaultValue: link.status });
              return (
                <View key={link.id} className="flex-row items-center">
                  <View className="flex-1">
                    <Pressable
                      testID={`link-${link.id}`}
                      accessibilityLabel={`${link.title}, ${place}`}
                      onPress={() => onOpen(link.id)}
                      className="min-h-12 flex-row items-center gap-2.5 rounded-xl px-3 py-2"
                    >
                      <View className="w-4 items-center">
                        <StatusMark
                          status={cardStatusSchema.safeParse(link.status).data ?? "todo"}
                        />
                      </View>
                      <Text size="footnote" className="flex-1">
                        {link.title}
                      </Text>
                      <Text size="caption" tone="ink-2">
                        {place}
                      </Text>
                    </Pressable>
                  </View>
                  {own && waits.editable ? (
                    <IconButton
                      testID={`remove-wait-${link.id}`}
                      icon={X}
                      disabled={waits.pending}
                      label={t("board.waits.remove", { title: link.title })}
                      onPress={() => waits.remove(link)}
                    />
                  ) : null}
                </View>
              );
            })}
          </View>
        )}
        {own ? <AddCardWait card={card} /> : null}
      </Block>
    );
  });
}

/**
 * Everything on a card under its title: who does it and the moves, what it waits for, what to do,
 * what came of it, the cards it waits on or was split into, its comments and its history.
 */
function CardBody({
  card,
  bots,
  onOpen,
}: {
  card: CardView;
  bots: Bot[];
  onOpen: (id: string) => void;
}) {
  const { t } = useTranslation();
  const bot = bots.find((each) => each.id === cardTarget(card));
  const note = useCardNote();
  const quiet = card.quiet && note(card, bots.find(({ id }) => id === card.quiet?.botId)?.name);
  const stopped = useCeilingNote()(
    card,
    (id) => bots.find((each) => each.id === id)?.name ?? t("board.unknownBot"),
  );
  const plan = usePlanOfCard(card.id).data;
  const held = heldBy(card);
  const outcome = card.result ?? card.summary;
  const { verdicts, left, unchecked } = checkStory(card);
  const { body, source } = splitSource(card.body);
  const accepted = card.status === "done" && !unchecked;
  const talks = useCardTalks(card.id, card.status === "running");
  return (
    <View className="gap-5">
      <Actions card={card} bots={bots} />
      <CardCost card={card} />
      <Settled card={card} />
      {plan ? <PlanLine plan={plan} cardId={card.id} /> : null}
      {!card.transferTo && card.waiting ? (
        <UploadApi>
          <Waiting
            key={cardAnswerKey(card.id, card.waiting.since)}
            card={card}
            waiting={card.waiting}
            bot={bot}
          />
        </UploadApi>
      ) : null}
      {card.untouchedSince === undefined ? null : <Untouched card={card} />}
      {quiet ? (
        <View testID="card-quiet">
          <Notice icon={Clock}>{quiet}</Notice>
        </View>
      ) : null}
      {stopped ? (
        <View testID="card-stopped">
          <Notice icon={Gauge}>{stopped}</Notice>
        </View>
      ) : null}
      {held ? <Notice icon={Clock}>{t(`board.events.held.${held}`)}</Notice> : null}
      <Block title={t("board.card.what")} id="card-what">
        <Words>{body || t("board.card.noDetails")}</Words>
        {source ? <Source source={source} /> : null}
      </Block>
      {card.doneWhen.length > 0 ? (
        <Block title={t("board.check.doneWhen")} id="card-done-when">
          <DoneWhen card={card} bots={bots} />
        </Block>
      ) : null}
      {outcome ? (
        <Block
          title={card.result ? t("board.card.result") : t("board.card.summary")}
          id="card-result"
        >
          <Words>{outcome}</Words>
          <ClaimsMark
            claims={card.claims}
            botName={
              (bots.find((each) => each.id === card.maker) ?? bot)?.name ?? t("work.plan.someone")
            }
          />
          {card.status === "done" && !card.check ? (
            <Text testID="nobody-checked" size="footnote" tone="ink-2" className="px-1">
              {t("claims.nobodyChecked")}
            </Text>
          ) : null}
        </Block>
      ) : null}
      {card.check && (verdicts.length > 0 || unchecked) ? (
        <Block title={t("board.check.how")} id="card-check">
          <CheckStory card={card} bots={bots} />
        </Block>
      ) : null}
      {card.check && (left || accepted) ? (
        <Block title={t("board.check.left")} id="card-left">
          <Words>{left ?? t("board.check.nothingLeft")}</Words>
        </Block>
      ) : null}
      <Block title={t("board.files.title")} id="card-files">
        <CardFiles card={card} bots={bots} />
      </Block>
      {plannable(card) ? (
        <Block title={t("board.handling.label")} id="card-handling">
          <Handling card={card} />
        </Block>
      ) : null}
      {plannable(card) ? (
        <Block title={t("board.priority.label")} id="card-plan">
          <Plan card={card} />
        </Block>
      ) : null}
      <Links card={card} onOpen={onOpen} />
      {card.historyIncomplete ? (
        <Notice tone="warning" icon={TriangleAlert}>
          {t("board.card.historyIncomplete")}
        </Notice>
      ) : null}
      {talks ? (
        <Block title={t("activity.between.title")} id="card-between">
          <CardTalks talks={talks} />
        </Block>
      ) : null}
      <Block title={t("board.card.comments")} id="card-comments">
        <Comments card={card} bot={bot} bots={bots} />
      </Block>
      {card.history.length > 0 ? (
        <Block title={t("board.card.history")} id="card-history">
          <History card={card} bots={bots} />
        </Block>
      ) : null}
    </View>
  );
}

/** A card that could not be read: gone from the board, or out of reach for now. */
function Unread({
  card,
  leave,
  onLeave,
}: {
  card: ReturnType<typeof useCard>;
  leave: string;
  onLeave: () => void;
}) {
  const { t } = useTranslation();
  const code = errorCodeOf(card.error);
  return code === "NOT_FOUND" ? (
    <EmptyState title={t("board.card.gone")} action={<Button onPress={onLeave}>{leave}</Button>} />
  ) : (
    <LoadError
      message={
        code === "SERVICE_UNAVAILABLE" ? t("board.card.unavailable") : t("board.card.loadError")
      }
      onRetry={() => void card.refetch()}
    />
  );
}

/**
 * One task beside the wide board, which stays in view as the board scrolls: where it stands, its
 * title and everything under it, with the card's own page a press away.
 */
export function CardPanel({
  id,
  onOpen,
  onClose,
}: {
  id: string;
  onOpen: (id: string) => void;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const when = useWhen();
  const card = useCard(id);
  const { bots } = useBoardBots();
  const view = card.data;
  const time = view ? when.card(view) : null;
  return (
    <View
      testID="card-panel"
      style={{ paddingTop: insets.top }}
      className="w-100 border-s border-line bg-bg"
    >
      <View className="flex-row items-center gap-2 px-4 pt-2 pb-1">
        <View className="flex-1 flex-row flex-wrap items-center gap-2">
          {view ? <Standing card={view} /> : null}
        </View>
        <IconButton
          testID="open-card-page"
          icon={Maximize2}
          label={t("board.card.openPage")}
          onPress={() => go(`/board/${id}`)}
        />
        <IconButton
          testID="close-card"
          icon={X}
          variant="filled"
          label={t("board.card.close")}
          onPress={onClose}
        />
      </View>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="handled"
        bottomOffset={24}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 8,
          paddingBottom: insets.bottom + 24,
        }}
      >
        {card.isPending ? (
          <ListSkeleton rows={3} />
        ) : view ? (
          <View className="gap-4">
            <View className="gap-1 px-1">
              <Text size="headline" accessibilityRole="header">
                {view.title}
              </Text>
              {time ? (
                <Text size="caption" tone="ink-2">
                  {time}
                </Text>
              ) : null}
            </View>
            <CardBody card={view} bots={bots} onOpen={onOpen} />
          </View>
        ) : (
          <Unread card={card} leave={t("board.card.close")} onLeave={onClose} />
        )}
      </KeyboardAwareScrollView>
    </View>
  );
}

/**
 * One task as its own page, where a phone opens a card and where the panel's full page leads: where
 * it stands, who is on it, what it asks for and everything under it. Hermes keeps every change in
 * the card's history; the page follows the board live.
 */
export function CardPage({ id }: { id: string }) {
  const { t } = useTranslation();
  const when = useWhen();
  const card = useCard(id);
  const { bots } = useBoardBots();
  const view = card.data;
  return (
    <Page
      title={view?.title ?? t("board.title")}
      intro={view ? (when.card(view) ?? undefined) : undefined}
      onBack={() => back("/board")}
    >
      {card.isPending ? (
        <ListSkeleton rows={3} />
      ) : view ? (
        <>
          <View className="flex-row flex-wrap items-center gap-2">
            <Standing card={view} />
          </View>
          <CardBody card={view} bots={bots} onOpen={(next) => go(`/board/${next}`)} />
        </>
      ) : (
        <Unread card={card} leave={t("board.card.back")} onLeave={() => backTo("/board")} />
      )}
    </Page>
  );
}
