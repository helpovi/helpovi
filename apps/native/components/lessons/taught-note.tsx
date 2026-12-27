import { useSourceWords, useTaught } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Card } from "@novogent/ui-native/components/list";
import { Text } from "@novogent/ui-native/components/text";
import { RefreshCw } from "lucide-react-native";
import { View } from "react-native";

import { useFormat } from "@/components/settings/format";

import { noMark, openChat } from "./teach-sheet";

/**
 * Where a skill or a rule comes from: the file or the page, the day and its sentence, with the way
 * to have it read again; nothing for one nobody taught.
 */
export function TaughtNote({ of }: { of: Parameters<typeof useTaught>[0]["of"] }) {
  const { t } = useTranslation();
  const format = useFormat();
  const words = useSourceWords();
  const { taught, again, starting } = useTaught({ of, mark: noMark, open: openChat });
  if (!taught) return null;
  return (
    <View testID={taught.changedSince ? "taught-changed" : "taught-same"}>
      <Card className="gap-2 p-4">
        <Text size="footnote" tone="ink-2" strong accessibilityRole="header">
          {t("lessons.taught.title")}
        </Text>
        <Text size="subhead">
          {t("lessons.taught.from", {
            sources: words(taught.sources, { own: false }),
            day: format.day(new Date(taught.at)),
          })}
        </Text>
        {taught.quote ? (
          <View className="border-s-2 border-line-strong ps-3">
            <Text size="footnote" tone="ink-2">
              {taught.quote}
            </Text>
          </View>
        ) : null}
        {taught.changedSince ? <Text size="footnote">{t("lessons.taught.changed")}</Text> : null}
        {taught.again ? (
          <View className="flex-row">
            <Button
              testID="read-again"
              size="sm"
              variant={taught.changedSince ? "primary" : "secondary"}
              icon={RefreshCw}
              busy={starting}
              onPress={again}
            >
              {t("lessons.taught.again")}
            </Button>
          </View>
        ) : null}
      </Card>
    </View>
  );
}
