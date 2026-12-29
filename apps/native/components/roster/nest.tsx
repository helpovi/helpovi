import { nestPlace, teamFold, type RosterLine, type RosterNest } from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";
import { Icon } from "@helpovi/ui-native/components/icon";
import { Text } from "@helpovi/ui-native/components/text";
import { ChevronDown, ChevronRight } from "lucide-react-native";
import { Pressable, View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { useShell } from "@/components/shell/shell-context";

// A Bot's team under its row: a rail from the lead's face, an elbow to each Bot, and the button on
// the rail that folds them. Faces shrink a step at each level, so the names keep their room.

/** A row's face at each level under its team's first lead. */
const FACES = [44, 36, 32] as const;
/** The side of the button on the rail that folds a team. */
const FOLD = 20;
/** The most faces a folded team's line shows. */
const SHOWN = 4;

type Place = ReturnType<typeof nestPlace>;

export const rowPlace = (level = 0): Place => nestPlace(FACES, level);

/** The rails of the leads above a line that run on below it. */
export function NestRails({ nest }: { nest: RosterNest }) {
  return nest.rails.map((on, level) =>
    on ? (
      <View
        key={level}
        pointerEvents="none"
        className="absolute inset-y-0 w-0.5 bg-line-strong"
        style={{ start: rowPlace(level).rail - 1 }}
      />
    ) : null,
  );
}

/**
 * The turn from the lead's rail to the middle of a line. The rail's colour is translucent, so where
 * the rail runs on below, only the branch is drawn beside it and no pixel is painted twice.
 */
export function NestElbow({ nest }: { nest: RosterNest }) {
  const { inset } = rowPlace(nest.level);
  if (nest.rails.at(-1))
    return (
      <View
        pointerEvents="none"
        className="absolute top-1/2 -mt-px h-0.5 w-1.5 bg-line-strong"
        style={{ start: inset - 7 }}
      />
    );
  return (
    <View
      pointerEvents="none"
      className="absolute top-0 bottom-1/2 w-2 rounded-es-md border-s-2 border-b-2 border-line-strong"
      style={{ start: inset - 9 }}
    />
  );
}

/**
 * The button on a lead's rail that folds its team away for the person. Folded, the rail ends there
 * and the team's faces stand beside it, with a dot while anything there is new.
 */
export function TeamLine({
  line: { row, members, folded, unread, nest },
}: {
  line: Extract<RosterLine, { kind: "team" }>;
}) {
  const { t } = useTranslation();
  const { layout } = useShell();
  const { rail } = rowPlace(nest.level - 1);
  return (
    // 28 px of the list, 44 to touch: Android gives a press outside its parent to nobody, so the
    // line itself reaches over the rows beside it.
    <View pointerEvents="box-none" className="z-1 -my-2 h-11 flex-row">
      <View pointerEvents="none" className="absolute inset-x-0 inset-y-2">
        <NestRails nest={nest} />
        {nest.rails.at(-1) ? null : (
          <View
            className="absolute top-0 bottom-1/2 w-0.5 bg-line-strong"
            style={{ start: rail - 1 }}
          />
        )}
      </View>
      <Pressable
        testID={`team-${row.id}`}
        accessibilityRole="button"
        accessibilityState={{ expanded: !folded }}
        accessibilityLabel={[
          t("company.autonomy.teamOf", { name: row.bot.name }),
          folded ? t("company.botCount", { count: members.length }) : null,
          folded && unread > 0 ? t("sections.unread", { count: unread }) : null,
        ]
          .filter(Boolean)
          .join(", ")}
        onPress={() => layout.setFolded(teamFold(row.id), !folded)}
        className="h-11 flex-row items-center gap-2 px-3 active:opacity-60"
        style={{ marginStart: rail - FOLD / 2 - 12 }}
      >
        <View
          className="items-center justify-center rounded-full border border-line-strong bg-elevated"
          style={{ width: FOLD, height: FOLD }}
        >
          <Icon icon={folded ? ChevronRight : ChevronDown} size={12} tone="ink-2" />
        </View>
        {folded ? (
          <View className="flex-row items-center gap-1">
            {members.slice(0, SHOWN).map((each) => (
              <BotFace key={each.id} botId={each.id} size={22} state={each.face} />
            ))}
            {members.length > SHOWN ? (
              <Text size="caption" tone="ink-2">
                +{members.length - SHOWN}
              </Text>
            ) : null}
            {unread > 0 ? <View className="ms-1 size-2.5 rounded-full bg-accent" /> : null}
          </View>
        ) : null}
      </Pressable>
    </View>
  );
}
