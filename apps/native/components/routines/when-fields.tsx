import type { Routine, RoutineChoices } from "@helpovi/api/schemas/routines";
import {
  addDays,
  dayKey,
  type DraftProblem,
  draftZone,
  looksAtApp,
  type RoutineDraft,
  type WhenKind,
  withKind,
} from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";
import { Row } from "@helpovi/ui-native/components/list";
import { ListGroup } from "@helpovi/ui-native/components/list";
import { Select } from "@helpovi/ui-native/components/select";
import { Switch } from "@helpovi/ui-native/components/switch";
import { Text } from "@helpovi/ui-native/components/text";
import { View } from "react-native";

import { ChoiceList } from "@/components/choice-list";
import { DateField } from "@/components/date-field";
import { TimeField } from "@/components/time-field";

import { ClockChoice } from "./clock-choice";
import { DayPicker, Field } from "./controls";
import { EveryField, HoursField, LineField, MonthDayField, YearDayField } from "./rhythm-fields";
import { StartFields } from "./start-fields";

const NO_GROUP = "none";

/**
 * When a routine runs and how its results arrive, shared by the new-routine and edit sheets.
 * `kinds` are the rhythms offered: a ready-made routine runs at a time; the person's own may have
 * any of them; an edited one may keep a schedule set elsewhere. `notify` offers when the person
 * hears about a run, which a new routine asks and its page changes later. `routine` is the one an
 * edit changes.
 */
export function WhenFields({
  draft,
  onChange,
  routine,
  kinds,
  singleDay = false,
  keepText,
  botId,
  botName,
  owner,
  channels,
  groups,
  review,
  problem,
  notify = false,
}: {
  draft: RoutineDraft;
  onChange: (draft: RoutineDraft) => void;
  routine?: Routine;
  kinds: readonly WhenKind[];
  singleDay?: boolean;
  keepText?: string;
  botId: string;
  botName: string;
  owner: boolean;
  channels: RoutineChoices["channels"];
  groups: RoutineChoices["groups"];
  review: boolean;
  /** What stops the draft from being saved; a time or a last day that cannot be says so here. */
  problem: DraftProblem | null;
  notify?: boolean;
}) {
  const { t } = useTranslation();
  const looks = looksAtApp(draft);
  const set = (change: Partial<RoutineDraft>) => onChange({ ...draft, ...change });
  const kindLabel: Record<WhenKind, string> = {
    time: t("routines.form.atTime"),
    times: t("routines.form.times"),
    every: t("routines.form.hourly"),
    month: t("routines.form.monthly"),
    year: t("routines.form.yearly"),
    once: t("routines.form.once"),
    cron: t("routines.form.custom"),
    keep: t("routines.form.keep"),
  };
  const today = dayKey(Date.now(), draftZone(draft));
  const daysLabel = singleDay ? t("routines.form.day") : t("routines.form.days");

  return (
    <>
      {/* A ready-made routine is one kind of work at one kind of time. */}
      {kinds.length > 1 ? (
        <>
          <StartFields
            botId={botId}
            botName={botName}
            draft={draft}
            onChange={onChange}
            owner={owner}
          />
          <View className="gap-1.5">
            <Select
              testID="when"
              label={t(looks ? "routines.starts.looks" : "routines.form.when")}
              value={draft.kind}
              options={kinds
                .filter((kind) => !looks || kind !== "once")
                .map((kind) => ({ value: kind, label: kindLabel[kind] }))}
              onChange={(kind) => onChange(withKind(draft, kind))}
            />
            {looks ? (
              <Text size="footnote" tone="ink-2">
                {t("routines.starts.looksNote", { name: botName })}
              </Text>
            ) : null}
          </View>
        </>
      ) : null}

      {draft.kind === "keep" && keepText ? (
        <Text size="footnote" tone="ink-2">
          {t("routines.form.keepNote", { text: keepText })}
        </Text>
      ) : null}

      {draft.kind === "every" ? (
        <EveryField value={draft.every} onChange={(every) => set({ every })} />
      ) : null}
      {draft.kind === "times" ? <HoursField draft={draft} onChange={set} /> : null}
      {draft.kind === "month" ? (
        <MonthDayField value={draft.monthDay} onChange={(monthDay) => set({ monthDay })} />
      ) : null}
      {draft.kind === "year" ? <YearDayField draft={draft} onChange={set} /> : null}
      {draft.kind === "cron" ? (
        <LineField value={draft.line} onChange={(line) => set({ line })} />
      ) : null}

      {draft.kind === "once" ? (
        <Field label={t("routines.form.date")}>
          <View className="items-start">
            <DateField
              testID="once-date"
              label={t("routines.form.date")}
              value={draft.onceDate}
              min={today}
              onChange={(onceDate) => set({ onceDate })}
            />
          </View>
        </Field>
      ) : null}

      {draft.kind === "time" ||
      draft.kind === "once" ||
      draft.kind === "month" ||
      draft.kind === "year" ? (
        <Field
          label={t("routines.form.time")}
          hint={problem === "past" ? t("routines.form.problem.past") : null}
        >
          <View className="items-start">
            <TimeField
              testID="time"
              label={t("routines.form.time")}
              minutes={draft.hour * 60 + draft.minute}
              onChange={(minutes) => set({ hour: Math.floor(minutes / 60), minute: minutes % 60 })}
            />
          </View>
        </Field>
      ) : null}

      <ClockChoice draft={draft} routine={routine} onChange={(zone) => set({ zone })} />

      {draft.kind === "time" || draft.kind === "times" ? (
        <Field
          label={daysLabel}
          hint={draft.days.length === 0 ? t("routines.form.problem.days") : null}
        >
          <DayPicker
            label={daysLabel}
            days={draft.days}
            single={singleDay}
            onChange={(picked) => set({ days: picked })}
          />
        </Field>
      ) : null}

      {draft.kind === "once" ? null : (
        <Select
          testID="routine-ends"
          label={t("routines.form.ends")}
          value={draft.until ? "on" : "never"}
          options={[
            { value: "never", label: t("routines.form.endsNever") },
            { value: "on", label: t("routines.form.endsOn") },
          ]}
          onChange={(end) => set({ until: end === "on" ? draft.until || addDays(today, 30) : "" })}
        />
      )}

      {draft.kind !== "once" && draft.until ? (
        <Field
          label={t("routines.form.endsDay")}
          hint={problem === "until" ? t("routines.form.problem.until") : null}
        >
          <View className="items-start">
            <DateField
              testID="last-day"
              label={t("routines.form.endsDay")}
              value={draft.until}
              min={today}
              onChange={(until) => set({ until })}
            />
          </View>
        </Field>
      ) : null}

      <ResultChoice
        value={draft.result}
        onChange={(result) => set({ result })}
        botName={botName}
        review={review}
      />

      {channels.length > 0 ? (
        <ListGroup>
          {channels.map((channel) => {
            const label = t("routines.form.alsoOn", { channel: channel.name });
            return (
              <Row
                key={channel.id}
                title={label}
                trailing={
                  <Switch
                    testID={`channel-${channel.id}`}
                    label={label}
                    checked={draft.channels.includes(channel.id)}
                    onCheckedChange={(on) =>
                      set({
                        channels: on
                          ? [...draft.channels, channel.id]
                          : draft.channels.filter((each) => each !== channel.id),
                      })
                    }
                  />
                }
              />
            );
          })}
        </ListGroup>
      ) : null}

      {groups.length > 0 || draft.groupId ? (
        <View className="gap-1.5">
          <Select
            testID="routine-group"
            label={t("routines.group.label")}
            value={draft.groupId ?? NO_GROUP}
            onChange={(id) => set({ groupId: id === NO_GROUP ? null : id })}
            options={[
              { value: NO_GROUP, label: t("routines.group.none") },
              ...groups.map(({ id, name }) => ({ value: id, label: name })),
              ...(draft.groupId && !groups.some(({ id }) => id === draft.groupId)
                ? [{ value: draft.groupId, label: t("routines.group.notYours") }]
                : []),
            ]}
          />
          {draft.groupId ? (
            <Text size="footnote" tone="ink-2">
              {t("routines.group.note")}
            </Text>
          ) : null}
        </View>
      ) : null}

      {notify ? (
        <NotifyChoice value={draft.notify} onChange={(choice) => set({ notify: choice })} />
      ) : null}
    </>
  );
}

