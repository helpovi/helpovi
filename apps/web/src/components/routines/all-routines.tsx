import type { Bot } from "@helpovi/api/schemas/bots";
import { dayKey, findIn, groupRoutines, routineKey } from "@helpovi/core";
import { useRoutineWords, useEveryRoutine } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { hueForBot } from "@helpovi/tokens";
import { Button, IconButton, iconButtonVariants, MainAction } from "@helpovi/ui/components/button";
import { SearchField } from "@helpovi/ui/components/search-field";
import { Segmented } from "@helpovi/ui/components/segmented";
import { Select } from "@helpovi/ui/components/select";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { CalendarDays, ChevronRight, Plus } from "lucide-react";
import { useId, useState } from "react";

import { useWorkTitle } from "@/components/board/work-switch";
import { BotFace } from "@/components/bot-face";
import { Sheet } from "@/components/bot-page/sheet";
import { Page } from "@/components/page";
import { useBotMachines } from "@/components/roster/machines";
import { useTwoPanes, useWide } from "@/components/shell/browser";
import { useShell } from "@/components/shell/shell-context";
import { EmptyState, ListSkeleton, LoadError } from "@/components/states";
import type { RoutinesSearch } from "@/routes/_auth/routines";
import { orpc } from "@/utils/orpc";

import { useRoutineToggle } from "./actions";
import { ChatWaits } from "./chat-waits";
import { JobSheet } from "./job-sheet";
import { RoutinesHeld } from "./parts";
import { ReadyJobs, type ChosenJob } from "./ready-jobs";
import { RoutineCalendar } from "./routine-calendar";
import { RoutineList } from "./routine-list";
import { RoutinePane } from "./routine-pane";
import { RunsList } from "./runs-list";

type View = "list" | "calendar" | "runs" | "ready";

/** Up to this many routines are read at a glance, without a search. */
const SHORT = 8;

/**
 * Every Bot's routines on one page: grouped by when they next run, with the open one beside the
 * list where the window has room; all of them on a calendar (`?view=calendar`); every run they made
 * (`?view=runs`); or the ready jobs to choose one from (`?view=ready`). The list and the calendar
 * narrow to one Bot's (`?of=`) and, once there are many, by name. On a phone the page is the Work
 * tab's, and the bar opens the calendar.
 */
