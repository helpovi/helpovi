import type { DecisionView } from "@helpovi/api/schemas/company";
import type { BlockedCard } from "@helpovi/api/schemas/hub";
import {
  type Away,
  limitStanding,
  fullDiskStanding,
  openBrowserStanding,
  pleaStanding,
  repairStanding,
  type ShownRequest,
  stalledGoalStanding,
  type Standing,
} from "@helpovi/core";
import {
  type Answered,
  answeredKey,
  ASK_KINDS,
  type AskKind,
  askPlace,
  blockedKind,
  DECISION,
  type OnAskAnswered as OnAnswered,
  standingOf,
  useAnsweredToday,
  useAnsweredWords,
  useBudgetWarning,
  useDecision,
  useWaitWords,
  type WaitingEntry,
  type Waits,
} from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { hueForBot } from "@helpovi/tokens";
import { Button } from "@helpovi/ui-native/components/button";
import { FilterPills } from "@helpovi/ui-native/components/filter-pills";
import { Icon } from "@helpovi/ui-native/components/icon";
import { ListGroup } from "@helpovi/ui-native/components/list";
import { Page } from "@helpovi/ui-native/components/page";
import { Pressable } from "@helpovi/ui-native/components/pressable";
import { EmptyState, ListSkeleton, LoadError, Notice } from "@helpovi/ui-native/components/states";
import { Text } from "@helpovi/ui-native/components/text";
import { useFocusEffect } from "expo-router";
import { CircleAlert, Info, KanbanSquare } from "lucide-react-native";
import { type ReactNode, useCallback, useEffect, useState } from "react";
import { BackHandler, View } from "react-native";

import { RequestCard, RequestFace, useRequestAnswer } from "@/components/access/request-card";
import { BotFace } from "@/components/bot-face";
import { AskBody, askHeading, askLabel, Buttons, useTakeBack } from "@/components/chat/ask-card";
import { AskLink } from "@/components/colleagues/ask-link";
import { AskedOfMe } from "@/components/colleagues/asked-of-me";
import { CardAnswer, LaterWork } from "@/components/company/blocked-card";
import { useMoney } from "@/components/company/budget";
import {
  DecisionDetail,
  DecisionFace,
  DecisionLoaded,
  DetailCard,
  DetailHeading,
  DetailPlate,
  PlateTitle,
  RowChevron,
  RowText,
  useDecisionWords,
  WaitingDot,
} from "@/components/company/decisions";
import { useBotOf } from "@/components/connections/bot-subpage";
import { useMessagingWords } from "@/components/messaging/parts";
import { useWaitingAsk } from "@/components/roster/waiting";
import { useRosterWords } from "@/components/roster/words";
import { useShell } from "@/components/shell/shell-context";
import { TAB_ROOM } from "@/components/shell/tab-bar";
import { TabPage } from "@/components/shell/tab-page";
import { SecurityUpdateNotice } from "@/components/update/security";
import { go } from "@/lib/go";
import { useSession } from "@/lib/session";

import { DecideAloneOffers } from "./decide-alone";
import { SettledWaits } from "./kept-answers";
import { MailNotices } from "./mail-notices";
import { FullDiskCard, FullDiskTitle } from "./full-disk";
import { OpenBrowsers, OpenBrowserTitle } from "./open-browsers";
import { BringBack, ItemLater, PutOffList } from "./put-off";
import { LimitTitle, ReachedLimits } from "./reached-limits";
import { DueReminders, RemindersAhead } from "./reminders";
import { Repairs, RepairTitle } from "./repairs";
import { Repeats } from "./repeats";
import { RoutineOffers } from "./routine-offers";
import { SendSuggestions } from "./send-trust";
import { SharedLessons } from "./shared-lessons";
import { StalledGoals, StalledGoalTitle } from "./stalled-goals";
import { Suggestions } from "./suggestions";
import { UnsentMessages } from "./unsent-messages";
import { useWaitItems } from "./use-for-you";
import { MissedWork, PleaTitle, WorkPleas } from "./work-pleas";

type Filter = "all" | AskKind;

/** What the address opens: one of the list's items, or a decision answered today by its id. */
type Opened = Waits | { type: "decision"; key: string; id: string; view?: DecisionView };
type PhoneWaits = Extract<Waits, { type: "ask" | "card" | "request" }>;

type Open = (key: string | undefined) => void;

