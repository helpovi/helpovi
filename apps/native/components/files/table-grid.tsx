import { cellAddress, cellAt } from "@novogent/core";
import { usePlaceText } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Text } from "@novogent/ui-native/components/text";
import { FlashList, type FlashListRef } from "@shopify/flash-list";
import { MessageSquarePlus } from "lucide-react-native";
import { useEffect, useMemo, useRef, useState } from "react";
import { Pressable, ScrollView, useWindowDimensions, View } from "react-native";

import { CommentButton, type FileMarks, MarkList } from "@/components/marks/marking";

const CELL = 160;
/** The rows whose words a comment on cells takes along; the message cuts them to a quote's length. */
const WORD_ROWS = 50;

interface Cell {
  row: number;
  column: number;
}
interface Span {
  top: number;
  bottom: number;
  left: number;
  right: number;
}
const spanOf = (from: Cell, to: Cell): Span => ({
  top: Math.min(from.row, to.row),
  bottom: Math.max(from.row, to.row),
  left: Math.min(from.column, to.column),
  right: Math.max(from.column, to.column),
});
const holds = (span: Span, { row, column }: Cell) =>
  row >= span.top && row <= span.bottom && column >= span.left && column <= span.right;

function Line({
  cells,
  row,
  columns,
  head = false,
  spans,
  picked,
  onPick,
}: {
  cells: readonly string[];
  /** The row's number in the file, from 0. */
  row: number;
  columns: number;
  head?: boolean;
  /** The cells commented on. */
  spans: readonly Span[];
  picked: Span | null;
  /** Set while the person picks cells. */
  onPick: ((cell: Cell) => void) | null;
}) {
  const all = Array.from({ length: columns }, (_, column) => {
    const here = { row, column };
    const chosen = picked !== null && holds(picked, here);
    const words = (
      <Text
        key={column}
        size="footnote"
        tone={head ? "ink-2" : "ink"}
        strong={head}
        numberOfLines={head ? 2 : 4}
        style={{ width: CELL }}
        className={`px-2.5 py-2 ${
          chosen || spans.some((span) => holds(span, here)) ? "bg-accent-soft" : ""
        }`}
      >
        {cells[column] ?? ""}
      </Text>
    );
    if (!onPick) return words;
    return (
      <Pressable
        key={column}
        testID={`cell-${cellAddress(row, column)}`}
        accessibilityRole="button"
        accessibilityLabel={[cellAddress(row, column), cells[column]].filter(Boolean).join(", ")}
        accessibilityState={{ selected: chosen }}
        onPress={() => onPick(here)}
        style={{ width: CELL }}
        className="min-h-11 justify-center active:bg-fill-2"
      >
        {words}
      </Pressable>
    );
  });
  return (
    <View
      accessible={!onPick}
      accessibilityLabel={onPick ? undefined : cells.filter(Boolean).join(", ")}
      className={`flex-row border-b border-line ${head ? "bg-fill-1" : ""}`}
    >
      {all}
    </View>
  );
}

/**
 * Rows of a table file under a first row that stays, in a window that scrolls both ways: only the
 * rows in view are drawn. With `marks`, a person picks cells to comment on by a corner and the one
 * across from it.
 */
export function TableGrid({
  head,
  body,
  rows,
  sheet = null,
  label,
  marks = null,
}: {
  head: readonly string[];
  body: readonly (readonly string[])[];
  /** Each row's number in the file, the first row's too; in order when left out. */
  rows?: readonly number[];
  sheet?: string | null;
  label: string;
  marks?: FileMarks | null;
}) {
  const { t } = useTranslation();
  const placeText = usePlaceText();
  const { height } = useWindowDimensions();
  const list = useRef<FlashListRef<readonly string[]>>(null);
  const [picking, setPicking] = useState(false);
  const [picked, setPicked] = useState<{ from: Cell; to: Cell; first: boolean } | null>(null);
  const columns = Math.max(head.length, ...body.slice(0, 50).map((row) => row.length), 1);
  const numberOf = (index: number) => rows?.[index] ?? index;
  const spans = useMemo(
    () =>
      (marks?.marks ?? []).flatMap(({ place }) =>
        place.kind === "cells" && place.sheet === sheet
          ? [spanOf(cellAt(place.from), cellAt(place.to))]
          : [],
      ),
    [marks, sheet],
  );
  const span = picked && spanOf(picked.from, picked.to);
  const place = span && {
    kind: "cells" as const,
    sheet,
    from: cellAddress(span.top, span.left),
    to: cellAddress(span.bottom, span.right),
  };

  const shown = marks?.shown ?? null;
  useEffect(() => {
    const at = shown?.mark.place;
    if (at?.kind !== "cells" || at.sheet !== sheet) return;
    const { row } = cellAt(at.from);
    const index = rows ? rows.indexOf(row) : row;
    if (index > 0) void list.current?.scrollToIndex({ index: index - 1, animated: false });
  }, [shown, sheet, rows]);

  const stop = () => {
    setPicking(false);
    setPicked(null);
  };
  const pick = (cell: Cell) =>
    setPicked((now) =>
      now?.first
        ? { from: now.from, to: cell, first: false }
        : { from: cell, to: cell, first: true },
    );
  const comment = () => {
    if (!marks || !span || !place) return;
    const lines = [head, ...body]
      .flatMap((cells, index) => {
        const row = numberOf(index);
        return row >= span.top && row <= span.bottom ? [cells] : [];
      })
      .slice(0, WORD_ROWS)
      .map((cells) => cells.slice(span.left, span.right + 1).join("\t"));
    if (marks.add(lines.join("\n"), place)) stop();
  };
  const line = { columns, spans, picked: span, onPick: picking ? pick : null };
  return (
    <View className="gap-2">
      {marks ? (
        <>
          <View className="items-end">
            <CommentButton
              marks={marks}
              hint={t("files.marks.cellsHint")}
              pressed={picking}
              onPress={() => (picking ? stop() : setPicking(true))}
            />
          </View>
          {picking ? (
            <View className="flex-row flex-wrap items-center gap-2 rounded-xl bg-fill-1 px-4 py-2.5">
              <Text
                size="footnote"
                tone="ink-2"
                accessibilityLiveRegion="polite"
                className="flex-1 basis-40"
              >
                {t("files.marks.cellsHelpTouch")}
              </Text>
              {place ? (
                <Button
                  testID="comment-cells"
                  variant="primary"
                  icon={MessageSquarePlus}
                  onPress={comment}
                >
                  {t("files.marks.commentOn", { place: placeText(place) })}
                </Button>
              ) : null}
            </View>
          ) : null}
          <MarkList marks={marks} />
        </>
      ) : null}
      <View
        testID="table"
        accessibilityLabel={label}
        style={{ height: Math.min(height * 0.65, 640) }}
        className="overflow-hidden rounded-xl bg-elevated shadow-card"
      >
        <ScrollView horizontal nestedScrollEnabled>
          <View style={{ width: columns * CELL }}>
            <Line {...line} cells={head} row={numberOf(0)} head />
            <View className="flex-1">
              <FlashList
                ref={list}
                data={body}
                extraData={line}
                nestedScrollEnabled
                keyExtractor={(_, index) => String(index)}
                renderItem={({ item, index }) => (
                  <Line {...line} cells={item} row={numberOf(index + 1)} />
                )}
              />
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}