/**
 * How a routine's results arrive: a card in the chat, the Bot's review, or the list of runs.
 * `review` says whether the Bot can review them in the person's own chat.
 */
export function ResultChoice({
  value,
  onChange,
  botName,
  review,
}: {
  review: boolean;
  value: RoutineDraft["result"];
  onChange: (value: RoutineDraft["result"]) => void;
  botName: string;
}) {
  const { t } = useTranslation();
  return (
    <ChoiceList
      legend={t("routines.form.results")}
      value={value}
      onChange={onChange}
      options={[
        {
          value: "card",
          label: t("routines.form.result.card"),
          hint: t("routines.form.result.cardNote", { name: botName }),
        },
        ...(review || value === "review"
          ? [
              {
                value: "review" as const,
                label: t("routines.form.result.review", { name: botName }),
                hint: t("routines.form.result.reviewNote", { name: botName }),
              },
            ]
          : []),
        {
          value: "list",
          label: t("routines.form.result.list"),
          hint: t("routines.form.result.listNote"),
        },
      ]}
    />
  );
}

/** When the person hears about a routine's runs: only what needs them, or every run. */
export function NotifyChoice({
  value,
  onChange,
}: {
  value: RoutineDraft["notify"];
  onChange: (value: RoutineDraft["notify"]) => void;
}) {
  const { t } = useTranslation();
  return (
    <ChoiceList
      legend={t("routines.form.notify")}
      value={value}
      onChange={onChange}
      options={[
        {
          value: "needs",
          label: t("routines.form.notifyChoice.needs"),
          hint: t("routines.form.notifyChoice.needsNote"),
        },
        {
          value: "every",
          label: t("routines.form.notifyChoice.every"),
          hint: t("routines.form.notifyChoice.everyNote"),
        },
      ]}
    />
  );
}