/**
 * For you (the phone's second tab, and a rail page on an iPad): everything only the person can
 * settle, newest first under the count of what is still theirs, then what they answered today.
 * On an iPad the list stands beside the open item and filters by what each asks (approval, a
 * question, permission); on a phone each item opens over the list with Back to it.
 * `open` names the open item: `decision:<id>`, `ask:<bot>:<ask>`, `card:<id>` or
 * `request:<bot>:<platform>:<id>`; `onOpen` puts another in the address.
 * What an owner has to put right before work goes on stands over the list, then what colleagues ask
 * of the person, the messages they asked to be reminded of, those that could not go at their time
 * and mail in their name that started nothing; reminders still to come fold under it.
 * Later puts an open item off for this person alone and Remove takes it off their list; both fold
 * under the list. What Helpovi proposes and nobody waits on folds under it with what people let
 * their colleagues know, and neither counts as waiting.
 * A warning follows while the company's spending nears its budget; when nothing waits, neither in
 * the list nor over or under it, the Bots look back happy.
 */
export function ForYouScreen({ open, onOpen }: { open?: string; onOpen: Open }) {
  const { t } = useTranslation();
  const { person } = useSession();
  const { wide } = useShell();
  const waiting = useWaitItems();
  const { decisions, loading, boardUnread, count, asks, items, later, removed } = waiting;
  const { unread, reading, reread, reminders } = waiting;
  // Cards come from a dozen reads. They show together the first time, so that none pushes away what
  // the person is about to press; once shown, the list stays through every later read.
  const [settled, setSettled] = useState(false);
  if (!settled && !reading && (!loading || items.length > 0)) setSettled(true);
  // What could not be read may wait too, so the page does not say that nothing does.
  const stands = waiting.stands || unread;
  const [filter, setFilter] = useState<Filter>("all");

  // An ask answered here stays in the list as answered, so today's answers leave it out.
  const kept = new Set(asks.entries.flatMap((entry) => entry.done?.answer ?? []));
  const answered = useAnsweredToday(person.id, kept);

  const counts = Object.fromEntries(
    ASK_KINDS.map((kind) => [kind, items.filter((each) => each.open && each.kind === kind).length]),
  ) as Record<AskKind, number>;
  // A filter whose kind has gone shows everything again; a phone shows no filters at all.
  const shown: Filter = wide && filter !== "all" && counts[filter] > 0 ? filter : "all";
  const listed = shown === "all" ? items : items.filter((each) => each.kind === shown);

  const named: Opened | undefined = !open
    ? undefined
    : (items.find((each) => each.key === open) ??
      later.find(({ item }) => item.key === open)?.item ??
      (open.startsWith(DECISION)
        ? {
            type: "decision",
            key: open,
            id: open.slice(DECISION.length),
            view: answered.flatMap((each) =>
              each.kind === "decision" && `${DECISION}${each.view.id}` === open ? [each.view] : [],
            )[0],
          }
        : undefined));
  const first = wide && !named ? (listed.find((each) => each.open) ?? listed[0]) : undefined;
  // The address names the item shown first, so it stays open once answered.
  const firstKey = first?.key;
  useEffect(() => {
    if (firstKey) onOpen(firstKey);
  }, [firstKey, onOpen]);

  const target = named ?? first;
  const until = later.find(({ item }) => item.key === target?.key)?.until ?? null;

  // A task or a request leaves the list once answered; on a phone its page stays, with what is next.
  const [last, setLast] = useState<PhoneWaits | null>(null);
  if (named && named.type !== "decision" && named.key !== last?.key) setLast(named);
  const gone =
    settled && !named && !loading && !unread && !boardUnread && last && last.key === open
      ? last
      : undefined;
  const opened = named ?? gone;
  if (!wide && opened) {
    const answeredIt = !("open" in opened) || !opened.open || gone !== undefined;
    return (
      <PhoneOpened
        key={opened.key}
        item={opened}
        until={until}
        gone={gone !== undefined}
        onAnswered={asks.answered}
        onClose={() => onOpen(undefined)}
      >
        {answeredIt && !loading ? (
          <NextWaiting
            left={items.filter((each) => each.open && each.key !== opened.key)}
            onOpen={onOpen}
          />
        ) : null}
      </PhoneOpened>
    );
  }

  if (!settled)
    return (
      <TabPage title={t("shell.forYou.title")} full={wide}>
        <SecurityUpdateNotice />
        <ListSkeleton rows={3} />
      </TabPage>
    );

  // One the person put off still opens beside the list when nothing else is there.
  const nothing = items.length === 0 && answered.length === 0 && until === null;
  const lists = (
    <Lists
      items={listed}
      answered={answered}
      stands={stands}
      current={wide ? target?.key : undefined}
      onOpen={onOpen}
    />
  );
  const under = (
    <>
      <PutOffItems later={later} removed={removed} onOpen={onOpen} />
      <RemindersAhead reminders={reminders.ahead} />
      <BudgetWarning />
    </>
  );
  return (
    <TabPage
      title={t("shell.forYou.title")}
      intro={count > 0 ? t("shell.forYou.count", { count }) : undefined}
      full={wide}
      lead={
        wide && items.length > 0 ? (
          <FilterPills
            label={t("roster.filter.label")}
            value={shown}
            onChange={setFilter}
            options={[
              {
                value: "all" as const,
                label: t("roster.filter.all"),
                count: items.filter((each) => each.open).length,
              },
              ...ASK_KINDS.filter((kind) => counts[kind] > 0).map((kind) => ({
                value: kind,
                label: t(`roster.tag.${kind}`),
                count: counts[kind],
              })),
            ]}
          />
        ) : undefined
      }
    >
      <SecurityUpdateNotice />
      <SettledWaits />
      {waiting.disks.map((disk) => (
        <FullDiskCard key={disk.since} disk={disk} />
      ))}
      <Repairs repairs={waiting.repairs} />
      <WorkPleas pleas={waiting.pleas} />
      <ReachedLimits limits={waiting.limits} />
      <OpenBrowsers browsers={waiting.browsers} />
      <StalledGoals goals={waiting.goals} />
      <MissedWork missed={waiting.missed} />
      <Repeats repeats={waiting.repeats} />
      <AskedOfMe requests={waiting.asked} />
      <DueReminders reminders={reminders.due} />
      <UnsentMessages messages={waiting.unsent} />
      <MailNotices notices={waiting.mail} />
      <SharedLessons waiting={waiting.shares.waiting} fresh={[]} />
      {decisions.isError || unread ? (
        <LoadError
          message={t("company.hub.waitingError")}
          onRetry={() => {
            if (decisions.isError) void decisions.refetch();
            if (unread) reread();
          }}
        />
      ) : null}
      {boardUnread ? <Notice icon={Info}>{t("company.hub.boardUnread")}</Notice> : null}
      {loading && items.length === 0 ? (
        <ListSkeleton rows={3} />
      ) : nothing ? (
        decisions.isError || boardUnread || stands ? null : (
          <NothingWaits />
        )
      ) : wide ? (
        <View className="flex-row items-start gap-4">
          <View className="flex-2 gap-3">
            {lists}
            {under}
          </View>
          <View className="flex-3">
            {target ? (
              <OpenItem
                key={target.key}
                item={target}
                until={until}
                titled
                onAnswered={asks.answered}
              />
            ) : stands ? null : (
              <NothingWaits />
            )}
          </View>
        </View>
      ) : (
        lists
      )}
      {nothing || !wide ? under : null}
      <Suggestions count={waiting.proposed}>
        <SharedLessons waiting={[]} fresh={waiting.shares.fresh} />
        <SendSuggestions suggestions={waiting.suggestions} />
        <DecideAloneOffers offers={waiting.alone} />
        <RoutineOffers offers={waiting.offers} />
      </Suggestions>
      <AskLink />
    </TabPage>
  );
}

