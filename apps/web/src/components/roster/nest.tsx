import { nestPlace, teamFold, type RosterLine, type RosterNest } from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";
import { hueForBot } from "@helpovi/tokens";
import { cn } from "@helpovi/ui/lib/utils";
import { ChevronRight } from "lucide-react";

import { BotFace } from "@/components/bot-face";
import { useShell } from "@/components/shell/shell-context";

import type { Density } from "./row";

// A Bot's team under its row: a rail from the lead's face, an elbow to each Bot, and the button on
// the rail that folds them. Faces shrink a step at each level, so two levels cost the names 38 px
// in the sidebar.

/** A row's face at each level under its team's first lead. */
const FACES = { roomy: [44, 36, 32], compact: [40, 32, 28] } as const;
/** The side of the button on the rail that folds a team. */
const FOLD = { roomy: 20, compact: 18 } as const;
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
 * The button on a lead's rail that folds its team away for the person. Folded, the rail ends there
 * and the team's faces stand beside it, with a dot while anything there is new.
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
  const roomy = density === "roomy";
  const { rail } = rowPlace(density, nest.level - 1);
  return (
    // Above the next row, so that the button's touch area is not under it.
    <li className="relative z-1">
      <NestRails nest={nest} density={density} />
      {nest.rails.at(-1) ? null : (
        <span
          aria-hidden
          className={cn(RAIL, "bottom-1/2", OVER_GAP[density])}
          style={{ insetInlineStart: rail - 1 }}
        />
      )}
      <button
        type="button"
        data-roster-team={row.id}
        aria-expanded={!folded}
        aria-label={[
          t("company.autonomy.teamOf", { name: row.bot.name }),
          folded ? t("company.botCount", { count: members.length }) : null,
          folded && unread > 0 ? t("sections.unread", { count: unread }) : null,
        ]
          .filter(Boolean)
          .join(", ")}
        onClick={() => layout.setFolded(teamFold(row.id), !folded)}
        className={cn(
          "group/fold relative flex items-center gap-2 rounded-full text-caption font-medium text-ink-2",
          roomy ? "h-7 before:absolute before:-inset-x-3 before:-inset-y-2" : "h-6 min-w-6",
        )}
        style={{ marginInlineStart: rail - FOLD[density] / 2 }}
      >
        <span
          aria-hidden
          className="relative grid flex-none place-items-center rounded-full bg-elevated ring-1 ring-line-strong transition-colors duration-150 group-hover/fold:bg-elevated-hover group-hover/fold:text-ink"
          style={{ width: FOLD[density], height: FOLD[density] }}
        >
          <ChevronRight
            className={cn(
              "size-3 transition-transform duration-200 ease-out motion-reduce:transition-none",
              !folded && "rotate-90 rtl:-rotate-90",
            )}
            strokeWidth={2.25}
          />
        </span>
        {folded ? (
          <span aria-hidden className="relative flex flex-none animate-fade items-center gap-1.5">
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
      </button>
    </li>
  );
}
