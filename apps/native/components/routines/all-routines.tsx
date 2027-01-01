import type { Bot } from "@helpovi/api/schemas/bots";
import { type CalendarSpan, dayKey, findIn, groupRoutines, routineKey } from "@helpovi/core";
import { useApi, useEveryRoutine, useRoutineToggle, useRoutineWords } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { hueForBot } from "@helpovi/tokens";
import { Button, IconButton, MainAction } from "@helpovi/ui-native/components/button";
import { ListGroup, Row } from "@helpovi/ui-native/components/list";
import { SearchField } from "@helpovi/ui-native/components/search-field";
import { Segmented } from "@helpovi/ui-native/components/segmented";
import { Select } from "@helpovi/ui-native/components/select";
import { Sheet } from "@helpovi/ui-native/components/sheet";
import { EmptyState, ListSkeleton, LoadError } from "@helpovi/ui-native/components/states";
import { Text } from "@helpovi/ui-native/components/text";
import { useQuery } from "@tanstack/react-query";
import { CalendarDays, Plus } from "lucide-react-native";
import { useRef, useState } from "react";
import { View } from "react-native";

import { useWorkTitle, WorkSwitch } from "@/components/board/work-switch";
import { BotFace } from "@/components/bot-face";
import { useBotMachines } from "@/components/roster/machines";
import { useShell } from "@/components/shell/shell-context";
import { TabPage } from "@/components/shell/tab-page";
import { useRoomy } from "@/lib/device";
import { back, go } from "@/lib/go";

import { ChatWaits } from "./chat-waits";
import { JobSheet } from "./job-sheet";
import { RoutinesHeld } from "./parts";
import { type ChosenJob, ReadyJobs } from "./ready-jobs";
import { RoutineCalendar } from "./routine-calendar";
import { RoutineList } from "./routine-list";
import { RoutinePane } from "./routine-pane";
import { RunsList } from "./runs-list";

export interface RoutinesSearch {
  /** Instead of the list: the calendar, every routine's runs, or the ready jobs to choose from. */
  view?: "calendar" | "runs" | "ready";
  span?: CalendarSpan;
  /** The day the calendar is around, `YYYY-MM-DD`. */
  day?: string;
  /** The routine open beside the list where the screen has room: its Bot and its id. */
  bot?: string;
  routine?: string;
  /** The Bot whose routines alone the list and the calendar show. */
  of?: string;
}

type RoutinesView = "list" | "calendar" | "runs" | "ready";

/** Up to this many routines are read at a glance, without a search. */
const SHORT = 8;

/** What a row of the sheet leads to: the ready jobs, or a routine of one Bot. */
type Choice = { ready: true } | { botId: string };

/**
 * Every Bot's routines on one page: grouped by when they next run, with the open one beside the
 * list where the screen has room; all of them on a calendar (`?view=calendar`); every run they made
 * (`?view=runs`); or the ready jobs to choose one from (`?view=ready`). The list and the calendar
 * narrow to one Bot's (`?of=`) and, once there are many, by name. On a phone the page is a section
 * of Work, and the bar opens the calendar.
 */
