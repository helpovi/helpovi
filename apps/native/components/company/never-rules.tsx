import { neverToSchema, neverWhatSchema, type NeverRule } from "@novogent/api/schemas/never-rules";
import {
  type NeverDraft,
  useNeverExample,
  useNeverForm,
  useNeverRules,
  useNeverWords,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Icon } from "@novogent/ui-native/components/icon";
import { Segmented } from "@novogent/ui-native/components/segmented";
import { type Option, Select } from "@novogent/ui-native/components/select";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { Ban, Check, Plus, TriangleAlert, X } from "lucide-react-native";
import { type ReactNode, useMemo, useState } from "react";
import { View } from "react-native";

import { useBotOptions } from "@/components/bot-options";
import { useBotNames } from "@/components/company/rule-change";
import { useShell } from "@/components/shell/shell-context";

/**
 * What Bots never do, on the operating policy page: each rule as a sentence, and what no rule can
 * stop. Owners add one with its sheet, take one away with its undo and try an example; everybody
 * else reads the rules of their Bots.
 */
export function NeverRules({ canEdit }: { canEdit: boolean }) {
  const { t } = useTranslation();
  const words = useNeverWords(useBotNames());
  const never = useNeverRules();
  const [open, setOpen] = useState<"add" | "try" | null>(null);
  const { rows } = useShell().roster;
  const options = useBotOptions(useMemo(() => rows.map(({ bot }) => bot), [rows]));
  const { rules } = never;
  const close = () => setOpen(null);
  return (
    <View testID="never" className="gap-2.5 rounded-3xl bg-elevated p-4 shadow-card">
      <View className="gap-0.5">
        <Text size="title" accessibilityRole="header">
          {t("company.policy.never.title")}
        </Text>
        <Text size="footnote" tone="ink-2">
          {t("company.policy.never.about")}
        </Text>
      </View>
      {never.list.isError ? (
        <View className="flex-row flex-wrap items-center gap-3">
          <Text size="footnote" tone="danger" accessibilityRole="alert" className="shrink">
            {t("company.policy.never.unread")}
          </Text>
          <Button size="sm" testID="retry-never" onPress={() => void never.list.refetch()}>
            {t("common.retry")}
          </Button>
        </View>
      ) : null}
      {rules.length > 0 ? (
        <View>
          {rules.map((rule, index) => (
            <View key={rule.id}>
              {index > 0 ? <View className="h-px bg-line" /> : null}
              <View testID={`never-${rule.id}`} className="flex-row items-center gap-3 py-2.5">
                <View className="size-9 items-center justify-center rounded-full bg-fill-1">
                  <Icon icon={Ban} />
                </View>
                <View accessible className="flex-1">
                  <Text size="subhead">{words.sentence(rule)}</Text>
                  <Text size="footnote" tone="ink-2">
                    {words.scope(rule)}
                  </Text>
                </View>
                {canEdit ? (
                  <IconButton
                    testID="remove-never"
                    icon={X}
                    label={t("company.policy.never.remove", { rule: words.sentence(rule) })}
                    disabled={never.removing === rule.id}
                    onPress={() => never.remove(rule)}
                  />
                ) : null}
              </View>
            </View>
          ))}
        </View>
      ) : null}
      {canEdit ? (
        <View className="flex-row flex-wrap gap-2">
          <Button
            testID="add-never"
            icon={Plus}
            disabled={options.length === 0}
            onPress={() => setOpen("add")}
          >
            {t("company.policy.never.add")}
          </Button>
          {rules.length > 0 ? (
            <Button
              testID="try-never"
              variant="quiet"
              disabled={options.length === 0}
              onPress={() => setOpen("try")}
            >
              {t("company.policy.never.try")}
            </Button>
          ) : null}
        </View>
      ) : null}
      <Text size="footnote" tone="ink-3">
        {t("company.policy.never.limits")}
      </Text>
      <Sheet open={open === "add"} onClose={close} title={t("company.policy.never.addTitle")}>
        <AddRule bots={options} onSaved={close} />
      </Sheet>
      <Sheet open={open === "try"} onClose={close} title={t("company.policy.never.try")}>
        <TryExample bots={options} rules={rules} />
      </Sheet>
    </View>
  );
}

