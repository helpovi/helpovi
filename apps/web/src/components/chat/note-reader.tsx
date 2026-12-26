import { writtenOut } from "@novogent/api/schemas/written-out";
import { readableName, splitSkillDocument } from "@novogent/core";
import { useSkillPage } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { buttonVariants, iconButtonVariants } from "@novogent/ui/components/button";
import { Link } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { useEffect, useRef } from "react";

import { useBotRights } from "@/components/bot-page/rights";
import { failureOf, LoadProblem } from "@/components/memory/load-state";
import { ListSkeleton } from "@/components/states";

import { Markdown } from "./markdown";
import type { PanelNote } from "./panel-run";

const iconButton = iconButtonVariants({ size: "sm" });

/** A line of the chat read in full inside the side panel, with the way back to the tab under it. */
export function NoteReader({
  botId,
  reading: { key, note },
  backLabel,
  onBack,
}: {
  botId: string;
  reading: PanelNote;
  backLabel: string;
  onBack: () => void;
}) {
  const { t } = useTranslation();
  const back = useRef<HTMLButtonElement>(null);
  useEffect(() => back.current?.focus(), [key]);
  return (
    <div data-panel-note={note.kind} className="flex flex-col gap-2 px-3 pt-1">
      <div className="flex items-center gap-1">
        <button
          ref={back}
          type="button"
          data-panel-back
          onClick={onBack}
          aria-label={backLabel}
          title={backLabel}
          className={iconButton}
        >
          <ChevronLeft aria-hidden strokeWidth={2} />
        </button>
      </div>
      <article aria-labelledby="note-title" className="space-y-4 px-1">
        <h2 id="note-title" className="font-heading text-title font-semibold text-balance">
          {note.kind === "learned"
            ? t("chat.learned")
            : note.count !== undefined
              ? t("chat.compactionCount", { count: note.count })
              : t("chat.compaction")}
        </h2>
        {note.kind === "learned" ? (
          <Learned botId={botId} note={note} />
        ) : (
          <div className="text-subhead break-words">
            <Markdown text={note.summary ?? ""} at={note.at} />
          </div>
        )}
      </article>
    </div>
  );
}

function Learned({
  botId,
  note,
}: {
  botId: string;
  note: Extract<PanelNote["note"], { kind: "learned" }>;
}) {
  const { t } = useTranslation();
  const { may } = useBotRights(botId);
  const facts = note.facts ?? (note.skills?.length ? [] : [note.text]);
  return (
    <>
      {facts.map((fact) => (
        <p key={fact} className="text-subhead whitespace-pre-wrap [overflow-wrap:anywhere]">
          {fact}
        </p>
      ))}
      {note.skills?.map((skill) =>
        may("manage") ? (
          <LearnedSkill key={skill} botId={botId} skill={skill} />
        ) : (
          <p key={skill} className="text-subhead font-medium">
            {readableName(skill)}
          </p>
        ),
      )}
      {facts.length > 0 && may("owner") ? (
        <Link
          to="/bots/$botId/memory"
          params={{ botId }}
          data-note-memory
          className={buttonVariants({ size: "sm" })}
        >
          {t("chat.above.memory.open")}
        </Link>
      ) : null}
    </>
  );
}

/** What a skill says now, under its name, which opens the skill's own page. */
function LearnedSkill({ botId, skill }: { botId: string; skill: string }) {
  const { t } = useTranslation();
  const { skills, skill: known, text } = useSkillPage(botId, skill);
  const title = readableName(skill);
  const problem = skills.error ?? text.error;
  // One removed since is known by its name alone.
  const gone = skills.isSuccess && !known;
  return (
    <section aria-label={title} data-note-skill={skill} className="space-y-2">
      <h3 className="text-subhead font-medium">
        {gone ? (
          title
        ) : (
          <Link
            to="/bots/$botId/abilities"
            params={{ botId }}
            search={{ skill }}
            className="underline decoration-line underline-offset-4 hover:decoration-current"
          >
            {title}
          </Link>
        )}
      </h3>
      {gone ? null : problem ? (
        <LoadProblem
          botId={botId}
          failure={failureOf(problem)}
          message={t("abilities.skill.loadFailed")}
          onRetry={() => void (skills.error ? skills.refetch() : text.refetch())}
        />
      ) : text.data ? (
        // The document is shown as text, never as markup: it may hold anything a Bot wrote.
        <div className="rounded-xl bg-sunken px-4 py-3 text-subhead whitespace-pre-wrap select-text [overflow-wrap:anywhere]">
          {writtenOut(splitSkillDocument(text.data.content).body)}
        </div>
      ) : (
        <ListSkeleton rows={4} />
      )}
    </section>
  );
}
