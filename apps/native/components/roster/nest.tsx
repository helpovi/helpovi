import { nestPlace, teamFold, type RosterLine, type RosterNest } from "@helpovi/core";
import { useTranslation } from "@helpovi/i18n";
import { Icon } from "@helpovi/ui-native/components/icon";
import { Text } from "@helpovi/ui-native/components/text";
import { ChevronDown, ChevronRight } from "lucide-react-native";
import { Pressable, View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { useShell } from "@/components/shell/shell-context";

// A Bot's team under its row: a rail from the lead's face, an elbow to each Bot, and the line that
// folds them. Faces shrink a step at each level, so the names keep their room.

/** A row's face at each level under its team's first lead. */
const FACES = [44, 36, 32] as const;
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
 * The line between a lead and its team: how many Bots are in it, and a press that folds them away
 * for the person. Folded, it shows who is in it and whether anything there is new.
 */
export function TeamLine({
  line: { row, members, folded, unread, nest },
}: {
  line: Extract<RosterLine, { kind: "team" }>;
}) {
  const { t } = useTranslation();
  const { layout } = useShell();
  const place = rowPlace(nest.level);
  const count = t("company.botCount", { count: members.length });
  return (
    <View>
      <NestRails nest={nest} />
      <NestElbow nest={nest} />
      <Pressable
        testID={`team-${row.id}`}
        accessibilityRole="button"
        accessibilityState={{ expanded: !folded }}
        accessibilityLabel={[
          t("company.autonomy.teamOf", { name: row.bot.name }),
          count,
          folded && unread > 0 ? t("sections.unread", { count: unread }) : null,
        ]
          .filter(Boolean)
          .join(", ")}
        onPress={() => layout.setFolded(teamFold(row.id), !folded)}
        className="min-h-11 flex-row items-center gap-2 rounded-lg ps-2 pe-3 active:bg-fill-1"
        style={{ marginStart: place.inset }}
      >
        <Text size="caption" tone="ink-2" strong numberOfLines={1} className="flex-1 tabular-nums">
          {count}
        </Text>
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
        <Icon icon={folded ? ChevronRight : ChevronDown} size={14} tone="ink-3" />
      </Pressable>
    </View>
  );
}