/**
 * What the person put off, each opening as it does in the list, and what they removed of the cards
 * over the list.
 */
function PutOffItems({
  later,
  removed,
  onOpen,
}: {
  later: Away<Waits>[];
  removed: ReturnType<typeof useWaitItems>["removed"];
  onOpen: Open;
}) {
  const words = useWaitWords(useDecisionWords(), useMessagingWords().person);
  const card = (standing: Standing, until: number, title: ReactNode, onPress?: () => void) => ({
    key: standing.key,
    until,
    item: { standing, title, onPress },
  });
  return (
    <PutOffList
      items={[
        ...later.map(({ item, until }) =>
          card(standingOf(item), until, words(item).title, () => onOpen(item.key)),
        ),
        ...removed.repairs.map(({ item, until }) =>
          card(repairStanding(item), until, <RepairTitle repair={item} />),
        ),
        ...removed.pleas.map(({ item, until }) =>
          card(pleaStanding(item), until, <PleaTitle plea={item} />),
        ),
        ...removed.limits.map(({ item, until }) =>
          card(limitStanding(item), until, <LimitTitle limit={item} />),
        ),
        ...removed.browsers.map(({ item, until }) =>
          card(openBrowserStanding(item), until, <OpenBrowserTitle open={item} />),
        ),
        ...removed.disks.map(({ item, until }) =>
          card(fullDiskStanding(item), until, <FullDiskTitle disk={item} />),
        ),
        ...removed.goals.map(({ item, until }) =>
          card(stalledGoalStanding(item), until, <StalledGoalTitle goal={item} />),
        ),
      ]}
    >
      {({ title, standing, onPress }) => ({
        title,
        onPress,
        back: <BringBack standing={standing} />,
      })}
    </PutOffList>
  );
}

