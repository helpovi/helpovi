import type { Routine } from "@helpovi/api/schemas/routines";
import { checkLine, prettyModel } from "@helpovi/core";
import {
  useBotOf,
  useNoteChoices,
  useResultWords,
  useReviewOffered,
  useRoutineActions,
  useRoutineSentLine,
  useRoutineToggle,
  useRoutineTrial,
  useRoutineWords,
  useStopRun,
} from "@helpovi/core/queries";
import { joinList, useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { Icon } from "@helpovi/ui-native/components/icon";
import { Card, ListGroup, Row } from "@helpovi/ui-native/components/list";
import { Sheet } from "@helpovi/ui-native/components/sheet";
import { Switch } from "@helpovi/ui-native/components/switch";
import { Text } from "@helpovi/ui-native/components/text";
import {
  ChevronDown,
  ChevronUp,
  FlaskConical,
  Pencil,
  Play,
  Square,
  Trash2,
} from "lucide-react-native";
import { type ReactNode, useState } from "react";
import { Pressable, View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { MONO } from "@/components/chat/markdown";
import { RoutineCost } from "@/components/company/work-cost";
import { ModelSheet } from "@/components/model/model-sheet";
import { go } from "@/lib/go";

import { EditRoutineSheet } from "./edit-routine-sheet";
import { CheckerChoice, FailingNote, GroupNote, ReportNote, WaitNote } from "./parts";
import {
  AfterChangesChoice,
  IfMissedChoice,
  RemembersRow,
  StartsFromChoice,
} from "./routine-choices";
import { RoutineHookSection } from "./routine-hook";
import { RoutineStart } from "./routine-start";
import { RoutineWorth } from "./routine-worth";
import { RunHistory, RunStrip, Tile } from "./run-history";
import { TrialCard } from "./trial-card";
import { NotifyChoice, ResultChoice } from "./when-fields";

function Heading({ children }: { children: string }) {
  return (
    <Text size="footnote" tone="ink-2" strong accessibilityRole="header" className="shrink px-1">
      {children}
    </Text>
  );
}

/**
 * One routine: its Bot, whether it is on, when it runs and what is next, how its last runs went, Run
 * now, Edit and Delete, what the Bot does, how results arrive and what it thinks with, its runs, its
 * webhook and its technical details. `named` heads the card with the routine's name where no page
 * title already says it (beside the list).
 */
export function RoutinePane({
  routine,
  named,
  onDeleted,
}: {
  routine: Routine;
  named: boolean;
  /** Where to go once the routine is deleted. */
  onDeleted: () => void;
}) {
  const { t } = useTranslation();
  const words = useRoutineWords();
  const toggle = useRoutineToggle();
  const botId = routine.botId;
  const { name: botName, hue, section } = useBotOf(botId);
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [picking, setPicking] = useState(false);
  const [choosing, setChoosing] = useState(false);
  const review = useReviewOffered(botId, choosing);
  const stopping = useStopRun();
  const running = { botId, routineId: routine.id };
  const act = useRoutineActions(routine, botName, {
    toRuns: () => go("/routines?view=runs"),
    toChat: () => go(`/bots/${botId}`),
    onDeleted: () => {
      setDeleting(false);
      onDeleted();
    },
  });
  const resultWords = useResultWords(botName);
  const sent = useRoutineSentLine(routine);
  const trying = useRoutineTrial(routine);

  const name = words.name(routine);
  const on = routine.status === "on";
  const state =
    routine.status === "done"
      ? t("routines.card.done")
      : on
        ? t("routines.card.on")
        : t("routines.card.paused");
  const next = routine.running
    ? t("routines.card.running")
    : on && routine.nextRunAt !== null
      ? words.momentOf(routine, routine.nextRunAt)
      : state;

  return (
    <View testID="routine" className="gap-5">
      <Card className="gap-4 px-4 py-4">
        <View className="flex-row items-center gap-3">
          <View className={on ? "" : "opacity-45"}>
            <BotFace botId={botId} hue={hue} size={56} />
          </View>
          <View className="flex-1">
            {named ? (
              <Text testID="routine-title" size="headline" accessibilityRole="header">
                {name}
              </Text>
            ) : null}
            <Text size={named ? "footnote" : "title"} tone={named ? "ink-2" : "ink"}>
              {section ? `${botName} · ${section}` : botName}
            </Text>
            <Text testID="routine-state" size="footnote" tone="ink-2">
              {state}
            </Text>
          </View>
          {routine.status === "done" ? null : (
            <Switch
              testID="routine-switch"
              checked={on}
              label={t("routines.card.toggle", { name })}
              busy={toggle.pending(routine)}
              onCheckedChange={(value) => toggle.toggle(routine, value)}
            />
          )}
        </View>
        <View className="gap-2">
          <Tile label={t("routines.detail.schedule")}>
            <Text testID="routine-schedule" size="title">
              {words.schedule(routine)}
            </Text>
          </Tile>
          <Tile label={t("routines.detail.next")}>
            <Text size="title" tone={on ? "ink" : "ink-3"} className="tabular-nums">
              {next}
            </Text>
          </Tile>
          <RunStrip routine={routine} botId={botId} fast={act.fast} />
          <RoutineCost routine={routine} live={routine.running || act.fast} />
        </View>
        {routine.waits ? (
          <WaitNote routine={routine} />
        ) : routine.failing && on ? (
          <FailingNote failing={routine.failing} botName={botName} />
        ) : null}
        {routine.report ? <ReportNote report={routine.report} /> : null}
        {routine.group ? <GroupNote routine={routine} group={routine.group} /> : null}
        {sent ? (
          <Text testID="maybe-sent" size="footnote" tone="ink-2">
            {sent}
          </Text>
        ) : null}
        <View className="flex-row flex-wrap gap-2">
          {routine.running ? (
            <Button
              testID="routine-stop"
              icon={Square}
              onPress={() => stopping.stop(running)}
              busy={stopping.pending(running)}
            >
              {stopping.pending(running)
                ? t("routines.detail.stopping")
                : t("routines.detail.stop")}
            </Button>
          ) : (
            <Button
              testID="routine-run"
              variant="primary"
              icon={Play}
              onPress={act.start}
              busy={act.starting}
            >
              {act.starting ? t("routines.detail.starting") : t("routines.detail.runNow")}
            </Button>
          )}
          {trying.trial || routine.status === "done" ? null : (
            <Button
              testID="routine-try"
              icon={FlaskConical}
              onPress={trying.start}
              busy={trying.starting}
            >
              {t("routines.trial.try")}
            </Button>
          )}
          <Button testID="routine-edit" icon={Pencil} onPress={() => setEditing(true)}>
            {t("routines.detail.edit")}
          </Button>
          <Button testID="routine-delete" icon={Trash2} onPress={() => setDeleting(true)}>
            {t("routines.detail.delete")}
          </Button>
        </View>
      </Card>

      <TrialCard
        routine={routine}
        trying={trying}
        onTurnOn={() => {
          toggle.toggle(routine, true);
          trying.end();
        }}
      />

      <View className="gap-1.5">
        <Heading>{t("routines.detail.does", { name: botName })}</Heading>
        <Card className="px-4 py-3.5">
          <Text testID="routine-instruction" selectable>
            {routine.instruction}
          </Text>
        </Card>
      </View>

      <ListGroup>
        <Row
          testID="routine-result"
          title={t("routines.form.results")}
          subtitle={`${resultWords.name(act.result)}\n${resultWords.note(act.result)}`}
          disabled={act.saving}
          opens
          onPress={() => setChoosing(true)}
        />
        <Row
          testID="routine-model"
          title={t("routines.detail.thinksWith")}
          subtitle={[
            routine.model
              ? prettyModel(routine.model.model)
              : t("models.botsOwn", { name: botName }),
            t("routines.detail.thinking", { level: t(`models.levels.${routine.thinking}`) }),
          ].join("\n")}
          opens
          onPress={() => setPicking(true)}
        />
      </ListGroup>
      {routine.schedule.kind === "once" ? null : (
        <RemembersRow
          value={act.remembers}
          busy={act.changing}
          onChange={(remembers) => act.change({ remembers })}
        />
      )}

      <View className="gap-1.5">
        <View className="flex-row items-center justify-between gap-3">
          <Heading>{t("routines.detail.runs")}</Heading>
          <Button
            testID="all-runs"
            variant="quiet"
            size="sm"
            onPress={() => go("/routines?view=runs")}
          >
            {t("routines.detail.allRuns")}
          </Button>
        </View>
        <RunHistory routine={routine} botId={botId} botName={botName} fast={act.fast} />
      </View>

      {routine.startsWhen ? (
        <RoutineStart routine={routine} startsWhen={routine.startsWhen} botName={botName} />
      ) : null}

      <RoutineHookSection
        botId={botId}
        routineId={routine.id}
        routineName={name}
        listsCalls={!routine.startsWhen}
        onStarted={act.started}
      />

      <Details routine={routine} result={resultWords.name(routine.result)}>
        {routine.schedule.kind === "once" ? null : (
          <RoutineWorth botId={botId} routineId={routine.id} />
        )}
        {/* A check, a watched page or an app already decides whether the Bot is woken. */}
        {routine.check ||
        routine.watch ||
        routine.startsWhen ||
        routine.schedule.kind === "once" ? null : (
          <AfterChangesChoice
            value={act.onlyAfterChanges}
            onChange={(onlyAfterChanges) => act.change({ onlyAfterChanges })}
          />
        )}
        <StartsFromChoice
          routine={routine}
          value={act.startsFrom}
          onChange={(startsFrom) => act.change({ startsFrom })}
        />
        <IfMissedChoice value={act.ifMissed} onChange={(ifMissed) => act.change({ ifMissed })} />
      </Details>

      <Sheet open={choosing} onClose={() => setChoosing(false)} title={t("routines.detail.result")}>
        <View className="gap-5 px-5 pb-2">
          <ResultChoice
            value={act.result}
            onChange={act.setResult}
            botName={botName}
            review={review}
          />
          <CheckerChoice
            botId={botId}
            botName={botName}
            value={act.reportsTo}
            onChange={act.setReportsTo}
          />
          {/* A routine that also sends to a messaging app reaches the person there; its own result
              notifications would only repeat it. */}
          {act.result === "review" || routine.delivery.channels.length === 0 ? (
            <RoutineNotify botId={botId} routineId={routine.id} />
          ) : null}
        </View>
      </Sheet>
      <ModelSheet
        open={picking}
        onOpenChange={setPicking}
        bot={{ id: botId, name: botName, hue }}
        routine={{ id: routine.id, model: routine.model, thinking: routine.thinking }}
      />
      <EditRoutineSheet
        routine={routine}
        botName={botName}
        open={editing}
        onOpenChange={setEditing}
      />
      <Sheet
        open={deleting}
        onClose={() => setDeleting(false)}
        title={t("routines.remove.title", { name })}
      >
        <View className="gap-2 px-5">
          <Text size="subhead" tone="ink-2" className="pb-3">
            {t("routines.remove.body", { bot: botName })}
          </Text>
          <Button
            testID="confirm-delete"
            variant="danger"
            size="lg"
            onPress={act.remove}
            busy={act.removing}
          >
            {t("routines.remove.confirm")}
          </Button>
          <Button size="lg" onPress={() => setDeleting(false)}>
            {t("routines.remove.cancel")}
          </Button>
        </View>
      </Sheet>
    </View>
  );
}

/** What Hermes keeps of the routine and its rarer choices, folded until they are asked for. */
function Details({
  routine,
  result,
  children,
}: {
  routine: Routine;
  result: string;
  children: ReactNode;
}) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <Card>
      <Pressable
        testID="routine-details"
        accessibilityRole="button"
        accessibilityLabel={t("routines.detail.details")}
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen((was) => !was)}
        className="min-h-11 flex-row items-center justify-between gap-3 px-4 py-2 active:bg-fill-2"
      >
        <Text size="subhead" strong className="shrink">
          {t("routines.detail.details")}
        </Text>
        <Icon icon={open ? ChevronUp : ChevronDown} size={16} tone="ink-3" />
      </Pressable>
      {open ? (
        <View className="gap-3 px-4 pt-1 pb-3">
          <Detail term={t("routines.detail.hermesSchedule")}>
            <Code>{routine.scheduleText}</Code>
          </Detail>
          <Detail term={t("routines.detail.timezone")}>
            <Text size="footnote">{routine.timezone ?? t("routines.detail.ownZone")}</Text>
          </Detail>
          <Detail term={t("routines.detail.resultsTo")}>
            <Text size="footnote">
              {routine.delivery.channels.length
                ? t("routines.detail.alsoTo", {
                    result,
                    channels: joinList(routine.delivery.channels, i18n.language),
                  })
                : result}
            </Text>
          </Detail>
          {routine.check ? (
            <Detail term={t("routines.detail.runsFirst")}>
              {routine.check.managed ? (
                <Code>{checkLine(routine.check)}</Code>
              ) : (
                <Text size="footnote">
                  {t("routines.detail.runsFirstOutside", { file: routine.check.file })}
                </Text>
              )}
              {routine.check.changed ? (
                <Text size="footnote" tone="danger">
                  {t("routines.detail.runsFirstChanged")}
                </Text>
              ) : null}
            </Detail>
          ) : null}
          {routine.skill ? (
            <Detail term={t("routines.detail.follows")}>
              <Text size="footnote" selectable>
                {t("routines.detail.followsSkill", { skill: routine.skill })}
              </Text>
            </Detail>
          ) : null}
          {routine.watch ? (
            <Detail term={t("routines.detail.watches")}>
              <Text size="footnote" selectable>
                {t("routines.detail.watchesPage", { page: routine.watch })}
              </Text>
            </Detail>
          ) : null}
          <Detail term={t("routines.detail.routineId")}>
            <Code>{routine.id}</Code>
          </Detail>
          <View className="gap-4 pt-2">{children}</View>
        </View>
      ) : null}
    </Card>
  );
}

