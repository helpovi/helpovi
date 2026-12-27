import type { PagePart, Pointing } from "@novogent/core";
import { usePartName } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Text } from "@novogent/ui-native/components/text";
import { MessageSquarePlus, Minus, MousePointerClick, Plus, X } from "lucide-react-native";
import { useContext } from "react";
import { View } from "react-native";

import { type FileMarks, MarkingContext } from "./marking";

/**
 * "Point at something", outside the page it is for: pressing it lets the person choose a part of the
 * page, a second press ends that. Shown only where a message takes comments.
 */
export function PointButton({
  pointing: { mode, start, stop },
  look = "pill",
}: {
  pointing: Pointing;
  /** `bar` for the round controls at a page's end, `row` for those in a panel's header. */
  look?: "pill" | "bar" | "row";
}) {
  const { t } = useTranslation();
  const marking = useContext(MarkingContext);
  if (!marking) return null;
  const on = mode !== "off";
  const shared = {
    testID: "point",
    icon: MousePointerClick,
    accessibilityState: { selected: on },
    accessibilityHint: t("files.point.hint"),
    onPress: on ? stop : start,
  };
  if (look === "pill")
    return (
      <Button {...shared} variant={on ? "primary" : "secondary"}>
        {t("files.point.button")}
      </Button>
    );
  return (
    <IconButton
      {...shared}
      label={t("files.point.button")}
      variant={on ? "primary" : look === "bar" ? "raised" : "quiet"}
    />
  );
}

/**
 * The line beside a page while the person points at it: what to do, then the part they chose with its
 * own words, the way to a larger or smaller one, and the press that opens a comment on it. The page
 * can claim any part, so only that press makes one.
 */
export function PointBar({ pointing, marks }: { pointing: Pointing; marks: FileMarks | null }) {
  const { mode, part, stop, move } = pointing;
  const { t } = useTranslation();
  const partName = usePartName();
  if (!marks || mode === "off") return null;
  const say = ({ selector, role, words }: PagePart) => {
    if (marks.add(words, { kind: "part", selector, role, said: words !== "" })) stop();
  };
  return (
    <View
      testID={`pointing-${mode}`}
      accessibilityLabel={t("files.point.button")}
      className="mb-3 gap-2 rounded-xl bg-fill-1 py-2 ps-4 pe-1"
    >
      <View className="flex-row items-center gap-2">
        <View accessibilityLiveRegion="polite" className="flex-1">
          {mode === "on" && part ? (
            <>
              <Text testID="pointed" size="footnote" strong>
                {partName(part.role)}
              </Text>
              {part.words ? (
                <Text size="footnote" tone="ink-2" numberOfLines={2}>
                  {part.words}
                </Text>
              ) : null}
            </>
          ) : (
            <Text size="footnote" tone="ink-2">
              {t(
                mode === "asking"
                  ? "files.point.asking"
                  : mode === "silent"
                    ? "files.point.silent"
                    : "files.point.help",
              )}
            </Text>
          )}
        </View>
        <IconButton testID="point-stop" icon={X} label={t("files.point.stop")} onPress={stop} />
      </View>
      {mode === "on" && part ? (
        <View className="flex-row flex-wrap gap-2 pe-3">
          <Button
            testID="point-smaller"
            icon={Minus}
            accessibilityHint={t("files.point.smallerHint")}
            onPress={() => move("smaller")}
          >
            {t("files.point.smaller")}
          </Button>
          <Button
            testID="point-larger"
            icon={Plus}
            accessibilityHint={t("files.point.largerHint")}
            onPress={() => move("larger")}
          >
            {t("files.point.larger")}
          </Button>
          <Button
            testID="point-comment"
            variant="primary"
            icon={MessageSquarePlus}
            onPress={() => say(part)}
          >
            {t("files.point.comment")}
          </Button>
        </View>
      ) : null}
      {mode === "silent" ? (
        <View className="items-start">
          <Button
            testID="point-whole"
            variant="primary"
            icon={MessageSquarePlus}
            onPress={() => {
              if (marks.add("", { kind: "screen" })) stop();
            }}
          >
            {t("files.point.whole")}
          </Button>
        </View>
      ) : null}
    </View>
  );
}
