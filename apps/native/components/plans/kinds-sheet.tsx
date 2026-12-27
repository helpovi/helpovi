import type { Bot } from "@novogent/api/schemas/bots";
import { KIND_STEPS_MAX } from "@novogent/api/schemas/kind-values";
import type { WorkKind } from "@novogent/api/schemas/work-plans";
import { type StepDraft, useApi, useKindChanges, useWorkKinds } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { hueForBot } from "@novogent/tokens";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Select } from "@novogent/ui-native/components/select";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { EmptyState, ListSkeleton, LoadError } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { useQuery } from "@tanstack/react-query";
import { ArrowUp, Plus, X } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { useBotOptions } from "@/components/bot-options";
import { useShell } from "@/components/shell/shell-context";
import { go } from "@/lib/go";

/** What a person has filled in of a kind of work. */
interface KindDraft {
  title: string;
  projectId: string;
  steps: StepDraft[];
}

type Showing =
  | { at: "list" }
  | { at: "edit"; kind: WorkKind | null; form: KindDraft }
  | { at: "start"; kind: WorkKind; title: string; body: string };

const emptyStep = (key: number): StepDraft => ({ key, name: "", botId: "", instruction: "" });

const editing = (kind: WorkKind | null): Showing => ({
  at: "edit",
  kind,
  form: {
    title: kind?.title ?? "",
    projectId: kind?.project ? (kind.projectId ?? "") : "",
    steps: kind
      ? kind.steps.map((step, key) => ({ ...step, key, botId: step.botId ?? "" }))
      : [emptyStep(0), emptyStep(1)],
  },
});

