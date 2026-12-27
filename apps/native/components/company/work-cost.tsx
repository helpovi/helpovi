import type { CardView } from "@novogent/api/schemas/board";
import type { UsageWindow } from "@novogent/api/schemas/budget";
import type { ListedRun, Routine } from "@novogent/api/schemas/routines";
import type { WorkLine } from "@novogent/api/schemas/work-cost";
import {
  costSomething,
  errorCodeOf,
  useAskWhy,
  useBotCosts,
  useCardCost,
  useCostWords,
  useRoutineCost,
  useRoutineWords,
  useWorkCost,
  useWorkUsage,
  useWorkUsageWords,
  type WorkRow,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { ListGroup, Row } from "@novogent/ui-native/components/list";
import { ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { RawText, Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { useBotRights } from "@/components/bot-page/rights";
import { useBotNames } from "@/components/company/rule-change";
import { useShell } from "@/components/shell/shell-context";
import { go, type Path } from "@/lib/go";

/**
 * Opens the Bot's chat with the question why this cost so much in the message box, unsent; nothing
 * for a person who has no chat of their own with the Bot.
 */
function AskWhy({
  kind,
  name,
  cost,
  botId,
}: {
  kind: "routine" | "card" | "group";
  name: string;
  cost: WorkLine;
  botId: string;
}) {
  const { t } = useTranslation();
  const question = useAskWhy();
  const botName = useBotNames();
  const { may } = useBotRights(botId);
  if (!costSomething(cost) || !may("message")) return null;
  return (
    <Button
      testID="ask-why"
      size="sm"
      accessibilityHint={t("company.usage.work.askNamed", { bot: botName(botId) })}
      onPress={() => go(`/bots/${botId}?text=${encodeURIComponent(question(kind, name, cost))}`)}
    >
      {t("company.usage.work.ask")}
    </Button>
  );
}

/** What a routine cost over 30 days, read again often while a run goes. */
export function useCostOfRoutine(botId: string, id: string, live: boolean) {
  const read = useWorkCost({ kind: "routine", botId, id }, { live });
  return { read, words: useRoutineCost(read.data) };
}

/** A routine's cost over 30 days, its runs and what one takes, as a tile of its page. */
export function RoutineCost({ routine, live }: { routine: Routine; live: boolean }) {
  const { t } = useTranslation();
  const { name } = useRoutineWords();
  const { read, words } = useCostOfRoutine(routine.botId, routine.id, live);
  return (
    <View
      testID="routine-cost"
      accessibilityState={{ busy: read.isPending }}
      className="flex-row flex-wrap items-center gap-3 rounded-xl bg-fill-1 px-4 py-3.5"
    >
      <View accessible className="min-w-40 flex-1 gap-1">
        <Text size="footnote" tone="ink-3">
          {t("company.usage.work.routineCost")}
        </Text>
        <Text size="title" className="tabular-nums">
          {read.isError ? t("company.usage.work.loadError") : (words?.total ?? "\u00a0")}
        </Text>
        {words?.note ? (
          <Text size="footnote" tone="ink-2" className="tabular-nums">
            {words.note}
          </Text>
        ) : null}
      </View>
      {read.data ? (
        <AskWhy kind="routine" name={name(routine)} cost={read.data.total} botId={routine.botId} />
      ) : null}
    </View>
  );
}

/**
 * What one run cost, to stand inside the `Text` of the line under its name, whose look it takes;
 * nothing when no model was called.
 */
export function RunCost({ run }: { run: ListedRun }) {
  const { words } = useCostOfRoutine(run.botId, run.routineId, run.outcome === "running");
  const cost = words?.ofRuns([run.id]);
  return cost ? <RawText testID="run-cost">{` · ${cost}`}</RawText> : null;
}

/** A card's cost, its time at work and its time waiting in one line; nothing before work began. */
export function CardCost({ card }: { card: CardView }) {
  const { t } = useTranslation();
  const cost = useWorkCost({ kind: "card", id: card.id }, { live: card.status === "running" });
  const line = useCardCost(cost.data);
  if (!cost.data || !line) return null;
  return (
    <View testID="card-cost" className="flex-row flex-wrap items-center gap-3">
      <Text
        size="footnote"
        tone="ink-2"
        accessibilityLabel={`${t("company.usage.work.cardCost")}: ${line}`}
        className="min-w-40 flex-1 tabular-nums"
      >
        {line}
      </Text>
      {card.botId ? (
        <AskWhy kind="card" name={card.title} cost={cost.data.total} botId={card.botId} />
      ) : null}
    </View>
  );
}

/** What a project's cards cost together, inside the `Text` that counts its cards. */
export function ProjectCost({ id }: { id: string }) {
  const words = useCostWords();
  const cost = useWorkCost({ kind: "project", id });
  if (!cost.data || !costSomething(cost.data.total)) return null;
  return <RawText testID="project-cost">{` · ${words.cost(cost.data.total)}`}</RawText>;
}

/** What a group cost, one bar per Bot; nothing before a Bot answered in it. */
export function GroupCost({ id, name }: { id: string; name: string }) {
  const { t } = useTranslation();
  const { rows } = useShell().roster;
  const cost = useWorkCost({ kind: "group", id });
  if (!cost.data || !costSomething(cost.data.total)) return null;
  const { total, byBot } = cost.data;
  const asked = byBot.find(({ botId }) =>
    rows.some((row) => row.id === botId && row.can.message),
  )?.botId;
  return (
    <View testID="group-cost" className="gap-3">
      <BotBars cost={cost.data} title={t("company.usage.work.groupCost")} />
      {asked ? (
        <View className="items-start">
          <AskWhy kind="group" name={name} cost={total} botId={asked} />
        </View>
      ) : null}
    </View>
  );
}

function BotBars({ cost, title }: { cost: Parameters<typeof useBotCosts>[0]; title: string }) {
  const words = useCostWords();
  const bots = useBotCosts(cost, useBotNames());
  return (
    <ListGroup title={title} aside={words.cost(cost.total)}>
      {bots.map((bot) => (
        <View
          key={bot.botId ?? "others"}
          testID={`bot-cost-${bot.botId ?? "others"}`}
          accessible
          className="min-h-13 flex-row items-center gap-3 px-4 py-2"
        >
          {bot.botId ? <BotFace botId={bot.botId} size={28} /> : null}
          <View className="flex-1 gap-1.5">
            <View className="flex-row flex-wrap items-baseline justify-between gap-x-3">
              <Text size="subhead" className="shrink">
                {bot.name}
              </Text>
              <Text size="footnote" tone="ink-2" className="tabular-nums">
                {bot.cost}
              </Text>
            </View>
            <View className="h-1.5 overflow-hidden rounded-full bg-fill-2">
              <View
                className="h-full rounded-full bg-ink"
                style={{ width: `${Math.max(2, bot.share * 100)}%` }}
              />
            </View>
            <Text size="caption" tone="ink-2" className="tabular-nums">
              {bot.tokens}
            </Text>
          </View>
        </View>
      ))}
    </ListGroup>
  );
}

/** Where a piece of work opens. */
export function placeOf({ kind, botId, id }: NonNullable<WorkRow["opens"]>): Path {
  if (kind === "card" && id) return `/board/${id}`;
  if (kind === "group" && id) return `/groups/${id}`;
  if (kind === "routine" && id) return `/bots/${botId}/routines/${id}`;
  return kind === "topic" && id ? `/bots/${botId}?topic=${id}` : `/bots/${botId}`;
}

/**
 * A period's usage by kind of work and its ten costliest pieces, each opening what it was; nothing
 * for a person who may not see the company's costs.
 */
export function UsageByWork({ days }: { days: UsageWindow }) {
  const { t } = useTranslation();
  const usage = useWorkUsage(days);
  if (usage.isPending) return <ListSkeleton rows={4} />;
  if (errorCodeOf(usage.error) === "FORBIDDEN") return null;
  if (usage.isError)
    return (
      <LoadError message={t("company.usage.work.loadError")} onRetry={() => void usage.refetch()} />
    );
  return <ByWork usage={usage.data} />;
}

function ByWork({ usage }: { usage: Parameters<typeof useWorkUsageWords>[0] }) {
  const { t } = useTranslation();
  const words = useWorkUsageWords(usage, useBotNames());
  return (
    <>
      <ListGroup
        title={t("company.usage.work.byKind")}
        footer={[t("company.usage.work.byKindFooter"), words.deleted].filter(Boolean).join(" ")}
      >
        {words.kinds.map(({ key, title, subtitle, detail }) => (
          <Row
            key={key}
            testID={`usage-kind-${key}`}
            title={title}
            subtitle={subtitle}
            detail={detail}
          />
        ))}
      </ListGroup>
      {words.top.length > 0 ? (
        <ListGroup title={t("company.usage.work.top")}>
          {words.top.map(({ key, title, subtitle, detail, opens }) => (
            <Row
              key={key}
              testID={`usage-work-${key}`}
              title={title}
              subtitle={subtitle}
              detail={detail}
              opens={Boolean(opens)}
              onPress={opens ? () => go(placeOf(opens)) : undefined}
            />
          ))}
        </ListGroup>
      ) : null}
    </>
  );
}
