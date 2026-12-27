import { drawnPlace, type MarkPlace } from "@novogent/core";
import { useTranslation } from "@novogent/i18n";
import { Text } from "@novogent/ui-native/components/text";
import { type ReactNode, useState } from "react";
import { View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

import { CommentButton, type FileMarks, MarkPin } from "./marking";

/** How long a finger rests before it draws a box instead of scrolling the page. */
const HOLD_MS = 350;

interface Spot {
  x: number;
  y: number;
}
const share = (value: number) => `${value * 100}%` as const;

/**
 * Comments on a picture: `button` turns the marking on, and `overlay`, which stands inside a box of
 * the picture's own size, draws the pins and takes a tap or a held drag while it is on.
 */
export function usePictureMarks(
  marks: FileMarks | null,
  name: string,
): { button: ReactNode; overlay: ReactNode; picking: boolean } {
  const { t } = useTranslation();
  const [picking, setPicking] = useState(false);
  if (!marks) return { button: null, overlay: null, picking: false };
  return {
    picking,
    button: (
      <CommentButton
        marks={marks}
        hint={t("files.marks.pictureHint")}
        pressed={picking}
        onPress={() => setPicking((now) => !now)}
      />
    ),
    overlay: (
      <PictureLayer
        marks={marks}
        name={name}
        picking={picking}
        onPicked={() => setPicking(false)}
      />
    ),
  };
}

function PictureLayer({
  marks,
  name,
  picking,
  onPicked,
}: {
  marks: FileMarks;
  name: string;
  picking: boolean;
  onPicked: () => void;
}) {
  const [box, setBox] = useState({ width: 0, height: 0 });
  return (
    <View
      pointerEvents="box-none"
      // The places are the picture's own, which has no reading direction.
      style={{ direction: "ltr" }}
      onLayout={({ nativeEvent }) => setBox(nativeEvent.layout)}
      className="absolute inset-0"
    >
      {picking && box.width > 0 ? (
        <Stage marks={marks} name={name} box={box} onPicked={onPicked} />
      ) : null}
      {marks.marks.map((mark) => {
        const { place } = mark;
        const at = place.kind === "point" || place.kind === "box" ? place : { x: 0, y: 0 };
        return (
          <View key={mark.id} pointerEvents="box-none" className="absolute inset-0">
            {place.kind === "box" ? <Outline place={place} /> : null}
            <MarkPin
              mark={mark}
              marks={marks}
              // The pin's square corner is its tip; near an edge it stays in view.
              style={{
                position: "absolute",
                left: Math.max(0, Math.min(at.x * box.width, box.width - 24)),
                top: Math.max(0, at.y * box.height - 24),
              }}
            />
          </View>
        );
      })}
    </View>
  );
}

function Outline({ place: { x, y, w, h } }: { place: Extract<MarkPlace, { kind: "box" }> }) {
  return (
    <View
      pointerEvents="none"
      style={{ left: share(x), top: share(y), width: share(w), height: share(h) }}
      // Two lines, so the frame is seen on a light and on a dark picture.
      className="absolute rounded-sm border border-elevated"
    >
      <View className="flex-1 rounded-sm border-2 border-accent" />
    </View>
  );
}

/** The picture as one control: a tap marks a spot, a hold and a drag an area. */
function Stage({
  marks,
  name,
  box,
  onPicked,
}: {
  marks: FileMarks;
  name: string;
  box: { width: number; height: number };
  onPicked: () => void;
}) {
  const { t } = useTranslation();
  const [drag, setDrag] = useState<{ from: Spot; to: Spot } | null>(null);
  const spotOf = ({ x, y }: Spot): Spot => ({
    x: Math.min(1, Math.max(0, x / box.width)),
    y: Math.min(1, Math.max(0, y / box.height)),
  });
  const commit = (place: MarkPlace) => {
    if (marks.add("", place)) onPicked();
  };
  const tap = Gesture.Tap()
    .runOnJS(true)
    .onEnd((event, done) => {
      if (done) commit({ kind: "point", ...spotOf(event) });
    });
  const draw = Gesture.Pan()
    .runOnJS(true)
    .activateAfterLongPress(HOLD_MS)
    .onStart((event) => {
      const at = spotOf(event);
      setDrag({ from: at, to: at });
    })
    .onUpdate((event) => {
      const to = spotOf(event);
      setDrag((held) => held && { from: held.from, to });
    })
    .onEnd((event) => {
      if (drag) commit(drawnPlace(drag.from, spotOf(event)));
    })
    .onFinalize(() => setDrag(null));
  const drawn = drag && drawnPlace(drag.from, drag.to);
  return (
    <>
      <GestureDetector gesture={Gesture.Exclusive(draw, tap)}>
        <View
          testID="picture-stage"
          accessible
          accessibilityRole="button"
          accessibilityLabel={name}
          accessibilityHint={t("files.marks.pictureHint")}
          // A screen reader names no spot, so its press marks the middle.
          accessibilityActions={[{ name: "activate" }]}
          onAccessibilityAction={() => commit({ kind: "point", x: 0.5, y: 0.5 })}
          className="absolute inset-0 rounded-lg border-2 border-accent"
        />
      </GestureDetector>
      {drawn?.kind === "box" ? <Outline place={drawn} /> : null}
      <View pointerEvents="none" className="absolute inset-x-2 bottom-2 items-center">
        <Text
          size="footnote"
          className="overflow-hidden rounded-lg bg-elevated px-3 py-1.5 text-center"
        >
          {t("files.marks.stageHelpTouch")}
        </Text>
      </View>
    </>
  );
}
