import { useTranslation } from "@helpovi/i18n";
import type { ReactNode } from "react";
import { View } from "react-native";

import { Folded } from "./notice-card";

/**
 * What Helpovi proposes or only tells, and nobody waits on: folded to how many there are, and left
 * out of the count on the tab. Nothing while there is none.
 */
export function Suggestions({ count, children }: { count: number; children: ReactNode }) {
  const { t } = useTranslation();
  if (count === 0) return null;
  return (
    <Folded testID="suggestions" label={t("shell.forYou.suggestions", { count })}>
      <View className="gap-4">{children}</View>
    </Folded>
  );
}
