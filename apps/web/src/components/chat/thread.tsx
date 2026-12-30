import { bySomeoneElse, timeHeader, type Reader, type TimelineEntry } from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui/components/button";
import {
  AlarmClock,
  Brain,
  FoldVertical,
  Footprints,
  Hourglass,
  ListTree,
  Play,
  SquarePen,
  SquareTerminal,
  Undo2,
  Users,
} from "lucide-react";
import { memo } from "react";

import { DecisionMadeLine } from "@/components/company/decisions";

import { HelpersBack } from "./helpers";
import { MailCameLine } from "./mail-came";
import { UserMessage } from "./message";
import { withNewLine } from "./new-line";
import { FailedLine, StoppedLine } from "./notes";
import { type PanelNote, usePanelRun } from "./panel-run";
import { RestoreLine } from "./restore";
import { RoutineResult } from "./routine-result";
import { OfferAnswerLine } from "./offer-card";
import { ScanEndLine } from "./scan-card";
import { SecretAnswerLine } from "./secret-card";
import { BotSpeaker, usePeoplePictures, useReaderMark } from "./speaker";
import { TakeMark } from "./taking";
import { BoardEvents, TeammateMessage } from "./teammate";
import { finishedReply, TurnView, type TurnContext } from "./turn";

type User = Extract<TimelineEntry, { kind: "user" }>;

/** Who wrote a message, as a run of messages is told apart: the reader, or the other's id or name. */
function writerKey(entry: TimelineEntry | undefined, reader: Reader | null): string | null {
  if (entry?.kind !== "user") return null;
  if (!bySomeoneElse(entry.author, reader)) return "reader";
  return entry.author?.id ?? entry.author?.name ?? "someone";
}

const NOTE_LINE =
  "flex max-w-full min-w-0 items-center gap-2 rounded-full px-3 py-1 text-footnote text-ink-2";

/** One quiet line that opens in the side panel: what the Bot learned, or a summary of the chat. */
function NoteLine({ note }: { note: PanelNote["note"] }) {
  const { t } = useTranslation();
  const open = usePanelRun();
  const learned = note.kind === "learned";
  const words = learned ? (
    <>
      <Brain aria-hidden className="size-3.5 flex-none text-accent" />
      <span className="flex-none font-medium">{t("chat.learned")}</span>
      <span className="min-w-0 truncate" title={note.text}>
        {note.text}
      </span>
    </>
  ) : (
    <>
      <FoldVertical aria-hidden className="size-3.5 flex-none" />
      <span className="min-w-0 truncate">
        {note.count !== undefined
          ? t("chat.compactionCount", { count: note.count })
          : t("chat.compaction")}
      </span>
    </>
  );
  const mark = learned ? { "data-learned": "" } : { "data-compaction": "" };
  return (
    <p className="flex justify-center">
      {open && (learned || note.summary) ? (
        <button
          type="button"
          {...mark}
          onClick={() => open({ key: note.id, note })}
          className={`${NOTE_LINE} cursor-pointer transition-colors duration-100 hover:bg-fill-1 hover:text-ink pointer-coarse:min-h-11`}
        >
          {words}
        </button>
      ) : (
        <span {...mark} className={NOTE_LINE}>
          {words}
        </span>
      )}
    </p>
  );
}

/** Where a person started the chat afresh: the Bot reads on from here. */
function FreshLine({ name }: { name: string }) {
  const { t } = useTranslation();
  return (
    <p data-fresh className="flex justify-center">
      <span className={NOTE_LINE}>
        <SquarePen aria-hidden className="size-3.5 flex-none" />
        <span className="min-w-0 text-pretty">{t("chat.fresh.line", { name })}</span>
      </span>
    </p>
  );
}

/** Whether a Bot's reply in the run of replies that starts at `at` is still being written. */
function liveRun(entries: TimelineEntry[], at: number): boolean {
  for (let index = at; index < entries.length; index++) {
    const entry = entries[index];
    if (entry?.kind !== "turn") return false;
    if (entry.live) return true;
  }
  return false;
}

