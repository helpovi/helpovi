import { rowTopic, type RosterRow } from "@helpovi/core";

import { useOpenTopic } from "@/components/topics/use-topics";
import { go } from "@/lib/go";

/** Opens a Bot's Bot Chat, or the topic that holds what is newest (`rowTopic`). */
export function useOpenRow() {
  const open = useOpenTopic();
  return (row: Pick<RosterRow, "id" | "opens">) => {
    const topic = rowTopic(row, open);
    go(topic ? `/bots/${row.id}?topic=${encodeURIComponent(topic)}` : `/bots/${row.id}`);
  };
}
