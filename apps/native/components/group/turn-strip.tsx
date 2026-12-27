import type { GroupHold } from "@novogent/api/schemas/groups";
import type { MemberTurn } from "@novogent/core";
import type { MemberView } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Icon } from "@novogent/ui-native/components/icon";
import { Menu, type MenuAction } from "@novogent/ui-native/components/select";
import { Text } from "@novogent/ui-native/components/text";
import {
  ChevronDown,
  CornerDownRight,
  SkipForward,
  Square,
  Undo2,
  VolumeX,
} from "lucide-react-native";
import { useState } from "react";
import { Pressable, ScrollView } from "react-native";

import { BotFace } from "@/components/bot-face";

/**
 * The Bots of the running round over the message box, the working ones first, each with what a
 * person can do about its turn alone while the others go on.
 */
export function TurnStrip({
  turns,
  members,
  onHold,
  onRelease,
  onTell,
}: {
  turns: readonly MemberTurn[];
  members: readonly MemberView[];
  onHold: (botId: string, hold: GroupHold) => void;
  onRelease: (botId: string, hold: "skip" | "quiet") => void;
  /** Turns the message box to this Bot's running turn. */
  onTell: (botId: string) => void;
}) {
  const { t } = useTranslation();
  const [asked, setAsked] = useState<string | null>(null);
  const shown = turns.flatMap((turn) => {
    const member = members.find((each) => each.id === turn.botId);
    return member ? [{ ...turn, member }] : [];
  });
  if (shown.length === 0) return null;
  const turn = shown.find(({ botId }) => botId === asked);
  const actions = (): MenuAction[] => {
    if (!turn) return [];
    const { botId, state, member } = turn;
    const { name } = member;
    if (member.elsewhere)
      return [
        {
          label: t("groups.turns.elsewhere", { name }),
          disabled: true,
          onPress: () => undefined,
        },
      ];
    return [
      ...(state === "working"
        ? [
            {
              label: t("groups.turns.tell", { name }),
              icon: CornerDownRight,
              onPress: () => onTell(botId),
            },
            {
              label: t("groups.turns.stop", { name }),
              icon: Square,
              onPress: () => onHold(botId, "stop"),
            },
          ]
        : []),
      ...(state === "waiting"
        ? [
            {
              label: t("groups.turns.skip", { name }),
              icon: SkipForward,
              onPress: () => onHold(botId, "skip"),
            },
          ]
        : []),
      ...(state === "skipping"
        ? [
            {
              label: t("groups.turns.unskip", { name }),
              icon: Undo2,
              onPress: () => onRelease(botId, "skip"),
            },
          ]
        : []),
      {
        label: t("groups.turns.quiet", { name }),
        icon: VolumeX,
        onPress: () => onHold(botId, "quiet"),
      },
    ];
  };
  return (
    <>
      <ScrollView
        horizontal
        testID="group-turns"
        accessibilityLabel={t("groups.turns.legend")}
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        style={{ flexGrow: 0 }}
        contentContainerStyle={{ gap: 6 }}
      >
        {shown.map(({ botId, state, member }) => {
          const words = t(`groups.turns.state.${state}`);
          return (
            <Pressable
              key={botId}
              testID={`turn-${botId}`}
              accessibilityRole="button"
              accessibilityLabel={t("groups.turns.menu", { name: member.name, state: words })}
              onPress={() => setAsked(botId)}
              className="min-h-11 flex-row items-center gap-2 rounded-full bg-elevated ps-2.5 pe-3 active:bg-fill-1"
            >
              <BotFace
                botId={botId}
                hue={member.hue}
                size={20}
                state={state === "working" ? "working" : "idle"}
              />
              <Text size="caption" strong>
                {member.name}
              </Text>
              <Text size="caption" tone="ink-2">
                {words}
              </Text>
              <Icon icon={ChevronDown} size={14} tone="ink-2" />
            </Pressable>
          );
        })}
      </ScrollView>
      <Menu
        open={turn !== undefined}
        onClose={() => setAsked(null)}
        title={turn?.member.name ?? ""}
        actions={actions()}
      />
    </>
  );
}
