import { type useBringOver, useBroughtWords } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Notice } from "@novogent/ui-native/components/states";
import { CircleCheck } from "lucide-react-native";
import { View } from "react-native";

import { useRosterWords } from "@/components/roster/words";

/** What the newest import added, just now or on an earlier day, with the undo for all of it. */
export function LastImport({ over }: { over: ReturnType<typeof useBringOver> }) {
  const { t } = useTranslation();
  const words = useRosterWords();
  const what = useBroughtWords();
  const last = over.state.data?.last;
  const text =
    over.done ??
    (last
      ? t("bringOver.last", {
          when: words.time(last.at, Date.now()),
          what: what(last.counts),
        })
      : null);
  if (!text) return null;
  return (
    <View accessibilityLiveRegion="polite">
      <Notice
        icon={CircleCheck}
        action={
          <Button
            testID="bring-over-undo"
            size="sm"
            busy={over.undoing}
            disabled={over.keeping}
            onPress={() => over.undo()}
          >
            {t("bringOver.undo")}
          </Button>
        }
      >
        {text}
      </Notice>
    </View>
  );
}
