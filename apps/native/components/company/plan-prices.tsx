import { type PricedPlan, usePlanPriceForm, usePlanPrices } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { Field } from "@helpovi/ui-native/components/field";
import { Select } from "@helpovi/ui-native/components/select";
import { Text } from "@helpovi/ui-native/components/text";
import { useState } from "react";
import { View } from "react-native";

import { go } from "@/lib/go";

/** What the plans cost each month, beside the estimated spend; no budget counts it. */
export function PlanPrices() {
  const { t } = useTranslation();
  const { plans, canEdit } = usePlanPrices();
  const [editing, setEditing] = useState<string | null>(null);
  if (plans.length === 0) return null;
  return (
    <View testID="plan-prices" className="gap-1 rounded-3xl bg-elevated px-4 py-3.5 shadow-card">
      <Text size="title" accessibilityRole="header">
        {t("company.budget.plans.title")}
      </Text>
      {plans.map((plan) => {
        const words = t(plan.price ? "company.budget.plans.change" : "company.budget.plans.set");
        return (
          <View key={plan.service} testID={`plan-${plan.service}`}>
            {editing === plan.service ? (
              <PriceForm plan={plan} onDone={() => setEditing(null)} />
            ) : (
              <View className="min-h-11 flex-row flex-wrap items-center gap-x-3 gap-y-1 py-1">
                <Text size="subhead" className="min-w-28 flex-1">
                  {plan.name}
                </Text>
                {plan.words ? (
                  <Text size="footnote" tone="ink-2" className="tabular-nums">
                    {t("company.budget.plans.monthly", { price: plan.words })}
                  </Text>
                ) : null}
                {canEdit ? (
                  <Button
                    testID="edit-plan"
                    size="sm"
                    accessibilityLabel={`${words} ${plan.name}`}
                    onPress={() => setEditing(plan.service)}
                  >
                    {words}
                  </Button>
                ) : null}
              </View>
            )}
          </View>
        );
      })}
      <Text size="footnote" tone="ink-2" className="mt-1">
        {t("company.budget.plans.footer")}
      </Text>
      {canEdit ? (
        <View className="items-start pt-1">
          <Button testID="plans-only" size="sm" onPress={() => go("/company/policy?at=plans-only")}>
            {t("company.budget.plans.only")}
          </Button>
        </View>
      ) : null}
    </View>
  );
}

function PriceForm({ plan, onDone }: { plan: PricedPlan; onDone: () => void }) {
  const { t } = useTranslation();
  const form = usePlanPriceForm(plan, onDone);
  return (
    <View className="gap-3 py-2">
      <Field
        testID="plan-amount"
        label={t("company.budget.plans.amount", { name: plan.name })}
        error={form.error ?? undefined}
        keyboardType="decimal-pad"
        autoComplete="off"
        value={form.text}
        onChangeText={form.setText}
      />
      <Select
        testID="plan-currency"
        label={t("company.budget.plans.currency")}
        value={form.currency}
        options={form.currencies}
        onChange={form.setCurrency}
      />
      <View className="flex-row flex-wrap gap-2">
        <Button
          testID="save-plan"
          variant="primary"
          disabled={form.error !== null}
          busy={form.saving}
          onPress={form.save}
        >
          {t("company.budget.plans.save")}
        </Button>
        <Button variant="quiet" disabled={form.saving} onPress={onDone}>
          {t("company.budget.plans.cancel")}
        </Button>
      </View>
    </View>
  );
}