/** One question of a rule, with its label over the controls that answer it. */
function Part({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View className="gap-2.5">
      <Text size="subhead" strong>
        {label}
      </Text>
      {children}
    </View>
  );
}

function AddRule({ bots, onSaved }: { bots: Option<string>[]; onSaved: () => void }) {
  const { t } = useTranslation();
  const words = useNeverWords(useBotNames());
  const form = useNeverForm(
    useMemo(() => bots.map(({ value }) => value), [bots]),
    onSaved,
  );
  const { draft } = form;
  return (
    <View testID="never-form" className="gap-5 px-5">
      <BotsPart draft={draft} bots={bots} />
      <ActionPart draft={draft} />
      {draft.what === "remove" ? null : (
        <Part label={t("company.policy.never.to.label")}>
          <Segmented
            legend={t("company.policy.never.to.label")}
            value={form.to}
            options={neverToSchema.options.map((value) => ({
              value,
              label: t(`company.policy.never.to.${value}`),
            }))}
            onChange={form.setTo}
          />
          {form.to === "anyone" ? null : (
            <Field
              testID="never-addresses"
              label={t(`company.policy.never.addresses.${form.to}`)}
              hint={t("company.policy.never.addresses.hint")}
              error={form.error ?? undefined}
              multiline
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect={false}
              value={form.text}
              onChangeText={form.setText}
            />
          )}
        </Part>
      )}
      {form.readable ? (
        <View testID="never-sentence" accessible className="rounded-xl bg-fill-1 px-4 py-3">
          <Text size="subhead">{words.sentence(form.rule)}</Text>
          <Text size="footnote" tone="ink-2">
            {words.scope(form.rule)}
          </Text>
        </View>
      ) : null}
      {form.incomplete ? (
        <Text
          testID="problem"
          size="footnote"
          tone="danger"
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
        >
          {t("company.policy.never.incomplete")}
        </Text>
      ) : null}
      <Button
        testID="save-never"
        variant="primary"
        size="lg"
        busy={form.saving}
        onPress={form.save}
      >
        {t("company.policy.never.save")}
      </Button>
    </View>
  );
}

/** Every Bot, or some of them, each taken off by its own button. */
function BotsPart({ draft, bots }: { draft: NeverDraft; bots: Option<string>[] }) {
  const { t } = useTranslation();
  const chosen = draft.bots;
  const left = bots.filter(({ value }) => !chosen?.includes(value));
  return (
    <Part label={t("company.policy.never.who.label")}>
      <Segmented
        legend={t("company.policy.never.who.label")}
        value={chosen === null ? "all" : "some"}
        options={(["all", "some"] as const).map((value) => ({
          value,
          label: t(`company.policy.never.who.${value}`),
        }))}
        onChange={(value) => draft.setBots(value === "all" ? null : [])}
      />
      {chosen && chosen.length > 0 ? (
        <View className="flex-row flex-wrap gap-2">
          {chosen.map((id) => {
            const bot = bots.find(({ value }) => value === id);
            const name = bot?.label ?? id;
            return (
              <View
                key={id}
                className="min-h-11 max-w-full flex-row items-center gap-2 rounded-3xl bg-fill-1 ps-2"
              >
                {bot?.art}
                <Text size="subhead" className="shrink">
                  {name}
                </Text>
                <IconButton
                  icon={X}
                  label={t("company.policy.never.who.off", { bot: name })}
                  onPress={() => draft.setBots(chosen.filter((each) => each !== id))}
                />
              </View>
            );
          })}
        </View>
      ) : null}
      {chosen && left.length > 0 ? (
        <Select
          testID="never-bot"
          label={t("company.policy.never.who.pick")}
          placeholder={t("company.policy.never.who.pick")}
          value={null}
          options={left}
          onChange={(id) => draft.setBots([...chosen, id])}
        />
      ) : null}
    </Part>
  );
}

