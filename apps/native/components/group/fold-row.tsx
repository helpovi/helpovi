import type { RoomRow } from "@novogent/core";
import { type MemberView, useJoinNames } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Icon } from "@novogent/ui-native/components/icon";
import { Text } from "@novogent/ui-native/components/text";
import { ChevronDown, ChevronUp } from "lucide-react-native";
import { type ReactNode, useState } from "react";
import { Pressable, View } from "react-native";

import { QuietNote } from "@/components/chat/notes";

import { FaceRow } from "./faces";

type Fold = Extract<RoomRow, { kind: "fold" }>;

function useNames(members: readonly MemberView[]) {
  const { t } = useTranslation();
  const join = useJoinNames();
  return (ids: readonly string[]) =>
    join(
      ids.map(
        (id) => members.find((member) => member.id === id)?.name ?? t("groups.notes.someone"),
      ),
    );
}

/** What Bots said to each other in a finished round, in one row that opens in its place. */
export function FoldRow({
  fold,
  members,
  children,
}: {
  fold: Fold;
  members: readonly MemberView[];
  children: ReactNode;
}) {
  const { t } = useTranslation();
  const names = useNames(members);
  const [open, setOpen] = useState(false);
  return (
    <View>
      <Pressable
        testID="fold-row"
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(!open)}
        className="min-h-11 flex-row items-center gap-2.5 rounded-xl bg-fill-1 px-3 py-2 active:bg-fill-2"
      >
        <FaceRow
          size={22}
          faces={fold.botIds.map((id) => ({
            id,
            hue: members.find((member) => member.id === id)?.hue ?? 0,
          }))}
        />
        <Text size="footnote" tone="ink-2" className="min-w-0 flex-1">
          {t("groups.notes.folded", { names: names(fold.botIds), count: fold.count })}
        </Text>
        <Icon icon={open ? ChevronUp : ChevronDown} size={16} tone="ink-2" />
      </Pressable>
      {open ? <View className="gap-6 pt-6">{children}</View> : null}
    </View>
  );
}

/** The Bots that read a round and said nothing in it. */
export function QuietLine({
  botIds,
  members,
}: {
  botIds: readonly string[];
  members: readonly MemberView[];
}) {
  const { t } = useTranslation();
  const names = useNames(members);
  return (
    <QuietNote>{t("groups.notes.quiet", { names: names(botIds), count: botIds.length })}</QuietNote>
  );
}
