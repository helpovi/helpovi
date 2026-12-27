import { waitMaxMs, type Wait } from "@novogent/api/schemas/waits";
import { useChatWaits } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Notice } from "@novogent/ui-native/components/states";
import { CircleAlert, Clock, Hourglass } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { PickMoment } from "@/components/for-you/later-menu";

/**
 * What the Bot waits for in this chat, or when it comes back: each with its time, which whoever
 * asked for it can move, and a way to end it. It leaves by itself when the Bot goes on.
 */
export function WaitCards({
  botId,
  topic,
  name,
}: {
  botId: string;
  topic: string | null;
  name: string;
}) {
  const { t } = useTranslation();
  const { waits, move, cancel, bringBack, busy } = useChatWaits({ botId, topic, name });
  const [moving, setMoving] = useState<Pick<Wait, "id" | "kind"> | null>(null);
  if (waits.length === 0) return null;
  const hint = t(moving?.kind === "time" ? "chat.waits.hintTime" : "chat.waits.hint");
  return (
    <View accessibilityLabel={t("chat.waits.list", { name })} className="gap-3">
      {waits.map((wait) => (
        <View key={wait.id} testID={`wait-${wait.state}`}>
          <Notice
            icon={
              wait.state === "failed" || wait.state === "missed"
                ? CircleAlert
                : wait.kind === "time"
                  ? Clock
                  : Hourglass
            }
            action={
              wait.mine && wait.state !== "due" ? (
                <View className="flex-row flex-wrap gap-2">
                  {wait.kind === "time" && wait.state !== "written" ? (
                    <Button
                      size="sm"
                      testID="bring-back"
                      disabled={busy === wait.id}
                      onPress={() => bringBack(wait)}
                    >
                      {t("chat.waits.now")}
                    </Button>
                  ) : null}
                  {wait.state === "waiting" ? (
                    <Button
                      size="sm"
                      testID="change-wait"
                      disabled={busy === wait.id}
                      onPress={() => setMoving(wait)}
                    >
                      {t("chat.waits.change")}
                    </Button>
                  ) : null}
                  <Button
                    size="sm"
                    testID="cancel-wait"
                    disabled={busy === wait.id}
                    onPress={() => cancel(wait)}
                  >
                    {t(wait.state === "waiting" ? "chat.waits.cancel" : "chat.waits.close")}
                  </Button>
                </View>
              ) : undefined
            }
          >
            {wait.text}
          </Notice>
        </View>
      ))}
      {moving ? (
        <PickMoment
          closes={Date.now() + waitMaxMs(moving.kind)}
          words={{
            title: t(moving.kind === "time" ? "chat.waits.pickTime" : "chat.waits.pickTitle"),
            save: t("chat.waits.save"),
            hint,
            tooLate: hint,
          }}
          onClose={() => setMoving(null)}
          onPick={(until) => move({ id: moving.id, until })}
        />
      ) : null}
    </View>
  );
}
