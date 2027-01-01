import { useTranslation } from "@helpovi/i18n";
import { Text } from "@helpovi/ui-native/components/text";
import { useMemo } from "react";
import { View } from "react-native";

import type { FileMarks } from "@/components/marks/marking";

import { csvRows } from "./csv";
import { TableGrid } from "./table-grid";

/** A table file (CSV or TSV) as rows that scroll in a window, without its empty lines. */
export function CsvReader({
  text,
  name,
  marks,
}: {
  text: string;
  name: string;
  marks: FileMarks | null;
}) {
  const { t } = useTranslation();
  const { head, body, rows } = useMemo(() => {
    // Each row keeps its number in the file, which a comment names.
    const kept = csvRows(text).rows.flatMap((cells, row) =>
      cells.length > 1 || cells[0] ? [{ cells, row }] : [],
    );
    const [first = [], ...rest] = kept.map(({ cells }) => cells);
    return { head: first, body: rest, rows: kept.map(({ row }) => row) };
  }, [text]);
  return (
    <View className="gap-2">
      <TableGrid head={head} body={body} rows={rows} label={name} marks={marks} />
      <Text size="footnote" tone="ink-3" className="px-1">
        {t("files.view.rows", { count: body.length })}
      </Text>
    </View>
  );
}