export function AllRoutines({
  search,
  onSearch,
}: {
  search: RoutinesSearch;
  onSearch: (next: RoutinesSearch) => void;
}) {
  const { t, i18n } = useTranslation();
  const wide = useWide();
  const title = useWorkTitle(t("routines.title"));
  const split = useTwoPanes();
  const words = useRoutineWords();
  const { now } = words;
  const [query, setQuery] = useState("");
  const view: View = search.view ?? "list";
  const bots = useQuery({ ...orpc.bots.list.queryOptions(), meta: { ownErrorState: true } });
  const all = useEveryRoutine();
  const toggle = useRoutineToggle();
  const [choosing, setChoosing] = useState(false);
  const [job, setJob] = useState<ChosenJob | null>(null);

  const machines = useBotMachines();
  const known = (bots.data ?? []).map((bot) => ({
    ...bot,
    name: machines.get(bot.id)?.botName ?? bot.name,
  }));
  const offline = new Set(all.data?.offline);
  const { roster } = useShell();
  const given = new Set(roster.rows.filter((row) => row.can.assign).map((row) => row.id));
  const available = known.filter((bot) => !offline.has(bot.id) && given.has(bot.id));
  const botOf = (id: string): Pick<Bot, "id" | "name" | "isDefault" | "hue"> =>
    known.find((bot) => bot.id === id) ?? { id, name: id, isDefault: false, hue: null };
  const rowBot = (id: string) => {
    const bot = botOf(id);
    return { name: bot.name, hue: hueForBot(bot) };
  };
  const pending = all.isPending || bots.isPending;
  const failed = all.isError || bots.isError;
  const routines = all.data?.routines ?? [];
  const any = routines.length > 0;
  const on = routines.filter((routine) => routine.status === "on").length;
  const count = t("routines.count", { count: routines.length });
  const onCount = t("routines.onCount", { count: on });
  const complete = all.isSuccess && !offline.size;
  const intro = wide
    ? complete
      ? `${t("routines.allIntro")} · ${count}, ${onCount}`
      : t("routines.allIntro")
    : complete
      ? `${count} · ${onCount}`
      : undefined;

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
  const narrowing =
    withRoutines.size > 1 || routines.length > SHORT ? (
      <div className="flex flex-wrap items-center gap-2">
        {routines.length > SHORT ? (
          <SearchField
            name="routine-search"
            label={t("routines.find.label")}
            value={query}
            onChange={setQuery}
            className="min-w-48 flex-1 compact:max-w-72"
          />
        ) : null}
        {withRoutines.size > 1 ? (
          <Select
            aria-label={t("routines.runs.botFilter")}
            name="routines-of"
            value={search.of ?? ""}
            // The open routine may be another Bot's, so the list opens its own first one.
            onValueChange={(of) =>
              onSearch({ of: of || undefined, bot: undefined, routine: undefined })
            }
            options={[
              { value: "", label: t("routines.runs.anyBot") },
              ...[...withRoutines].map((id) => ({ value: id, label: botOf(id).name })),
            ]}
            className="min-w-40 flex-1 compact:max-w-56"
          />
        ) : null}
      </div>
    ) : null;
  const noMatch = (
    <div id="routines-no-match" role="status" className="py-8 text-center">
      <p className="text-footnote text-pretty text-ink-2">{t("routines.find.noMatch")}</p>
      <Button
        className="mt-3"
        data-action="clear-routines"
        onClick={() => {
          setQuery("");
          onSearch({ of: undefined });
        }}
      >
        {t("routines.find.clear")}
      </Button>
    </div>
  );
  const add = t("routines.newRoutine");
  const views = (
    <Segmented
      look="view"
      legend={t("routines.calendar.views")}
      value={view}
      options={[
        ...(["list", "calendar", "runs"] as const).map((value) => ({
          value,
          label: t(`routines.calendar.${value}`),
          name: t(`routines.calendar.${value}`),
        })),
        ...(available.length
          ? [{ value: "ready" as const, label: t("readyJobs.open"), name: t("readyJobs.title") }]
          : []),
      ]}
      onChange={(next) => onSearch({ view: next === "list" ? undefined : next })}
      className={wide ? "shrink-0" : undefined}
    />
  );

  return (
    <Page
      // On a phone the page is one section of the Work tab, which names it.
      title={title}
      intro={intro}
      back={{ to: "/" }}
      width="wide"
      search={false}
      actions={
        wide ? null : (
          <div className="flex items-center gap-2">
            {any && view === "list" ? (
              <Link
                to="/routines"
                search={{ view: "calendar", of: search.of }}
                replace
                data-view="calendar"
                aria-label={t("routines.showOnCalendar")}
                title={t("routines.showOnCalendar")}
                className={iconButtonVariants({ variant: "raised" })}
              >
                <CalendarDays aria-hidden />
              </Link>
            ) : null}
            {available.length ? (
              <IconButton
                data-action="new-routine"
                variant="primary"
                label={add}
                onClick={() => setChoosing(true)}
              >
                <Plus strokeWidth={2} aria-hidden />
              </IconButton>
            ) : null}
          </div>
        )
      }
      aside={
        wide ? (
          <>
            {any ? views : null}
            {available.length ? (
              <MainAction
                data-action="new-routine"
                icon={<Plus aria-hidden />}
                onClick={() => setChoosing(true)}
              >
                {add}
              </MainAction>
            ) : null}
          </>
        ) : null
      }
    >
      {pending ? (
        <ListSkeleton rows={3} />
      ) : failed ? (
        <LoadError
          message={t("routines.loadError")}
          onRetry={() => {
            void all.refetch();
            void bots.refetch();
          }}
        />
      ) : (
        <div className="space-y-4">
          <RoutinesHeld list={all.data} />
          {view === "list" ? <ChatWaits /> : null}
          {view === "ready" && available.length ? (
            <div className="space-y-4">
              {wide || !any ? null : views}
              <p className="px-1 text-subhead text-pretty text-ink-2">{t("readyJobs.intro")}</p>
              <ReadyJobs onChoose={setJob} />
              <OwnRoutine bots={available} />
            </div>
          ) : !any && offline.size ? null : !any ? (
            <section className="pt-6 text-center">
              <h2 className="font-heading text-title">{t("routines.allEmptyTitle")}</h2>
              <p className="mx-auto mt-1 max-w-90 text-subhead text-ink-2">
                {t(
                  available.length || roster.canMake
                    ? "routines.allEmptyBody"
                    : "routines.allEmptyNone",
                )}
              </p>
              {available.length ? (
                <div className="mx-auto mt-6 max-w-160 space-y-4 text-start">
                  <ReadyJobs onChoose={setJob} />
                  <OwnRoutine bots={available} />
                </div>
              ) : null}
            </section>
          ) : view !== "list" ? (
            <div className="space-y-4">
              {wide ? null : views}
              {view === "runs" ? (
                <RunsList bots={known} />
              ) : (
                <>
                  {narrowing}
                  {shown.length === 0 ? (
                    noMatch
                  ) : (
                    <RoutineCalendar
                      routines={shown}
                      botOf={botOf}
                      span={search.span ?? "week"}
                      day={search.day ?? dayKey(Date.now())}
                      onMove={(to) => onSearch(to)}
                    />
                  )}
                </>
              )}
            </div>
          ) : shown.length === 0 ? (
            <>
              {narrowing}
              {noMatch}
            </>
          ) : split ? (
            <div className="grid grid-cols-[24rem_minmax(0,1fr)] items-start gap-4">
              {narrowing ? <div className="col-span-2">{narrowing}</div> : null}
              <RoutineList
                routines={shown}
                botOf={rowBot}
                showBot
                split
                current={open}
                link="all"
                of={search.of}
                toggle={toggle}
              />
              {open ? (
                <RoutinePane
                  key={routineKey(open.botId, open.id)}
                  routine={open}
                  named
                  onDeleted={() => onSearch({ bot: undefined, routine: undefined })}
                />
              ) : search.bot && offline.has(search.bot) ? null : (
                <EmptyState role="status">{t("routines.detail.gone")}</EmptyState>
              )}
            </div>
          ) : (
            <>
              {narrowing}
              <RoutineList
                routines={shown}
                botOf={rowBot}
                showBot
                split={false}
                link="page"
                toggle={toggle}
              />
            </>
          )}
        </div>
      )}
      <Sheet open={choosing} onOpenChange={setChoosing} title={t("routines.newFor")}>
        <Link
          to="/routines"
          search={{ view: "ready" }}
          data-action="ready-jobs"
          onClick={() => setChoosing(false)}
          className="card mb-4 flex min-h-14 items-center gap-3 px-4 py-2.5 hover:bg-fill-2"
        >
          <span className="min-w-0 flex-1">
            <span className="block text-body font-medium">{t("readyJobs.title")}</span>
            <span className="block text-footnote text-pretty text-ink-2">
              {t("readyJobs.intro")}
            </span>
          </span>
          <ChevronRight className="size-4 shrink-0 text-ink-3" aria-hidden />
        </Link>
        <BotChoices bots={available} />
      </Sheet>
      {job ? <JobSheet job={job.key} bots={job.bots} onClose={() => setJob(null)} /> : null}
    </Page>
  );
}