/**
 * What waits in one card (with what was answered here in its place), or the Bots looking back
 * happy when nothing does, then what the person answered today in another.
 */
function Lists({
  items,
  answered,
  stands,
  current,
  onOpen,
}: {
  items: Waits[];
  answered: Answered[];
  /** Whether cards outside the list wait, so an empty list does not say that nothing does. */
  stands: boolean;
  current: string | undefined;
  onOpen: Open;
}) {
  const { t } = useTranslation();
  if (items.length + answered.length === 0 && stands) return null;
  return (
    <View className="gap-4.5">
      {items.length === 0 ? (
        stands ? null : (
          <NothingWaits />
        )
      ) : (
        <ListGroup
          title={t("shell.forYou.waiting")}
          aside={String(items.filter((each) => each.open).length)}
        >
          {items.map((item) => (
            <WaitRow key={item.key} item={item} current={item.key === current} onOpen={onOpen} />
          ))}
        </ListGroup>
      )}
      {answered.length > 0 ? (
        <ListGroup title={t("shell.forYou.answered.title")} aside={String(answered.length)}>
          {answered.map((each) => (
            <AnsweredRow key={answeredKey(each)} each={each} current={current} onOpen={onOpen} />
          ))}
        </ListGroup>
      ) : null}
    </View>
  );
}

const ROW = "min-h-17 flex-row items-center gap-3 px-3.5 py-2";

/**
 * One item waiting for the person: its face with the waiting dot while it is still theirs, its
 * title, and a line with who brought it, what it asks and when; it opens the item.
 */
function WaitRow({ item, current, onOpen }: { item: Waits; current: boolean; onOpen: Open }) {
  const { t } = useTranslation();
  const words = useWaitWords(useDecisionWords(), useMessagingWords().person);
  const { title, amount, line } = words(item);
  return (
    <Pressable
      testID={`waits-${item.type}`}
      accessibilityState={{ selected: current }}
      accessibilityLabel={[title, amount, item.open ? t("botState.waiting") : null, line]
        .filter(Boolean)
        .join(", ")}
      onPress={() => onOpen(item.key)}
      className={`${ROW} ${current ? "bg-fill-1" : ""}`}
    >
      <WaitFace item={item} />
      <RowText title={title} amount={amount} line={line} />
      <RowChevron />
    </Pressable>
  );
}

/**
 * One answer the person gave today: a decision opens; a Bot's ask is a line with Undo while the
 * answer allows it.
 */
function AnsweredRow({
  each,
  current,
  onOpen,
}: {
  each: Answered;
  current: string | undefined;
  onOpen: Open;
}) {
  const { t } = useTranslation();
  const words = useAnsweredWords(useDecisionWords())(each);
  const takeBack = useTakeBack();
  if (each.kind === "decision") {
    const { view } = each;
    const key = `${DECISION}${view.id}`;
    return (
      <Pressable
        testID={`answered-${view.id}`}
        accessibilityState={{ selected: current === key }}
        accessibilityLabel={`${words.title}, ${words.line}`}
        onPress={() => onOpen(key)}
        className={`${ROW} ${current === key ? "bg-fill-1" : ""}`}
      >
        <DecisionFace view={view} size={40} />
        <RowText {...words} />
        <RowChevron />
      </Pressable>
    );
  }
  const { answer } = each;
  return (
    <View testID={`answer-${answer.id}`} className={`${ROW} flex-wrap`}>
      <BotFace botId={answer.botId} size={40} state="idle" />
      <View accessible className="min-w-32 flex-1 flex-row">
        <RowText {...words} />
      </View>
      {answer.undo ? (
        <Button
          testID="take-back"
          size="sm"
          busy={takeBack.isPending && takeBack.variables === answer.id}
          disabled={takeBack.isPending}
          onPress={() => takeBack.mutate(answer.id)}
        >
          {t("asks.done.undo")}
        </Button>
      ) : null}
    </View>
  );
}

