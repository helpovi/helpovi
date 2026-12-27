import type { useHookForm } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Field as TextField } from "@novogent/ui-native/components/field";
import { Select } from "@novogent/ui-native/components/select";
import { Text } from "@novogent/ui-native/components/text";
import { Plus, X } from "lucide-react-native";
import { View } from "react-native";

import { Field } from "./controls";

const TESTS = ["has", "is", "not"] as const;

type HookForm = ReturnType<typeof useHookForm>;

/** What a call has to hold to start the routine, one condition a card, and the most runs an hour. */
export function HookRules({ form }: { form: HookForm }) {
  const { t } = useTranslation();
  return (
    <>
      <Field label={t("routines.hook.sheet.rules")}>
        <Text size="footnote" tone="ink-2">
          {t("routines.hook.sheet.rulesHint")}
        </Text>
        <View className="gap-2">
          {form.rules.map((rule, at) => (
            <Condition key={rule.key} rule={rule} number={at + 1} form={form} />
          ))}
          {form.addRule ? (
            <View className="items-start">
              <Button testID="hook-add-rule" icon={Plus} onPress={form.addRule}>
                {t("routines.hook.sheet.addRule")}
              </Button>
            </View>
          ) : null}
        </View>
      </Field>
      <TextField
        testID="hook-per-hour"
        label={t("routines.hook.sheet.perHour")}
        hint={t("routines.hook.sheet.perHourHint")}
        error={
          form.badRuns ? t("routines.hook.sheet.perHourBad", { most: form.runsMax }) : undefined
        }
        keyboardType="number-pad"
        value={form.perHour}
        maxLength={4}
        autoComplete="off"
        onChangeText={form.setPerHour}
      />
    </>
  );
}

function Condition({
  rule,
  number,
  form,
}: {
  rule: HookForm["rules"][number];
  number: number;
  form: HookForm;
}) {
  const { t } = useTranslation();
  return (
    <View testID={`hook-rule-${number}`} className="gap-3 rounded-xl bg-fill-1 p-3">
      <View className="flex-row items-center justify-between gap-2">
        <Text size="subhead" strong accessibilityRole="header" className="flex-1 px-1">
          {t("routines.hook.sheet.rule", { number })}
        </Text>
        <IconButton
          testID={`hook-drop-rule-${number}`}
          icon={X}
          label={t("routines.hook.sheet.dropRule", { number })}
          onPress={() => form.dropRule(rule.key)}
        />
      </View>
      <TextField
        testID={`rule-field-${number}`}
        label={t("routines.hook.sheet.field")}
        placeholder={t("routines.hook.sheet.fieldHint")}
        value={rule.field}
        maxLength={200}
        autoComplete="off"
        autoCapitalize="none"
        autoCorrect={false}
        spellCheck={false}
        onChangeText={(field) => form.changeRule(rule.key, { field })}
      />
      <Select
        testID={`rule-test-${number}`}
        label={t("routines.hook.sheet.test")}
        value={rule.test}
        onChange={(test) => form.changeRule(rule.key, { test })}
        options={TESTS.map((test) => ({
          value: test,
          label: t(`routines.hook.sheet.tests.${test}`),
        }))}
      />
      <TextField
        testID={`rule-words-${number}`}
        label={t("routines.hook.sheet.words")}
        placeholder={t("routines.hook.sheet.wordsHint")}
        error={rule.bad ? t("routines.hook.sheet.ruleBad", { count: form.valuesMax }) : undefined}
        value={rule.words}
        maxLength={2000}
        autoComplete="off"
        onChangeText={(words) => form.changeRule(rule.key, { words })}
      />
    </View>
  );
}