/** Below the ready jobs: the way to a routine in the person's own words. */
function OwnRoutine({ bots }: { bots: Bot[] }) {
  const { t } = useTranslation();
  const id = useId();
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="px-1 font-heading text-body font-medium compact:text-title">
        {t("readyJobs.own")}
      </h2>
      <p className="px-1 pb-2 text-footnote text-pretty text-ink-2">{t("readyJobs.ownIntro")}</p>
      <BotChoices bots={bots} />
    </section>
  );
}

/** Each Bot as a row that opens its routines with the new-routine sheet up. */
function BotChoices({ bots }: { bots: Bot[] }) {
  return (
    <ul className="card overflow-hidden">
      {bots.map((bot) => (
        <li key={bot.id} className="not-first:separator-t">
          <Link
            to="/bots/$botId/routines"
            params={{ botId: bot.id }}
            search={{ new: true }}
            className="flex min-h-14 items-center gap-3 px-4 py-2.5 hover:bg-fill-2"
          >
            <BotFace botId={bot.id} hue={hueForBot(bot)} size={40} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-body font-medium">{bot.name}</span>
              {bot.description ? (
                <span className="block truncate text-footnote text-ink-2">{bot.description}</span>
              ) : null}
            </span>
            <ChevronRight className="size-4 shrink-0 text-ink-3" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
