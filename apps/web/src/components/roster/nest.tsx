import { nestPlace, teamFold, type RosterLine, type RosterNest } from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";
import { hueForBot } from "@helpovi/tokens";
import { cn } from "@helpovi/ui/lib/utils";
import { ChevronRight } from "lucide-react";

import { BotFace } from "@/components/bot-face";
import { useShell } from "@/components/shell/shell-context";

import type { Density } from "./row";

// A Bot's team under its row: a rail from the lead's face, an elbow to each Bot, and the line that
// folds them. Faces shrink a step at each level, so two levels cost the names 38 px in the sidebar.

/** A row's face at each level under its team's first lead. */
const FACES = { roomy: [44, 36, 32], compact: [40, 32, 28] } as const;
/** The most faces a folded team's line shows. */
const SHOWN = 4;

export const RAIL = "pointer-events-none absolute w-0.5 bg-line-strong";
/** The sidebar's lines stand 2 px apart, the phone's touch. */
const OVER_GAP = { roomy: "top-0", compact: "-top-0.5" } as const;

type Place = ReturnType<typeof nestPlace>;

export const rowPlace = (density: Density, level = 0): Place => nestPlace(FACES[density], level);

/** The rails of the leads above a line that run on below it, over the gap to the line before too. */
export function NestRails({ nest, density }: { nest: RosterNest; density: Density }) {
  return nest.rails.map((on, level) =>
    on ? (
      <span
        key={level}
        aria-hidden
        className={cn(RAIL, "bottom-0", OVER_GAP[density])}
        style={{ insetInlineStart: rowPlace(density, level).rail - 1 }}
      />
    ) : null,
  );
}

/**
 * The turn from the lead's rail to the middle of a line. The rail's colour is translucent, so where
 * the rail runs on below, only the branch is drawn beside it and no pixel is painted twice.
 */
export function NestElbow({ nest, density }: { nest: RosterNest; density: Density }) {
  const { inset } = rowPlace(density, nest.level);
  if (nest.rails.at(-1))
    return (
      <span
        aria-hidden
        className="pointer-events-none absolute top-[calc(50%-1px)] h-0.5 w-1.5 bg-line-strong"
        style={{ insetInlineStart: inset - 7 }}
      />
    );
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute bottom-[calc(50%-1px)] w-2 rounded-es-md border-s-2 border-b-2 border-line-strong",
        OVER_GAP[density],
      )}
      style={{ insetInlineStart: inset - 9 }}
    />
  );
}

/**
 * The line between a lead and its team: how many Bots are in it, and a press that folds them away
 * for the person. Folded, it shows who is in it and whether anything there is new.
 */
export function TeamLine({
  line: { row, members, folded, unread, nest },
  density,
}: {
  line: Extract<RosterLine, { kind: "team" }>;
  density: Density;
}) {
  const { t } = useTranslation();
  const { layout } = useShell();
  const place = rowPlace(density, nest.level);
  const roomy = density === "roomy";
  const count = t("company.botCount", { count: members.length });
  return (
    <li className="relative">
      <NestRails nest={nest} density={density} />
      <NestElbow nest={nest} density={density} />
      <button
        type="button"
        data-roster-team={row.id}
        aria-expanded={!folded}
        aria-label={[
          t("company.autonomy.teamOf", { name: row.bot.name }),
          count,
          folded && unread > 0 ? t("sections.unread", { count: unread }) : null,
        ]
          .filter(Boolean)
          .join(", ")}
        onClick={() => layout.setFolded(teamFold(row.id), !folded)}
        className={cn(
          "flex items-center gap-2 rounded-lg ps-2 text-start text-caption font-medium text-ink-2 transition-colors duration-150 hover:bg-fill-1 hover:text-ink focus-visible:-outline-offset-2 active:bg-fill-2",
          roomy ? "min-h-11 pe-3" : "min-h-7 pe-2.5",
        )}
        style={{ marginInlineStart: place.inset, width: `calc(100% - ${place.inset}px)` }}
      >
        <span className="min-w-0 flex-1 truncate tabular-nums">{count}</span>
        {folded ? (
          <span aria-hidden className="flex flex-none animate-fade items-center gap-1.5">
            <span className="flex -space-x-1">
              {members.slice(0, SHOWN).map((each) => (
                <BotFace
                  key={each.id}
                  botId={each.id}
                  hue={hueForBot(each.bot)}
                  size={roomy ? 22 : 18}
                  state={each.face}
                />
              ))}
            </span>
            {members.length > SHOWN ? (
              <span className="tabular-nums">+{members.length - SHOWN}</span>
            ) : null}
            {unread > 0 ? <span className="size-2 rounded-full bg-accent" /> : null}
          </span>
        ) : null}
        <ChevronRight
          aria-hidden
          className={cn(
            "size-3.5 flex-none text-ink-3 transition-transform duration-200 ease-out motion-reduce:transition-none",
            !folded && "rotate-90 rtl:-rotate-90",
          )}
          strokeWidth={2.25}
        />
      </button>
    </li>
  );
}