/** A kind's steps as a line of faces with their names, which wraps. */
function Steps({ kind, bots }: { kind: WorkKind; bots: Bot[] }) {
  const { t } = useTranslation();
  return (
    <View className="flex-row flex-wrap gap-x-3 gap-y-1.5">
      {kind.steps.map((step, index) => {
        const bot = bots.find(({ id }) => id === step.botId);
        return (
          <View
            key={index}
            accessible
            accessibilityLabel={`${step.name}, ${bot?.name ?? t("work.plan.someone")}`}
            className="max-w-full flex-row items-center gap-1.5"
          >
            {bot ? (
              <BotFace botId={bot.id} hue={hueForBot(bot)} size={20} still />
            ) : (
              <View className="size-5 rounded-full bg-fill-2" />
            )}
            <Text size="footnote" tone="ink-2" className="shrink">
              {step.name}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

function KindList({
  bots,
  onShow,
  onRemove,
}: {
  bots: Bot[];
  onShow: (next: Showing) => void;
  onRemove: (kind: WorkKind) => void;
}) {
  const { t } = useTranslation();
  const kinds = useWorkKinds();
  if (kinds.isError)
    return <LoadError message={t("work.kinds.loadError")} onRetry={() => void kinds.refetch()} />;
  if (!kinds.data) return <ListSkeleton />;
  const add = (
    <Button testID="add-kind" icon={Plus} onPress={() => onShow(editing(null))}>
      {t("work.kinds.add")}
    </Button>
  );
  if (kinds.data.length === 0) return <EmptyState title={t("work.kinds.empty")} action={add} />;
  return (
    <View className="gap-3">
      {kinds.data.map((kind) => (
        <View key={kind.id} testID={`kind-${kind.id}`} className="gap-3 rounded-2xl bg-fill-1 p-4">
          <View>
            <Text size="subhead" strong accessibilityRole="header">
              {kind.title}
            </Text>
            {kind.project ? (
              <Text size="footnote" tone="ink-2">
                {kind.project}
              </Text>
            ) : null}
          </View>
          <Steps kind={kind} bots={bots} />
          {kind.startable ? null : (
            <Text size="footnote" tone="ink-2">
              {t("work.kinds.notYours")}
            </Text>
          )}
          <View className="flex-row flex-wrap gap-2">
            <Button
              testID="start-kind"
              size="sm"
              variant="primary"
              disabled={!kind.startable}
              accessibilityLabel={t("work.kinds.startLabel", { title: kind.title })}
              onPress={() => onShow({ at: "start", kind, title: "", body: "" })}
            >
              {t("work.kinds.start")}
            </Button>
            <Button
              testID="edit-kind"
              size="sm"
              disabled={!kind.changeable}
              accessibilityLabel={t("work.kinds.editLabel", { title: kind.title })}
              onPress={() => onShow(editing(kind))}
            >
              {t("work.kinds.edit")}
            </Button>
            <Button
              testID="remove-kind"
              size="sm"
              variant="quietDanger"
              disabled={!kind.changeable}
              accessibilityLabel={t("work.kinds.removeLabel", { title: kind.title })}
              onPress={() => onRemove(kind)}
            >
              {t("work.kinds.remove")}
            </Button>
          </View>
        </View>
      ))}
      <View className="items-start">{add}</View>
    </View>
  );
}

function StepFields({
  step,
  number,
  bots,
  missing,
  onChange,
  onUp,
  onRemove,
}: {
  step: StepDraft;
  number: number;
  bots: Bot[];
  missing: boolean;
  onChange: (step: StepDraft) => void;
  onUp?: () => void;
  onRemove?: () => void;
}) {
  const { t } = useTranslation();
  const options = useBotOptions(bots);
  const needed = (value: string) =>
    missing && !value.trim() ? t("work.kinds.required") : undefined;
  return (
    <View testID={`step-${number}`} className="gap-3 rounded-2xl bg-fill-1 p-4">
      <View className="min-h-11 flex-row items-center gap-1">
        <Text size="subhead" strong accessibilityRole="header" className="flex-1">
          {t("work.kinds.step", { number })}
        </Text>
        {onUp ? (
          <IconButton
            testID={`step-up-${number}`}
            icon={ArrowUp}
            label={t("work.kinds.up", { number })}
            onPress={onUp}
          />
        ) : null}
        {onRemove ? (
          <IconButton
            testID={`step-remove-${number}`}
            icon={X}
            label={t("work.kinds.removeStep", { number })}
            onPress={onRemove}
          />
        ) : null}
      </View>
      <Field
        testID={`step-name-${number}`}
        label={t("work.kinds.stepName")}
        error={needed(step.name)}
        value={step.name}
        onChangeText={(name) => onChange({ ...step, name })}
        maxLength={60}
        autoComplete="off"
        placeholder={t("work.kinds.stepNamePlaceholder")}
      />
      <View className="gap-1.5">
        <Select
          testID={`step-bot-${number}`}
          label={t("work.kinds.stepBot")}
          value={step.botId || null}
          placeholder={t("work.kinds.pickBot")}
          options={options}
          onChange={(botId) => onChange({ ...step, botId })}
        />
        {needed(step.botId) ? (
          <Text size="footnote" tone="danger" accessibilityLiveRegion="polite">
            {needed(step.botId)}
          </Text>
        ) : null}
      </View>
      <Field
        testID={`step-instruction-${number}`}
        label={t("work.kinds.instruction")}
        error={needed(step.instruction)}
        value={step.instruction}
        onChangeText={(instruction) => onChange({ ...step, instruction })}
        maxLength={2000}
        multiline
        placeholder={t("work.kinds.instructionPlaceholder")}
      />
    </View>
  );
}

/** Sets up a kind of work, or changes one: its name, its project and its steps in order. */
function KindForm({
  form,
  bots,
  missing,
  onChange,
}: {
  form: KindDraft;
  bots: Bot[];
  missing: boolean;
  onChange: (form: KindDraft) => void;
}) {
  const { t } = useTranslation();
  const { orpc } = useApi();
  const { title, projectId, steps } = form;
  const setSteps = (next: StepDraft[]) => onChange({ ...form, steps: next });
  const goals = useQuery({ ...orpc.goals.state.queryOptions(), meta: { ownErrorState: true } });
  const projects = (goals.data?.goals ?? []).flatMap((goal) => goal.projects);
  return (
    <>
      <Field
        testID="kind-name"
        label={t("work.kinds.name")}
        error={missing && !title.trim() ? t("work.kinds.required") : undefined}
        value={title}
        onChangeText={(next) => onChange({ ...form, title: next })}
        maxLength={120}
        autoComplete="off"
        placeholder={t("work.kinds.namePlaceholder")}
      />
      {projects.length > 0 ? (
        <Select
          testID="kind-project"
          label={t("work.kinds.project")}
          value={projectId}
          options={[
            { value: "", label: t("work.kinds.noProject") },
            ...projects.map((project) => ({ value: project.id, label: project.title })),
          ]}
          onChange={(next) => onChange({ ...form, projectId: next })}
        />
      ) : null}
      {steps.map((step, index) => {
        const rest = steps.filter(({ key }) => key !== step.key);
        return (
          <StepFields
            key={step.key}
            step={step}
            number={index + 1}
            bots={bots}
            missing={missing}
            onChange={(next) =>
              setSteps(steps.map((each) => (each.key === next.key ? next : each)))
            }
            {...(index > 0
              ? {
                  onUp: () =>
                    setSteps([...rest.slice(0, index - 1), step, ...rest.slice(index - 1)]),
                }
              : {})}
            {...(steps.length > 2 ? { onRemove: () => setSteps(rest) } : {})}
          />
        );
      })}
      {steps.length < KIND_STEPS_MAX ? (
        <View className="items-start">
          <Button
            testID="add-step"
            icon={Plus}
            onPress={() =>
              setSteps([...steps, emptyStep(Math.max(...steps.map(({ key }) => key)) + 1)])
            }
          >
            {t("work.kinds.addStep")}
          </Button>
        </View>
      ) : null}
    </>
  );
}

/**
 * The kinds of work that always take the same steps: each with its steps' Bots, starting a piece of
 * one, and setting one up. The first step's card opens once the work has begun.
 */
export function KindsSheet({ bots, onClose }: { bots: Bot[]; onClose: () => void }) {
  const { t } = useTranslation();
  const { roster } = useShell();
  const given = new Set(roster.rows.filter((row) => row.can.assign).map((row) => row.id));
  const [showing, setShowing] = useState<Showing>({ at: "list" });
  const [missing, setMissing] = useState(false);
  const show = (next: Showing) => {
    setMissing(false);
    setShowing(next);
  };
  const { save, remove, start } = useKindChanges({
    onStarted: ({ parts }) => {
      onClose();
      const first = parts[0];
      if (first) go(`/board/${first.cardId}`);
    },
  });
  const submit = () => {
    if (showing.at === "edit") {
      const { title, projectId, steps } = showing.form;
      const whole =
        title.trim() !== "" &&
        steps.every((step) => step.name.trim() && step.botId && step.instruction.trim());
      setMissing(!whole);
      if (whole)
        save.mutate(
          {
            ...(showing.kind ? { id: showing.kind.id } : {}),
            title,
            projectId: projectId || null,
            steps: steps.map(({ name, botId, instruction }) => ({ name, botId, instruction })),
          },
          { onSuccess: () => show({ at: "list" }) },
        );
    } else if (showing.at === "start") {
      const { kind, title, body } = showing;
      setMissing(!title.trim());
      if (title.trim()) start.mutate({ kindId: kind.id, title, body });
    }
  };
  const busy = save.isPending || start.isPending;
  return (
    <Sheet
      open
      onClose={onClose}
      title={
        showing.at === "list"
          ? t("work.kinds.title")
          : showing.at === "start"
            ? showing.kind.title
            : t(showing.kind ? "work.kinds.editTitle" : "work.kinds.add")
      }
      footer={
        showing.at === "list" ? undefined : (
          <View className="gap-2">
            <Button testID="submit-kind" variant="primary" size="lg" busy={busy} onPress={submit}>
              {t(showing.at === "start" ? "work.kinds.start" : "work.kinds.save")}
            </Button>
            <Button
              testID="back-to-kinds"
              size="lg"
              disabled={busy}
              onPress={() => show({ at: "list" })}
            >
              {t("work.kinds.back")}
            </Button>
          </View>
        )
      }
    >
      <View testID={`kinds-${showing.at}`} className="gap-5 px-5">
        {showing.at === "list" ? (
          <>
            <Text size="subhead" tone="ink-2">
              {t("work.kinds.about")}
            </Text>
            <KindList bots={bots} onShow={show} onRemove={(kind) => remove.mutate(kind)} />
          </>
        ) : showing.at === "edit" ? (
          <KindForm
            form={showing.form}
            bots={bots.filter(({ id }) => given.has(id))}
            missing={missing}
            onChange={(form) => setShowing({ ...showing, form })}
          />
        ) : (
          <>
            <Steps kind={showing.kind} bots={bots} />
            <Field
              testID="work-title"
              label={t("work.kinds.workName")}
              error={missing && !showing.title.trim() ? t("work.kinds.required") : undefined}
              value={showing.title}
              onChangeText={(title) => setShowing({ ...showing, title })}
              maxLength={200}
              autoComplete="off"
              placeholder={t("work.kinds.workNamePlaceholder")}
            />
            <Field
              testID="work-body"
              label={t("work.kinds.details")}
              hint={t("work.kinds.detailsHint")}
              value={showing.body}
              onChangeText={(body) => setShowing({ ...showing, body })}
              maxLength={8000}
              multiline
            />
          </>
        )}
      </View>
    </Sheet>
  );
}