/** A blocked card's face while no Bot has it. */
function CardFace({ size }: { size: 32 | 40 }) {
  return (
    <View
      style={{ width: size, height: size }}
      className="items-center justify-center rounded-full bg-fill-1"
    >
      <Icon icon={KanbanSquare} size={size / 2} tone="ink-2" />
    </View>
  );
}

/**
 * A waiting item's face: the decision's, or the asking Bot's with the platform's badge for a
 * person asking to message it, and the waiting dot while the item is still the person's.
 */
function WaitFace({ item }: { item: Waits }) {
  if (item.type === "decision")
    return <DecisionFace view={item.view} size={40} waiting={item.open} />;
  const state = item.open ? "waiting" : "done";
  return (
    <View>
      {item.type === "request" ? (
        <RequestFace request={item.request} size={40} />
      ) : item.type === "ask" ? (
        <BotFace
          botId={item.entry.card.bot.id}
          hue={hueForBot(item.entry.card.bot)}
          size={40}
          state={state}
        />
      ) : item.card.botId ? (
        <BotFace botId={item.card.botId} size={40} state={state} />
      ) : (
        <CardFace size={40} />
      )}
      {item.open ? <WaitingDot /> : null}
    </View>
  );
}

/**
 * The open item: a decision as the Decisions page draws it, a Bot's ask, a blocked card or a
 * person's request under the ink plate with its answers, then Remove and Later, or when it is back
 * (`until`). `titled` leaves the title to the page on a phone.
 */
function OpenItem({
  item,
  until,
  titled,
  onAnswered,
}: {
  item: Opened;
  until: number | null;
  titled: boolean;
  onAnswered: OnAnswered;
}) {
  return (
    <View className="gap-3">
      <ItemDetail item={item} titled={titled} onAnswered={onAnswered} />
      {"open" in item ? <ItemLater item={item} until={until} /> : null}
    </View>
  );
}

function ItemDetail({
  item,
  titled,
  onAnswered,
}: {
  item: Opened;
  titled: boolean;
  onAnswered: OnAnswered;
}) {
  if (item.type === "decision")
    return (
      <OpenDecision id={"id" in item ? item.id : item.view.id} view={item.view} titled={titled} />
    );
  if (item.type === "ask")
    return <OpenAsk entry={item.entry} titled={titled} onAnswered={onAnswered} />;
  if (item.type === "card") return <OpenCard card={item.card} titled={titled} />;
  return <OpenRequest request={item.request} titled={titled} />;
}

/**
 * A card a Bot blocked on a person, under the plate: the Bot, what kind of help it needs and since
 * when, the way to its page on the board, then what it needs in the Bot's words and the answer.
 */
function OpenCard({ card, titled }: { card: BlockedCard; titled: boolean }) {
  const { t } = useTranslation();
  const time = useRosterWords().time;
  const bot = useBotOf(card.botId ?? "");
  const known = card.botId ? { name: bot.name } : undefined;
  return (
    <DetailCard testID={`for-you-card-${card.id}`} label={card.title}>
      <DetailPlate
        face={
          card.botId ? (
            <BotFace botId={card.botId} hue={bot.hue} size={32} state="waiting" />
          ) : (
            <CardFace size={32} />
          )
        }
        by={known?.name ?? t("company.hub.card.nobody")}
        meta={[blockedKind(card, t), card.since === null ? null : time(card.since, Date.now())]
          .filter(Boolean)
          .join(" · ")}
        pill={t("botState.waiting")}
        waiting
        chat={null}
      >
        {titled ? <PlateTitle>{card.title}</PlateTitle> : null}
      </DetailPlate>
      <View className="gap-2 px-3">
        <CardAnswer card={card} bot={known} />
        <LaterWork card={card} />
        <Button
          testID="open-card"
          variant="quiet"
          onPress={() => go(`/board/${encodeURIComponent(card.id)}`)}
        >
          {t("shell.forYou.card.open")}
        </Button>
      </View>
    </DetailCard>
  );
}

