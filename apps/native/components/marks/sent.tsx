import { type FileMark, type SentMark, sentMarkFile, type TimelineEntry } from "@novogent/core";
import { useApi, usePlaceText } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { Text } from "@novogent/ui-native/components/text";
import { useCallback, useContext, useEffect, useRef } from "react";
import { View } from "react-native";

import { SentMarkContext } from "./marking";

const nameOf = (path: string) => path.split(/[\\/]/).pop() || path;

/** Shows the place of a sent comment through `show`, in the file as the conversation last named it. */
export function useShowSentMark(
  entries: readonly TimelineEntry[],
  show: (mark: FileMark, sent: SentMark) => void,
): (sent: SentMark) => void {
  const { t } = useTranslation();
  const { tell } = useApi();
  // Read at the press, so a growing reply does not draw every message again.
  const latest = useRef(entries);
  useEffect(() => {
    latest.current = entries;
  }, [entries]);
  return useCallback(
    (sent) => {
      const mark = sentMarkFile(latest.current, sent);
      if (mark) show(mark, sent);
      else tell({ tone: "error", text: t("files.marks.notFound") });
    },
    [show, t, tell],
  );
}

const LOOK = "min-h-11 flex-row gap-2 rounded-xl bg-fill-1 px-2.5 py-2";

/** The comments on files a sent message carries, each opening its file at its place. */
export function SentMarks({ marks }: { marks: readonly SentMark[] }) {
  const { t } = useTranslation();
  const placeText = usePlaceText();
  const show = useContext(SentMarkContext);
  return (
    <View accessibilityLabel={t("files.marks.sent")} className="gap-1.5">
      {marks.map((mark) => {
        const name = nameOf(mark.path);
        const place = placeText(mark.place);
        const said = (
          <>
            <View className="size-5 items-center justify-center rounded-full bg-fill-2">
              <Text size="caption" strong maxFontSizeMultiplier={1.2}>
                {String(mark.number)}
              </Text>
            </View>
            <View className="flex-1 gap-1">
              <Text size="footnote" tone="ink-2" numberOfLines={2}>
                {`${name} ${place}`}
              </Text>
              {mark.words ? (
                <View className="border-s-2 border-line-strong ps-2">
                  <Text size="footnote" tone="ink-2" numberOfLines={2}>
                    {mark.words}
                  </Text>
                </View>
              ) : null}
              {mark.note ? <Text>{mark.note}</Text> : null}
            </View>
          </>
        );
        if (!show)
          return (
            <View key={mark.number} testID={`sent-mark-${mark.number}`} className={LOOK}>
              {said}
            </View>
          );
        const opens = t("files.marks.open", { number: mark.number, name, place });
        return (
          <Pressable
            key={mark.number}
            testID={`sent-mark-${mark.number}`}
            accessibilityRole="button"
            accessibilityLabel={[opens, mark.words, mark.note].filter(Boolean).join(", ")}
            onPress={() => show(mark)}
            className={`${LOOK} active:opacity-70`}
          >
            {said}
          </Pressable>
        );
      })}
    </View>
  );
}