function Code({ children }: { children: string }) {
  return (
    <Text size="footnote" selectable style={MONO}>
      {children}
    </Text>
  );
}

function Detail({ term, children }: { term: string; children: ReactNode }) {
  return (
    <View className="gap-0.5">
      <Text size="caption" tone="ink-2">
        {term}
      </Text>
      {children}
    </View>
  );
}

/**
 * When the person hears about a routine's runs: only a run that needs them or fails, or every run
 * that found something. Each person chooses for themselves; the Bot's own level applies on top.
 */
function RoutineNotify({ botId, routineId }: { botId: string; routineId: string }) {
  const { t } = useTranslation();
  const choices = useNoteChoices();
  const { data } = choices.overview;
  const pending =
    choices.pendingRoutine?.botId === botId && choices.pendingRoutine.routineId === routineId
      ? choices.pendingRoutine
      : undefined;
  const muted = pending
    ? pending.muted
    : (data?.mutedRoutines.some((each) => each.botId === botId && each.routineId === routineId) ??
      false);
  return (
    <View
      testID="routine-notify"
      pointerEvents={data ? "auto" : "none"}
      className={`gap-2 ${data ? "" : "opacity-60"}`}
    >
      <NotifyChoice
        value={muted ? "needs" : "every"}
        onChange={(next) => choices.setRoutine(botId, routineId, next === "needs")}
      />
      <Text
        size="footnote"
        tone={choices.failed ? "danger" : "ink-2"}
        accessibilityLiveRegion="polite"
        className="px-1"
      >
        {choices.failed ? t("notifications.settings.failed") : t("routines.detail.notifyOnlyYou")}
      </Text>
    </View>
  );
}