export interface ThreadProps {
  entries: TimelineEntry[];
  ctx: TurnContext;
  /** The newest stored message of the person, the one that can be edited. */
  editableRow: number | null;
  /** The person reading: another person's message shows their name and cannot be edited. */
  reader: Reader | null;
  /** While a message is edited: entries after it dim, as the edit would drop them. */
  editingRow: number | null;
  onEdit: (entry: User) => void;
  onRetry: (pendingId: string) => void;
  onTakeBack: (pendingId: string) => void;
  /** Edits a queued message of the reader, or sends it into the reply now. */
  onQueued: (pendingId: string, change: "edit" | "now") => void;
  /** Entries before this index are not drawn (a long chat draws a window near its end). */
  from: number;
  /** The entry that came first since the reader last had the chat open; null for none. */
  firstNew: string | null;
  /** More is above: entries outside the window, or older pages. */
  hasEarlier: boolean;
  loadingEarlier: boolean;
  onEarlier: () => void;
  /** Ids of the person's messages said on a call. */
  spoken?: Set<string>;
}

/**
 * The conversation, oldest first: time headers, the person's messages, teammates' messages, what
 * woke the Bot, routine results as cards (with the Bot's review inside), and the Bot's turns. A run of one speaker's messages opens with their name and face,
 * as in a group.
 */
