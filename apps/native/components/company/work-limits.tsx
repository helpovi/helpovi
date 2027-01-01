import type { BudgetScope, BudgetState } from "@helpovi/api/schemas/budget";
import type { WorkLimits } from "@helpovi/api/schemas/work-limits";
import { useStartsLimit, useUseLimit, useWorkLimits } from "@helpovi/core/queries";
import { joinList, useTranslation } from "@helpovi/i18n";
import { Landing } from "@helpovi/ui-native/components/arrival";
import { Button, IconButton } from "@helpovi/ui-native/components/button";
import { Segmented } from "@helpovi/ui-native/components/segmented";
import { ListSkeleton, LoadError, Notice } from "@helpovi/ui-native/components/states";
import { Switch } from "@helpovi/ui-native/components/switch";
import { Text } from "@helpovi/ui-native/components/text";
import { Hourglass, Minus, Plus, TriangleAlert } from "lucide-react-native";
import type { ReactNode } from "react";
import { View } from "react-native";

import { useBotNames } from "@/components/company/rule-change";
import { Stepper } from "@/components/company/stepper";

/** A share of a limit used, the ink until it is full and then danger. */
function UseMeter({ share, line }: { share: number; line: string }) {
  const width = Math.min(100, Math.max(share > 0 ? 2 : 0, Math.round(share * 100)));
  return (
    <View className="gap-1.5">
      <View className="h-1.5 overflow-hidden rounded-full bg-line">
        <View
          className={`h-full rounded-full ${share >= 1 ? "bg-danger" : "bg-ink"}`}
          style={{ width: `${width}%` }}
        />
      </View>
      <Text size="footnote" tone="ink-2" className="tabular-nums">
        {line}
      </Text>
    </View>
  );
}

/** The limits once they are read, or what stands in their place. */
function Limits({ children }: { children: (limits: WorkLimits) => ReactNode }) {
  const { t } = useTranslation();
  const limits = useWorkLimits();
  if (limits.data) return children(limits.data);
  if (limits.isError)
    return (
      <LoadError
        message={t("company.budget.limits.loadError")}
        onRetry={() => void limits.refetch()}
      />
    );
  return <ListSkeleton rows={2} />;
}

/** The limit on what a Bot, a team or the workspace uses, in the budget's editor. */
export function UseLimitEditor(props: {
  state: BudgetState;
  scope: BudgetScope;
  onDone?: (() => void) | undefined;
}) {
  return <Limits>{(limits) => <UseLimitForm limits={limits} {...props} />}</Limits>;
}

function UseLimitForm({
  limits,
  state,
  scope,
  onDone,
}: {
  limits: WorkLimits;
  state: BudgetState;
  scope: BudgetScope;
  onDone?: (() => void) | undefined;
}) {
  const { t, i18n } = useTranslation();
  const botName = useBotNames();
  const form = useUseLimit({ limits, state, scope }, onDone);
  return (
    <View testID="use-limit" className="gap-4">
      <Text size="footnote" tone="ink-2">
        {t("company.budget.limits.explain")}
      </Text>
      {form.reached ? (
        <Notice tone="warning" icon={Hourglass}>
          {form.reached}
        </Notice>
      ) : null}
      {limits.unread.length > 0 ? (
        <Notice tone="warning" icon={TriangleAlert}>
          {t("company.budget.limits.unread", {
            bots: joinList(limits.unread.map(botName), i18n.language),
          })}
        </Notice>
      ) : null}
      <View className="gap-1.5">
        <Text size="footnote" tone="ink-2">
          {t("company.budget.limits.period")}
        </Text>
        <Segmented
          legend={t("company.budget.limits.period")}
          value={form.period}
          onChange={form.setPeriod}
          options={(["day", "week"] as const).map((value) => ({
            value,
            label: t(`company.budget.limits.${value}`),
          }))}
        />
      </View>
      <View className="gap-1.5">
        <Text size="footnote" tone="ink-2">
          {t("company.budget.limits.amount")}
        </Text>
        <View className="flex-row items-center gap-2">
          <IconButton
            testID="limit-less"
            icon={Minus}
            variant="soft"
            label={t("company.budget.limits.less")}
            disabled={!form.canLower}
            onPress={() => form.move(-1)}
          />
          <View accessible accessibilityLiveRegion="polite" className="flex-1">
            <Text size="subhead" className="text-center font-heading">
              {form.line}
            </Text>
            <Text size="footnote" tone="ink-2" className="text-center tabular-nums">
              {form.tokens}
            </Text>
          </View>
          <IconButton
            testID="limit-more"
            icon={Plus}
            variant="soft"
            label={t("company.budget.limits.more")}
            onPress={() => form.move(1)}
          />
        </View>
      </View>
      {form.share !== null && form.used ? <UseMeter share={form.share} line={form.used} /> : null}
      <View className="gap-1">
        <Button
          testID="save-limit"
          size="lg"
          variant="primary"
          busy={form.saving}
          disabled={!form.ready}
          onPress={form.save}
        >
          {t(form.saving ? "company.budget.limits.saving" : "company.budget.limits.save")}
        </Button>
        {form.rule ? (
          <Button
            testID="remove-limit"
            size="lg"
            variant="quiet"
            disabled={form.saving}
            onPress={form.remove}
          >
            {t("company.budget.limits.remove")}
          </Button>
        ) : null}
      </View>
    </View>
  );
}

/** How often work may start in 24 hours without a person, on the budget page. */
export function StartsLimit() {
  const { t } = useTranslation();
  return (
    <Landing mark="starts-limit" card>
      <View testID="starts-limit" className="gap-3 rounded-3xl bg-elevated px-4 py-3.5 shadow-card">
        <Limits>{(limits) => <StartsForm limits={limits} />}</Limits>
        <Text size="footnote" tone="ink-2">
          {t("company.budget.limits.startsExplain")}
        </Text>
      </View>
    </Landing>
  );
}

function StartsForm({ limits }: { limits: WorkLimits }) {
  const { t } = useTranslation();
  const form = useStartsLimit(limits);
  return (
    <>
      <View className="min-h-11 flex-row items-center gap-3">
        <Text size="title" accessibilityRole="header" className="flex-1">
          {t("company.budget.limits.starts")}
        </Text>
        <Switch
          testID="starts-on"
          checked={form.on}
          onCheckedChange={form.turn}
          busy={form.saving}
          label={t("company.budget.limits.startsOn")}
        />
      </View>
      {form.reached ? (
        <Notice tone="warning" icon={Hourglass}>
          {form.reached}
        </Notice>
      ) : null}
      {form.share === null ? (
        <Text size="footnote" tone="ink-2" className="tabular-nums">
          {form.used}
        </Text>
      ) : (
        <UseMeter share={form.share} line={form.used} />
      )}
      {form.on ? (
        <>
          <Stepper
            testID="starts"
            label={t("company.budget.limits.startsAmount")}
            value={form.text}
            onChange={form.setText}
            error={form.error}
            less={{
              label: t("company.budget.limits.less"),
              disabled: !form.canLower,
              onPress: () => form.move(-1),
            }}
            more={{
              label: t("company.budget.limits.more"),
              disabled: false,
              onPress: () => form.move(1),
            }}
          />
          <Button
            testID="save-starts"
            variant="primary"
            disabled={!form.ready}
            busy={form.saving}
            onPress={form.save}
          >
            {t("company.budget.limits.save")}
          </Button>
        </>
      ) : null}
    </>
  );
}