function OpenDecision({
  id,
  view,
  titled,
}: {
  id: string;
  view: DecisionView | undefined;
  titled: boolean;
}) {
  const decision = useDecision(id, view);
  return (
    <DecisionLoaded decision={decision}>
      {(loaded) => <DecisionDetail view={loaded} titled={titled} />}
    </DecisionLoaded>
  );
}

/**
 * A Bot's ask under the plate: the Bot, where it sits and when it asked, the way to its chat and
 * what it asks, then the ask's own answers. Once answered here it closes to the answered card,
 * with Undo while the answer allows.
 */
function OpenAsk({
  entry,
  titled,
  onAnswered,
}: {
  entry: WaitingEntry;
  titled: boolean;
  onAnswered: OnAnswered;
}) {
  const { t } = useTranslation();
  const { card } = entry;
  const { asker, respond, answered } = useWaitingAsk(entry, onAnswered);
  if (answered) return answered;
  return (
    <DetailCard testID={`open-ask-${card.ask.kind}`} label={askLabel(card.ask, card.bot.name, t)}>
      <DetailPlate
        face={<BotFace botId={card.bot.id} hue={asker.hue} size={32} state="waiting" />}
        by={card.bot.name}
        meta={asker.meta}
        pill={t("botState.waiting")}
        waiting
        chat={card.bot.id}
        topic={card.kept?.topic ?? null}
        {...(card.group ? { group: card.group.id } : {})}
      >
        {titled ? <PlateTitle>{askHeading(card.ask, card.bot.name, t)}</PlateTitle> : null}
      </DetailPlate>
      <View className="px-3">
        <AskBody
          ask={card.ask}
          botName={card.bot.name}
          place={askPlace(card.ask, card.bot.id, card.kept?.topic ?? null, card.kept !== undefined)}
          onRespond={respond}
        />
      </View>
    </DetailCard>
  );
}

/**
 * A person asking to message a Bot, under the plate: who asks, on what and when, what Allow and
 * Not now do, and the two answers. Once allowed it closes to the receipt with Undo.
 */
function OpenRequest({ request, titled }: { request: ShownRequest; titled: boolean }) {
  const { t } = useTranslation();
  const { access } = useShell();
  const time = useRosterWords().time;
  const { person, values, busy, allow } = useRequestAnswer(request, access);
  if (request.allowed) return <RequestCard request={request} access={access} density="roomy" />;
  return (
    <DetailCard
      testID={`open-request-${request.requestId}`}
      label={t("messaging.request.label", values)}
    >
      <DetailPlate
        face={<RequestFace request={request} size={32} />}
        by={person}
        meta={[values.platform, time(request.at, Date.now())].join(" · ")}
        pill={t("botState.waiting")}
        waiting
        chat={null}
      >
        {titled ? <PlateTitle>{t("messaging.request.wants", values)}</PlateTitle> : null}
      </DetailPlate>
      <View className="gap-1.5 px-3">
        <DetailHeading>{t("shell.forYou.request.ifAllowed")}</DetailHeading>
        <Text size="subhead">{t("shell.forYou.request.body", values)}</Text>
        <Text size="footnote" tone="ink-2">
          {t("messaging.request.effect", values)}
        </Text>
        <Buttons>
          <Button testID="not-now" onPress={() => access.notNow(request)}>
            {t("messaging.request.notNow")}
          </Button>
          <Button testID="allow" variant="primary" busy={busy} onPress={() => void allow()}>
            {t("messaging.request.allow")}
          </Button>
        </Buttons>
      </View>
    </DetailCard>
  );
}

interface PhoneOpenedProps<T> {
  item: T;
  until: number | null;
  onClose: () => void;
  /** What follows the item, as the way to the next one. */
  children: ReactNode;
}

/**
 * The open item over the phone's list, its title on the page and Back to the list. `gone` says that
 * it was answered and left the list while its page was open.
 */
