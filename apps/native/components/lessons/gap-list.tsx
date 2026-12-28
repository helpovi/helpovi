import type { LessonGap } from "@helpovi/api/schemas/lessons";
import { useLessonGaps } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button, IconButton } from "@helpovi/ui-native/components/button";
import { ListGroup } from "@helpovi/ui-native/components/list";
import { Text } from "@helpovi/ui-native/components/text";
import { X } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { TeachSheet } from "./teach-sheet";

/** What the Bot did not know while it worked for the reader, each with the way to teach it. */
export function GapList({ botId, name }: { botId: string; name: string }) {
  const { t } = useTranslation();
  const { gaps, drop, dropping } = useLessonGaps(botId);
  // Kept while the sheet closes, so its words do not change on the way out.
  const [teaching, setTeaching] = useState<{ gap: LessonGap; open: boolean } | null>(null);
  return (
    <>
      {gaps.length > 0 ? (
        <ListGroup title={t("lessons.gaps.title", { name })} footer={t("lessons.gaps.hint")}>
          {gaps.map((gap, index) => (
            <View
              key={gap.id}
              testID={`gap-${gap.subject}`}
              className={`flex-row flex-wrap items-center gap-2 py-2.5 ps-4 pe-2 ${
                index > 0 ? "border-t border-line" : ""
              }`}
            >
              <View className="min-w-32 flex-1">
                <Text strong>{gap.subject}</Text>
                <Text size="footnote" tone="ink-2">
                  {gap.question}
                </Text>
                <Text size="caption" tone="ink-2">
                  {t("lessons.gaps.times", { count: gap.times })}
                </Text>
              </View>
              <Button size="sm" testID="teach-gap" onPress={() => setTeaching({ gap, open: true })}>
                {t("lessons.gaps.teach")}
              </Button>
              <IconButton
                testID="drop-gap"
                icon={X}
                label={t("lessons.gaps.drop", { subject: gap.subject })}
                disabled={dropping === gap.id}
                onPress={() => drop(gap.id)}
              />
            </View>
          ))}
        </ListGroup>
      ) : null}
      {teaching ? (
        <TeachSheet
          botId={botId}
          gap={teaching.gap}
          open={teaching.open}
          onOpenChange={(open) => setTeaching({ ...teaching, open })}
        />
      ) : null}
    </>
  );
}
