import type { SendCount } from "@novogent/api/schemas/send-trust";
import { useSendCountWords } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Text } from "@novogent/ui-native/components/text";
import { View } from "react-native";

import { useBotNames } from "@/components/company/rule-change";

/** What people did with each Bot's held messages, beside the setting that holds them. */
export function SendCounts({ counts }: { counts: readonly SendCount[] }) {
  const { t } = useTranslation();
  const words = useSendCountWords(useBotNames());
  if (counts.length === 0) return null;
  return (
    <View testID="send-counts" className="mt-2 gap-2 border-t border-line pt-3">
      <Text size="footnote" strong accessibilityRole="header">
        {t("company.policy.sends.counts.title")}
      </Text>
      {counts.map((each) => {
        const { bot, way, line, share } = words(each);
        return (
          <View
            key={`${each.botId}:${each.way}`}
            testID={`send-count-${each.botId}`}
            accessible
            className="flex-row items-baseline gap-3"
          >
            <View className="flex-1">
              <Text size="footnote">{`${bot} · ${way}`}</Text>
              <Text size="footnote" tone="ink-2">
                {line}
              </Text>
            </View>
            {share === null ? null : (
              <Text size="footnote" className="tabular-nums">
                {t("company.policy.sends.counts.share", { share })}
              </Text>
            )}
          </View>
        );
      })}
    </View>
  );
}