export function AllRoutines({
  search,
  onSearch,
}: {
  search: RoutinesSearch;
  onSearch: (next: RoutinesSearch) => void;
}) {
  const { t, i18n } = useTranslation();
  const { orpc } = useApi();
  const { wide, roster } = useShell();
  const title = useWorkTitle(t("routines.title"));
  const split = useRoomy();
  const words = useRoutineWords();
  const { now } = words;
  const [query, setQuery] = useState("");
  const view: RoutinesView = search.view ?? "list";
  const bots = useQuery({ ...orpc.bots.list.queryOptions(), meta: { ownErrorState: true } });
  const all = useEveryRoutine();
  const toggle = useRoutineToggle();
  const [choosing, setChoosing] = useState(false);
  const chosen = useRef<Choice | null>(null);
  const choice = (made: Choice) => {
    chosen.current = made;
    setChoosing(false);
  };
  const [job, setJob] = useState<ChosenJob | null>(null);

  const machines = useBotMachines();
  const known = (bots.data ?? []).map((bot) => ({
    ...bot,
    name: machines.get(bot.id)?.botName ?? bot.name,
  }));
  const offline = new Set(all.data?.offline);
  const given = new Set(roster.rows.filter((row) => row.can.assign).map((row) => row.id));
  const available = known.filter((bot) => !offline.has(bot.id) && given.has(bot.id));
  const botOf = (id: string): Pick<Bot, "id" | "name" | "isDefault" | "hue"> =>
    known.find((bot) => bot.id === id) ?? { id, name: id, isDefault: false, hue: null };
  const routines = all.data?.routines ?? [];
  const any = routines.length > 0;
  const on = routines.filter((routine) => routine.status === "on").length;
  const counts =
    all.isSuccess && !offline.size
      ? [t("routines.count", { count: routines.length }), t("routines.onCount", { count: on })]
      : [];
  const searched = routines.length > SHORT ? query.trim() : "";
  const shown = routines.filter(
    (routine) =>
      (!search.of || routine.botId === search.of) &&
      (!searched || findIn(words.name(routine), searched).length > 0),
  );
  const open =
    search.routine === undefined && search.bot === undefined
      ? groupRoutines(shown, now, i18n.language)[0]?.routines[0]
      : routines.find((r) => r.id === search.routine && r.botId === search.bot);
  const withRoutines = new Set(routines.map((routine) => routine.botId));
  if (search.of) withRoutines.add(search.of);
  const add = t("routines.newRoutine");
  const choose = () => setChoosing(true);
  const beside = split && (view === "list" || view === "runs");

  const views = (
    <Segmented
      look="view"
      legend={t("routines.calendar.views")}
      value={view}
      options={[
        ...(["list", "calendar", "runs"] as const).map((value) => ({
          value,
          label: t(`routines.calendar.${value}`),
        })),
        ...(available.length ? [{ value: "ready" as const, label: t("readyJobs.open") }] : []),
      ]}
      onChange={(next) => onSearch({ view: next === "list" ? undefined : next })}
    />
  );
  const narrowing =
    withRoutines.size > 1 || routines.length > SHORT ? (
      <View className="gap-2">
        {routines.length > SHORT ? (
          <SearchField
            testID="routine-search"
            surface="ground"
            label={t("routines.find.label")}
            value={query}
            onChange={setQuery}
          />
        ) : null}
        {withRoutines.size > 1 ? (
          <Select
            testID="routines-of"
            label={t("routines.runs.botFilter")}
            value={search.of ?? ""}
            // The open routine may be another Bot's, so the list opens its own first one.
            onChange={(of) => onSearch({ of: of || undefined, bot: undefined, routine: undefined })}
            options={[
              { value: "", label: t("routines.runs.anyBot") },
              ...[...withRoutines].map((id) => ({
                value: id,
                label: botOf(id).name,
                art: <BotFace botId={id} hue={hueForBot(botOf(id))} size={28} still />,
              })),
            ]}
          />
        ) : null}
      </View>
    ) : null;
  const noMatch = (
    <View testID="routines-no-match" className="items-center">
      <EmptyState title={t("routines.find.noMatch")} />
      <Button
        testID="clear-routines"
        onPress={() => {
          setQuery("");
          onSearch({ of: undefined });
        }}
      >
        {t("routines.find.clear")}
      </Button>
    </View>
  );
  const list = (
    <RoutineList
      routines={shown}
      botOf={(id) => ({ name: botOf(id).name, hue: hueForBot(botOf(id)) })}
      showBot
      split={split}
      current={split ? open : null}
      onOpen={(routine) =>
        split
          ? onSearch({ bot: routine.botId, routine: routine.id })
          : go(`/bots/${routine.botId}/routines/${routine.id}`)
      }
      toggle={toggle}
    />
  );

  return (
    <TabPage
      pushed
      title={title}
      intro={[...(wide ? [t("routines.allIntro")] : []), ...counts].join(" · ") || undefined}
      onBack={() => back("/")}
      full={beside && any}
      lead={wide ? undefined : <WorkSwitch />}
      actions={
        wide ? undefined : (
          <>
            {any && view === "list" ? (
              <IconButton
                testID="show-calendar"
                icon={CalendarDays}
                variant="raised"
                label={t("routines.showOnCalendar")}
                onPress={() => onSearch({ view: "calendar" })}
              />
            ) : null}
            {available.length ? (
              <IconButton
                testID="new-routine"
                icon={Plus}
                variant="primary"
                label={add}
                onPress={choose}
              />
            ) : null}
          </>
        )
      }
      action={
        wide && available.length ? (
          <MainAction testID="new-routine" icon={Plus} onPress={choose}>
            {add}
          </MainAction>
        ) : undefined
      }
    >
      {all.isPending || bots.isPending ? (
        <ListSkeleton rows={3} />
      ) : all.isError || bots.isError ? (
        <LoadError
          message={t("routines.loadError")}
          onRetry={() => {
            void all.refetch();
            void bots.refetch();
          }}
        />
      ) : (
        <>
          <RoutinesHeld list={all.data} />
          {view === "list" ? <ChatWaits /> : null}
          {view === "ready" && available.length ? (
            <>
              {any ? <View className="max-w-lg">{views}</View> : null}
              <Text size="subhead" tone="ink-2" className="px-1">
                {t("readyJobs.intro")}
              </Text>
              <ReadyJobs onChoose={setJob} />
              <OwnRoutine bots={available} />
            </>
          ) : !any && offline.size ? null : !any ? (
            <>
              <EmptyState
                title={t("routines.allEmptyTitle")}
                body={t(
                  available.length || roster.canMake
                    ? "routines.allEmptyBody"
                    : "routines.allEmptyNone",
                )}
              />
              {available.length ? (
                <>
                  <ReadyJobs onChoose={setJob} />
                  <OwnRoutine bots={available} />
                </>
              ) : null}
            </>
          ) : (
            <>
              {wide || view !== "list" ? <View className="max-w-lg">{views}</View> : null}
              {view === "runs" ? null : narrowing}
              {view === "runs" ? (
                <RunsList bots={known} />
              ) : shown.length === 0 ? (
                noMatch
              ) : view === "calendar" ? (
                <RoutineCalendar
                  routines={shown}
                  botOf={botOf}
                  span={search.span ?? "week"}
                  day={search.day ?? dayKey(Date.now())}
                  onMove={onSearch}
                />
              ) : split ? (
                <View className="flex-row items-start gap-4">
                  <View className="w-96">{list}</View>
                  <View className="flex-1">
                    {open ? (
                      <RoutinePane
                        key={routineKey(open.botId, open.id)}
                        routine={open}
                        named
                        onDeleted={() => onSearch({ bot: undefined, routine: undefined })}
                      />
                    ) : search.bot && offline.has(search.bot) ? null : (
                      <EmptyState title={t("routines.detail.gone")} />
                    )}
                  </View>
                </View>
              ) : (
                list
              )}
            </>
          )}
        </>
      )}
      <Sheet
        open={choosing}
        onClose={() => setChoosing(false)}
        onGone={() => {
          const made = chosen.current;
          chosen.current = null;
          if (!made) return;
          if ("ready" in made) onSearch({ view: "ready" });
          else addFor(made.botId);
        }}
        title={t("routines.newFor")}
      >
        <View className="gap-4 px-4">
          <ListGroup>
            <Row
              testID="ready-jobs"
              title={t("readyJobs.title")}
              subtitle={t("readyJobs.intro")}
              opens
              onPress={() => choice({ ready: true })}
            />
          </ListGroup>
          <BotChoices bots={available} onPick={(botId) => choice({ botId })} />
        </View>
      </Sheet>
      {job ? <JobSheet job={job.key} bots={job.bots} onClose={() => setJob(null)} /> : null}
    </TabPage>
  );
}

/** Opens a Bot's routines with the new-routine sheet up. */
const addFor = (botId: string) => go(`/bots/${botId}/routines?new=true`);

/** Below the ready jobs: the way to a routine in the person's own words. */
function OwnRoutine({ bots }: { bots: Bot[] }) {
  const { t } = useTranslation();
  return (
    <View className="gap-2">
      <View className="px-1">
        <Text size="title" accessibilityRole="header">
          {t("readyJobs.own")}
        </Text>
        <Text size="footnote" tone="ink-2">
          {t("readyJobs.ownIntro")}
        </Text>
      </View>
      <BotChoices bots={bots} onPick={addFor} />
    </View>
  );
}

/** Each Bot as a row that starts a routine for it. */
function BotChoices({ bots, onPick }: { bots: Bot[]; onPick: (id: string) => void }) {
  if (bots.length === 0) return null;
  return (
    <ListGroup>
      {bots.map((bot) => (
        <Row
          key={bot.id}
          testID={`routine-for-${bot.id}`}
          title={bot.name}
          subtitle={bot.description || undefined}
          leading={<BotFace botId={bot.id} hue={hueForBot(bot)} size={40} />}
          opens
          onPress={() => onPick(bot.id)}
        />
      ))}
    </ListGroup>
  );
}
