import type { CarryOn } from "@novogent/api/schemas/carry-on";
import type { Reader } from "@novogent/core";
import { useCarryOn } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Notice } from "@novogent/ui-native/components/states";
import { Hourglass, RotateCw } from "lucide-react-native";
import { View } from "react-native";

import { LimitedRoutines } from "./limited-routines";

/**
 * A reply that stopped halfway and how it goes on: by itself at a time, or when a person says so.
 * It stands where the card of a failed reply does, and changes in place as the wait does.
 */
export function CarryCard({
  botId,
  topic,
  name,
  carry,
  reader,
  manages,
  onModel,
}: {
  botId: string;
  topic: string | null;
  name: string;
  carry: CarryOn;
  reader: Reader | null;
  manages: boolean;
  /** Opens the model picker, and calls back once another model was chosen. */
  onModel: (chosen: () => void) => void;
}) {
  const { t } = useTranslation();
  const { text, action, ending, byModel, decides, busy, goOn, end } = useCarryOn({
    botId,
    topic,
    name,
    carry,
    reader,
    manages,
  });
  const buttons = decides && (action || ending);
  return (
    <View testID={`carry-${carry.state}`} accessibilityLiveRegion="polite">
      <Notice
        icon={byModel ? Hourglass : RotateCw}
        action={
          buttons || byModel ? (
            <View className="gap-3 self-stretch">
              {buttons ? (
                <View className="flex-row flex-wrap gap-2">
                  {action ? (
                    <Button
                      size="sm"
                      variant="primary"
                      testID="go-on"
                      busy={busy}
                      onPress={() => goOn()}
                    >
                      {action}
                    </Button>
                  ) : null}
                  {manages && byModel ? (
                    <Button
                      size="sm"
                      testID="other-model"
                      disabled={busy}
                      onPress={() => onModel(() => goOn(true))}
                    >
                      {t("chat.carry.model")}
                    </Button>
                  ) : null}
                  {ending ? (
                    <Button size="sm" testID="end" disabled={busy} onPress={end}>
                      {ending}
                    </Button>
                  ) : null}
                </View>
              ) : null}
              {byModel ? <LimitedRoutines botId={botId} /> : null}
            </View>
          ) : undefined
        }
      >
        {text}
      </Notice>
    </View>
  );
}