/** What is forbidden and in which connection, as a rule and an example of one both say it. */
function ActionPart({ draft, onChange }: { draft: NeverDraft; onChange?: () => void }) {
  const { t } = useTranslation();
  const one = draft.what === "tool";
  return (
    <Part label={t("company.policy.never.what.label")}>
      <Segmented
        legend={t("company.policy.never.what.label")}
        value={draft.what}
        options={neverWhatSchema.options.map((value) => ({
          value,
          label: t(`company.policy.never.what.${value}`),
        }))}
        onChange={(value) => {
          draft.setWhat(value);
          onChange?.();
        }}
      />
      <Select
        testID="never-connection"
        label={t("company.policy.never.where")}
        placeholder={t("company.policy.never.where")}
        value={one && draft.connection === "" ? null : draft.connection}
        disabled={one && draft.connections.length === 0}
        options={[
          ...(one ? [] : [{ value: "", label: t("company.policy.never.anywhere") }]),
          ...draft.connections,
        ]}
        onChange={(value) => {
          draft.setConnection(value);
          onChange?.();
        }}
      />
      {one && draft.connection ? (
        <Select
          testID="never-tool"
          label={t("company.policy.never.tool")}
          placeholder={t(
            draft.readingTools ? "company.policy.never.reading" : "company.policy.never.tool",
          )}
          value={draft.tool || null}
          disabled={draft.tools.length === 0}
          options={draft.tools}
          onChange={(value) => {
            draft.setTool(value);
            onChange?.();
          }}
        />
      ) : null}
      {draft.noTools || (one && !draft.reading && draft.connections.length === 0) ? (
        <Text size="footnote" tone="ink-2" accessibilityLiveRegion="polite">
          {t(draft.noTools ? "company.policy.never.noTools" : "company.policy.never.noConnection")}
        </Text>
      ) : null}
    </Part>
  );
}

function TryExample({ bots, rules }: { bots: Option<string>[]; rules: NeverRule[] }) {
  const { t } = useTranslation();
  const words = useNeverWords(useBotNames());
  const example = useNeverExample(
    useMemo(() => bots.map(({ value }) => value), [bots]),
    rules,
  );
  const { answer, draft } = example;
  const run = () => {
    if (example.ready && !example.asking) example.run();
  };
  return (
    <View testID="never-example" className="gap-5 px-5">
      <Text size="subhead" tone="ink-2">
        {t("company.policy.never.tryAbout")}
      </Text>
      <Select
        testID="never-example-bot"
        label={t("company.policy.never.example.bot")}
        value={example.bot}
        options={bots}
        onChange={example.setBot}
      />
      <ActionPart draft={draft} onChange={example.forget} />
      {draft.what === "remove" ? null : (
        <Field
          testID="never-example-to"
          label={t("company.policy.never.example.to")}
          hint={t("company.policy.never.example.toHint")}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect={false}
          value={example.to}
          onChangeText={example.setTo}
          returnKeyType="done"
          onSubmitEditing={run}
        />
      )}
      <Button
        testID="run-never-example"
        variant="primary"
        size="lg"
        disabled={!example.ready}
        busy={example.asking}
        onPress={run}
      >
        {t("company.policy.never.example.run")}
      </Button>
      <View accessibilityLiveRegion="polite">
        {example.failed ? (
          <Notice tone="danger" icon={TriangleAlert}>
            {t("company.policy.never.example.failed")}
          </Notice>
        ) : answer === undefined ? null : answer === null ? (
          <View testID="never-goes">
            <Notice icon={Check}>{t("company.policy.never.example.goes")}</Notice>
          </View>
        ) : (
          <View testID="never-refused">
            <Notice tone="warning" icon={Ban}>
              {answer.rule
                ? t("company.policy.never.example.refused", { rule: words.sentence(answer.rule) })
                : t("company.policy.never.example.unread")}
            </Notice>
          </View>
        )}
      </View>
    </View>
  );
}
