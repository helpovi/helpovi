const MARKS = [",", ";", "\t", "|"];

/** What stands between the cells: the mark the first line holds most of outside quotes. */
function markOf(text: string): string {
  const line =
    text
      .slice(0, 10_000)
      .split(/\r?\n/, 1)[0]
      ?.replace(/"[^"]*"/g, "") ?? "";
  const counts = MARKS.map((mark) => line.split(mark).length);
  return MARKS[counts.indexOf(Math.max(...counts))] ?? ",";
}

/**
 * A table file's rows as cells, its empty lines too. A quoted cell may hold the mark, a line break
 * and a doubled quote. `broken` says that a quote is out of place, past which a cell may be another
 * one's. The web's parser is a package this app does not carry.
 */
export function csvRows(text: string): { rows: string[][]; broken: boolean } {
  const mark = markOf(text);
  const rows: string[][] = [];
  let broken = false;
  let row: string[] = [];
  // Where the next cell starts, past the mark a file may open with to name its encoding.
  let at = text.startsWith("\uFEFF") ? 1 : 0;
  const end = () => {
    rows.push(row);
    row = [];
  };
  while (at < text.length) {
    let cell = "";
    const quoted = text[at] === '"';
    if (quoted) {
      let from = at + 1;
      for (;;) {
        const quote = text.indexOf('"', from);
        if (quote < 0) {
          broken = true;
          cell += text.slice(from);
          at = text.length;
          break;
        }
        cell += text.slice(from, quote);
        if (text[quote + 1] !== '"') {
          at = quote + 1;
          break;
        }
        cell += '"';
        from = quote + 2;
      }
    }
    let stop = at;
    while (stop < text.length && text[stop] !== mark && text[stop] !== "\n") stop += 1;
    const rest = text.slice(at, stop).replace(/\r$/, "");
    if (quoted && rest.trim()) broken = true;
    cell += rest;
    row.push(cell);
    if (text[stop] === mark) {
      // A mark at the very end still has an empty cell after it.
      if (stop + 1 === text.length) row.push("");
    } else end();
    at = stop + 1;
  }
  if (row.length) end();
  return { rows, broken };
}
