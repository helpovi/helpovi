import type { Bot } from "@novogent/api/schemas/bots";
import type { PlanPart, WorkPlan } from "@novogent/api/schemas/work-plans";
import { canResumePlan, canStopPlan, planDone } from "@novogent/core";
import { useChangePlan, usePlanOfStep, usePlanOrder } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { hueForBot } from "@novogent/tokens";
import { Button } from "@novogent/ui-native/components/button";
import { Icon } from "@novogent/ui-native/components/icon";
import { Tile } from "@novogent/ui-native/components/list";
import { Text } from "@novogent/ui-native/components/text";
import { ChevronDown, ChevronUp, ListTree } from "lucide-react-native";
import { type ReactNode, useState } from "react";
import { Pressable, View } from "react-native";

import { useBoardBots } from "@/components/board/live";
import { BotFace } from "@/components/bot-face";
import { go } from "@/lib/go";

const TONE: Partial<Record<PlanPart["state"], string>> = {
  done: "border-success bg-success",
  running: "border-success bg-success",
  blocked: "border-warning bg-warning",
  failed: "border-danger bg-danger",
};

function PartRow({
  part,
  bot,
  current,
}: {
  part: PlanPart;
  bot: Bot | undefined;
  current: boolean;
}) {
  const { t } = useTranslation();
  const title = part.step ? `${part.step} · ${part.title}` : part.title;
  const line = [
    bot?.name ?? t(part.botId ? "work.plan.someone" : "work.plan.nobody"),
    t(`work.plan.states.${part.state}`),
    ...(part.after.length > 0 && part.state === "later"
      ? [t("work.plan.after", { numbers: part.after.join(", ") })]
      : []),
  ].join(" · ");
  return (
    <Pressable
      testID={`part-${part.number}`}
      accessibilityRole="button"
      accessibilityLabel={[part.number, title, line, part.result].filter(Boolean).join(", ")}
      accessibilityState={{ selected: current }}
      disabled={current}
      onPress={() => go(`/board/${part.cardId}`)}
      className={`min-h-12 flex-row items-start gap-2.5 rounded-xl px-2 py-2 active:bg-fill-2 ${
        current ? "bg-fill-2" : ""
      }`}
    >
      <Text size="footnote" tone="ink-2" className="min-w-4 text-end tabular-nums">
        {part.number}
      </Text>
      {bot ? (
        <BotFace
          botId={bot.id}
          hue={hueForBot(bot)}
          size={24}
          state={part.state === "running" ? "working" : "idle"}
        />
      ) : (
        <View className="size-6 rounded-full bg-fill-2" />
      )}
      <View className="flex-1 gap-0.5">
        <Text size="subhead">{title}</Text>
        <Text size="footnote" tone="ink-2">
          {line}
        </Text>
        {part.result ? (
          <Text size="footnote" tone="ink-2" numberOfLines={2}>
            {part.result}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

/** The steps of a kind of work as a line of dots with their names, which wraps. */
function Path({ parts }: { parts: readonly PlanPart[] }) {
  const { t } = useTranslation();
  return (
    <View className="flex-row flex-wrap gap-x-3 gap-y-1.5 px-3 pb-2">
      {parts.map((part) => {
        const name = part.step ?? part.title;
        return (
          <View
            key={part.cardId}
            accessible
            accessibilityLabel={`${name}, ${t(`work.plan.states.${part.state}`)}`}
            className="max-w-full flex-row items-center gap-1.5"
          >
            <View
              className={`size-3 rounded-full border-[1.5px] ${TONE[part.state] ?? "border-ink-3"}`}
            />
            <Text
              size="footnote"
              tone={part.state === "running" ? "ink" : "ink-2"}
              strong={part.state === "running"}
              className="shrink"
            >
              {name}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

/**
 * Work handed over in parts, as one line: who does it in what order and how much is done. It opens
 * to the numbered parts, and Stop and Resume act on the whole. `cardId` marks the card it stands on.
 */
export function PlanLine({ plan, cardId }: { plan: WorkPlan; cardId?: string }) {
  const { t } = useTranslation();
  const { bots } = useBoardBots();
  const order = usePlanOrder();
  const change = useChangePlan();
  const [open, setOpen] = useState(false);
  const { parts } = plan;
  const botOf = (id: string | null) => bots.find((bot) => bot.id === id);
  const nameOf = (id: string | null) =>
    botOf(id)?.name ?? t(id ? "work.plan.someone" : "work.plan.nobody");
  const line = `${order(parts, nameOf)}, ${t("work.plan.done", {
    done: planDone(parts),
    total: parts.length,
  })}`;
  const act = (to: "stop" | "resume") => (
    <Button
      testID={`${to}-plan`}
      size="sm"
      variant={to === "resume" ? "primary" : "secondary"}
      accessibilityLabel={t(`work.plan.${to}Label`, { title: plan.title })}
      disabled={change.isPending}
      onPress={() => change.mutate({ plan, to })}
    >
      {t(`work.plan.${to}`)}
    </Button>
  );
  return (
    <View testID={`plan-line-${plan.id}`} className="rounded-2xl bg-elevated">
      <Pressable
        testID="open-plan"
        accessibilityRole="button"
        accessibilityLabel={`${t("work.plan.label")}, ${plan.title}, ${line}`}
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen((was) => !was)}
        className="min-h-13 flex-row items-center gap-3 rounded-2xl px-3 py-2.5 active:bg-fill-1"
      >
        <Tile icon={ListTree} />
        <View className="flex-1">
          <Text size="subhead" strong>
            {plan.title}
          </Text>
          <Text size="footnote" tone="ink-2" className="tabular-nums">
            {line}
          </Text>
        </View>
        <Icon icon={open ? ChevronUp : ChevronDown} size={16} tone="ink-2" />
      </Pressable>
      {plan.kind ? <Path parts={parts} /> : null}
      {open ? (
        <View className="px-1 pb-2">
          {parts.map((part) => (
            <PartRow
              key={part.cardId}
              part={part}
              bot={botOf(part.botId)}
              current={part.cardId === cardId}
            />
          ))}
          {plan.hidden > 0 ? (
            <Text size="footnote" tone="ink-2" className="px-2 py-1">
              {t("work.plan.hidden", { count: plan.hidden })}
            </Text>
          ) : null}
          {canStopPlan(parts) || canResumePlan(parts) ? (
            <View className="flex-row flex-wrap justify-end gap-2 px-2 pt-2">
              {canStopPlan(parts) ? act("stop") : null}
              {canResumePlan(parts) ? act("resume") : null}
            </View>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

/** The plan a Bot's step in a chat handed over; `fallback` until it is read, or when none is there. */
export function StepPlan({
  botId,
  title,
  at,
  fallback,
}: {
  botId: string;
  title: string | null;
  at?: number;
  fallback: ReactNode;
}) {
  const { data } = usePlanOfStep(botId, title, at);
  return data ? <PlanLine plan={data} /> : fallback;
}