function PhoneOpened({
  item,
  until,
  gone,
  onAnswered,
  onClose,
  children,
}: PhoneOpenedProps<Opened> & { gone: boolean; onAnswered: OnAnswered }) {
  // Android's Back closes the item too, for it is no page of its own.
  useFocusEffect(
    useCallback(() => {
      const listening = BackHandler.addEventListener("hardwareBackPress", () => {
        onClose();
        return true;
      });
      return () => listening.remove();
    }, [onClose]),
  );
  if (item.type === "decision")
    return (
      <PhoneDecision item={item} until={until} onClose={onClose}>
        {children}
      </PhoneDecision>
    );
  return (
    <PhoneWait item={item} until={until} gone={gone} onAnswered={onAnswered} onClose={onClose}>
      {children}
    </PhoneWait>
  );
}

/** After an answer on a phone: the way to the next thing that waits, or that nothing else does. */
function NextWaiting({ left, onOpen }: { left: readonly Waits[]; onOpen: Open }) {
  const { t } = useTranslation();
  const next = left[0];
  return next ? (
    <Button testID="next-waiting" variant="primary" size="lg" onPress={() => onOpen(next.key)}>
      {t("shell.forYou.next", { count: left.length })}
    </Button>
  ) : (
    <Text
      testID="none-waiting"
      size="footnote"
      tone="ink-2"
      accessibilityLiveRegion="polite"
      className="px-1 text-center"
    >
      {t("shell.forYou.waitingNone")}
    </Text>
  );
}

function PhoneDecision({
  item,
  until,
  onClose,
  children,
}: PhoneOpenedProps<Extract<Opened, { type: "decision" }>>) {
  const { t } = useTranslation();
  const words = useDecisionWords();
  const decision = useDecision("id" in item ? item.id : item.view.id, item.view);
  return (
    <Page
      title={decision.data ? words.title(decision.data) : t("company.decisions.detailTitle")}
      onBack={onClose}
      below={TAB_ROOM}
    >
      <DecisionLoaded decision={decision}>
        {(loaded) => <DecisionDetail view={loaded} titled={false} />}
      </DecisionLoaded>
      {"open" in item ? <ItemLater item={item} until={until} /> : null}
      {children}
    </Page>
  );
}

function PhoneWait({
  item,
  until,
  gone,
  onAnswered,
  onClose,
  children,
}: PhoneOpenedProps<PhoneWaits> & { gone: boolean; onAnswered: OnAnswered }) {
  const { t } = useTranslation();
  const messaging = useMessagingWords();
  const bot = useBotOf(item.type === "request" ? item.request.botId : "");
  const title =
    item.type === "ask"
      ? askHeading(item.entry.card.ask, item.entry.card.bot.name, t)
      : item.type === "card"
        ? item.card.title
        : t("shell.forYou.request.title", {
            person: messaging.person(item.request),
            name: bot.name,
          });
  return (
    <Page title={title} onBack={onClose} below={TAB_ROOM}>
      {gone ? (
        <Notice icon={Info}>{t("shell.forYou.gone")}</Notice>
      ) : (
        <OpenItem item={item} until={until} titled={false} onAnswered={onAnswered} />
      )}
      {children}
    </Page>
  );
}

/** Nothing waits: three of the Bots, happy, and what will show here. */
function NothingWaits() {
  const { t } = useTranslation();
  const { roster } = useShell();
  const faces = roster.rows.slice(0, 3);
  return (
    <View testID="for-you-empty">
      <EmptyState
        title={t("shell.forYou.emptyTitle")}
        body={t("shell.forYou.emptyBody")}
        art={
          <View className="flex-row items-end">
            {faces.map((row, index) => (
              <BotFace
                key={row.id}
                botId={row.id}
                hue={hueForBot(row.bot)}
                size={index === (faces.length === 3 ? 1 : 0) ? 64 : 52}
                state="done"
              />
            ))}
          </View>
        }
      />
    </View>
  );
}

/**
 * The company's budget past its warning share, and the day it runs out at this month's rate so
 * far; nothing while it is under that share, has no budget, or is already stopped at the limit.
 */
function BudgetWarning() {
  const { t } = useTranslation();
  const warning = useBudgetWarning(useMoney());
  if (!warning) return null;
  return (
    <Notice
      tone="warning"
      icon={CircleAlert}
      action={
        <Button size="sm" onPress={() => go("/company/budget")}>
          {warning.canEdit ? t("shell.forYou.budget.change") : t("shell.forYou.budget.see")}
        </Button>
      }
    >
      {`${t("shell.forYou.budget.title")}\n${warning.line}`}
    </Notice>
  );
}
