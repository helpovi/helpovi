import { useLook, useRoutineWords } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

import { FoldedRows } from "@/components/for-you/notice-card";
import { openLink } from "@/lib/browser";
import { useSession } from "@/lib/session";

import { useBotNames } from "./rule-change";

/**
 * What the morning brief and the person's own look saw and did not raise, folded to how many: each
 * with the reason, where it lies and Raise it. While a look is on, who looks and the way to stop it.
 */
export function LeftOut() {
  const { t } = useTranslation();
  const { workspace } = useSession();
  const botName = useBotNames();
  const { moment } = useRoutineWords();
  const { look, leftOut, raise, raising, stop, stopping } = useLook();
  if (!look && leftOut.length === 0) return null;
  return (
    <View className="gap-1">
      {leftOut.length > 0 ? (
        <FoldedRows
          testID="left-out"
          label={t("readyJobs.leftOut.title", { count: leftOut.length })}
        >
          {leftOut.map(({ id, botId, title, reason, source, own, raised, at }) => (
            <View key={id} className="flex-row flex-wrap items-center gap-x-3 gap-y-1.5 px-4 py-3">
              <View className="min-w-50 flex-1">
                {source ? (
                  <Pressable
                    accessibilityRole="link"
                    accessibilityLabel={title}
                    hitSlop={{ top: 10, bottom: 4 }}
                    onPress={() => void openLink(source.link, workspace.origin)}
                  >
                    <Text size="subhead" strong className="underline">
                      {title}
                    </Text>
                  </Pressable>
                ) : (
                  <Text size="subhead" strong>
                    {title}
                  </Text>
                )}
                <Text size="footnote" tone="ink-2">
                  {reason}
                </Text>
                <Text size="footnote" tone="ink-2">
                  {[botName(botId), moment(at), ...(own ? [t("readyJobs.leftOut.own")] : [])].join(
                    " · ",
                  )}
                </Text>
              </View>
              {raised ? (
                <Text size="footnote" tone="ink-2" strong>
                  {t("readyJobs.leftOut.raisedMark")}
                </Text>
              ) : (
                <Button
                  testID="raise"
                  size="sm"
                  accessibilityLabel={t("readyJobs.leftOut.raiseThis", { title })}
                  busy={raising === id}
                  disabled={raising !== null}
                  onPress={() => raise(id)}
                >
                  {t("readyJobs.leftOut.raise")}
                </Button>
              )}
            </View>
          ))}
        </FoldedRows>
      ) : null}
      {look ? (
        <View testID="look" className="flex-row flex-wrap items-center gap-x-3 px-1">
          <Text size="footnote" tone="ink-2" className="shrink">
            {t("readyJobs.look.on", { bot: botName(look.botId) })}
          </Text>
          <Button testID="stop-look" size="sm" variant="quiet" busy={stopping} onPress={stop}>
            {t("readyJobs.look.stop")}
          </Button>
        </View>
      ) : null}
    </View>
  );
}