export const Thread = memo(function Thread({
  entries,
  ctx,
  editableRow,
  reader,
  editingRow,
  onEdit,
  onRetry,
  onTakeBack,
  onQueued,
  from,
  firstNew,
  hasEarlier,
  loadingEarlier,
  onEarlier,
  spoken,
}: ThreadProps) {
  const { t, i18n } = useTranslation();
  const editingAt =
    editingRow === null
      ? -1
      : entries.findIndex((entry) => entry.kind === "user" && entry.rowId === editingRow);
  const now = Date.now();
  const self = useReaderMark();
  const pictures = usePeoplePictures(
    entries.some((entry) => entry.kind === "user" && bySomeoneElse(entry.author, reader)),
  );
  const latestReply = entries.findLast(
    (entry) => entry.kind === "turn" && finishedReply(entry),
  )?.id;
  return (
    <div className="flex flex-col gap-6">
      {hasEarlier ? (
        <Button onClick={onEarlier} busy={loadingEarlier} className="mx-auto">
          {loadingEarlier ? t("chat.loadingEarlier") : t("chat.earlier")}
        </Button>
      ) : null}
      {withNewLine(entries.slice(from), firstNew, (entry, offset) => {
        const index = from + offset;
        const dimmed = editingAt !== -1 && index > editingAt;
        const before = index > from ? entries[index - 1] : undefined;
        switch (entry.kind) {
          case "time": {
            const { day, time } = timeHeader(entry.at, now, i18n.language, {
              today: t("chat.today"),
              yesterday: t("chat.yesterday"),
            });
            return (
              <p key={entry.id} className="text-center text-caption text-ink-2">
                <span className="font-semibold">{day}</span> {time}
              </p>
            );
          }
          case "user": {
            const other = bySomeoneElse(entry.author, reader);
            const opens = writerKey(before, reader) !== writerKey(entry, reader);
            const writer = other
              ? {
                  name: entry.author?.name ?? "",
                  picture: (entry.author?.id && pictures.get(entry.author.id)) || null,
                }
              : { name: self.name || reader?.name || "", picture: self.picture };
            return (
              <TakeMark key={entry.id} id={entry.id}>
                <UserMessage
                  entry={entry}
                  botId={ctx.botId}
                  botName={ctx.botName}
                  {...(opens ? { writer } : {})}
                  other={other}
                  editable={
                    !other && !entry.pending && entry.rowId !== null && entry.rowId === editableRow
                  }
                  dimmed={dimmed}
                  onEdit={onEdit}
                  onRetry={onRetry}
                  onTakeBack={onTakeBack}
                  onQueued={onQueued}
                  spoken={spoken?.has(entry.id) ?? false}
                />
              </TakeMark>
            );
          }
          case "teammate":
            return <TeammateMessage key={entry.id} entry={entry} dimmed={dimmed} />;
          case "wake":
            if (entry.origin === "board")
              return <BoardEvents key={entry.id} entry={entry} dimmed={dimmed} />;
            if (entry.origin === "decision" && entry.decision)
              return (
                <div key={entry.id} className={dimmed ? "opacity-40" : undefined}>
                  <DecisionMadeLine decisionId={entry.decision} />
                </div>
              );
            if (entry.origin === "secret")
              return entry.secret ? (
                <SecretAnswerLine
                  key={entry.id}
                  answer={entry.secret}
                  by={entry.by?.name}
                  dimmed={dimmed}
                />
              ) : null;
            if (entry.origin === "scan")
              return entry.scan ? (
                <ScanEndLine key={entry.id} end={entry.scan} by={entry.by?.name} dimmed={dimmed} />
              ) : null;
            if (entry.origin === "settings")
              return entry.offer ? (
                <OfferAnswerLine
                  key={entry.id}
                  answer={entry.offer}
                  by={entry.by?.name}
                  dimmed={dimmed}
                />
              ) : null;
            if (entry.origin === "helpers" && entry.helpers?.length)
              return (
                <HelpersBack
                  key={entry.id}
                  botId={ctx.botId}
                  topic={ctx.topic ?? null}
                  botName={ctx.botName}
                  helpers={entry.helpers}
                  dimmed={dimmed}
                />
              );
            if (entry.mail)
              return <MailCameLine key={entry.id} mail={entry.mail} dimmed={dimmed} />;
            return (
              <p
                key={entry.id}
                className={`flex items-center justify-center gap-2 text-footnote text-ink-2 ${dimmed ? "opacity-40" : ""}`}
              >
                {entry.origin === "helpers" ? (
                  <Users aria-hidden className="size-3.5" />
                ) : entry.origin === "command" ? (
                  <SquareTerminal aria-hidden className="size-3.5" />
                ) : entry.origin === "routine" ? (
                  <AlarmClock aria-hidden className="size-3.5" />
                ) : entry.origin === "wait" ? (
                  <Hourglass aria-hidden className="size-3.5" />
                ) : entry.origin === "plan" ? (
                  <ListTree aria-hidden className="size-3.5" />
                ) : entry.origin === "carry" ? (
                  <Play aria-hidden className="size-3.5" />
                ) : entry.origin === "steps" ? (
                  <Footprints aria-hidden className="size-3.5" />
                ) : (
                  <Undo2 aria-hidden className="size-3.5" />
                )}
                <span className="min-w-0 truncate" data-wake={entry.origin}>
                  {entry.origin === "routine" && entry.routine
                    ? t("chat.wake.routineNamed", { name: entry.routine })
                    : entry.wait
                      ? t(`chat.waits.end.${entry.wait.outcome}`, { label: entry.wait.label })
                      : entry.plan
                        ? t("chat.wake.planNamed", { ...entry.plan })
                        : entry.carried === "announced" || entry.carried === "unfinished"
                          ? t(`chat.wake.${entry.carried}`)
                          : t(`chat.wake.${entry.origin}`)}
                </span>
              </p>
            );
          case "routine": {
            const next = entries[index + 1];
            const review = entry.reviewed && next?.kind === "turn" ? next : undefined;
            return (
              <RoutineResult
                key={entry.id}
                entry={entry}
                review={review}
                ctx={ctx}
                latest={review !== undefined && review.id === latestReply}
                dimmed={dimmed}
              />
            );
          }
          case "learned":
          case "compaction":
            return <NoteLine key={entry.id} note={entry} />;
          case "fresh":
            return <FreshLine key={entry.id} name={ctx.botName} />;
          case "stopped":
            return <StoppedLine key={entry.id} />;
          case "failed":
            return <FailedLine key={entry.id} name={ctx.botName} failure={entry.failure} />;
          case "restore":
            return <RestoreLine key={entry.id} restore={entry.restore} />;
          case "turn":
            // A review of a routine's result is drawn inside the result's card.
            if (before?.kind === "routine" && before.reviewed) return null;
            return (
              <TakeMark key={entry.id} id={entry.id}>
                <div
                  className={`flex flex-col gap-3 transition-opacity ${dimmed ? "opacity-40" : ""}`}
                >
                  {before?.kind === "turn" ? null : (
                    <BotSpeaker
                      botId={ctx.botId}
                      hue={ctx.hue}
                      name={ctx.botName}
                      live={liveRun(entries, index)}
                      at={entry.startedAt}
                    />
                  )}
                  <TurnView turn={entry} ctx={ctx} latest={entry.id === latestReply} />
                </div>
              </TakeMark>
            );
        }
      })}
    </div>
  );
});

export type { TurnContext };
