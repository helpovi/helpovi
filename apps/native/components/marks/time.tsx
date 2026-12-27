import { usePlaceText } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Text } from "@novogent/ui-native/components/text";
import type { VideoPlayer } from "expo-video";
import { useEffect } from "react";
import { View } from "react-native";

import { CommentButton, type FileMarks, MarkPin } from "./marking";

/** Moves a player to a second; a function of its own because the player is not React's state. */
function seek(player: VideoPlayer, seconds: number) {
  player.currentTime = seconds;
}

/** Under a recording or a video: a comment on the second it stands at, and the seconds commented on. */
export function TimeMarks({ player, marks }: { player: VideoPlayer; marks: FileMarks }) {
  const { t } = useTranslation();
  const placeText = usePlaceText();
  const { shown } = marks;
  useEffect(() => {
    const place = shown?.mark.place;
    if (place?.kind === "time") seek(player, place.at);
  }, [shown, player]);
  // A comment opens at its second.
  const seeking: FileMarks = {
    ...marks,
    open: (id) => {
      const place = marks.marks.find((mark) => mark.id === id)?.place;
      if (place?.kind === "time") seek(player, place.at);
      marks.open(id);
    },
  };
  return (
    <View className="flex-row flex-wrap items-center justify-end gap-x-5 gap-y-3 pt-2">
      {marks.marks.length ? (
        <View
          accessibilityLabel={t("files.marks.sent")}
          className="flex-1 basis-40 flex-row flex-wrap gap-5"
        >
          {marks.marks.map((mark) => (
            <View key={mark.id} className="flex-row items-center gap-2">
              <MarkPin mark={mark} marks={seeking} />
              <Text size="footnote">{placeText(mark.place)}</Text>
            </View>
          ))}
        </View>
      ) : null}
      <CommentButton
        marks={marks}
        hint={t("files.marks.timeHint")}
        onPress={() => {
          player.pause();
          marks.add("", { kind: "time", at: Math.max(0, player.currentTime) });
        }}
      />
    </View>
  );
}
