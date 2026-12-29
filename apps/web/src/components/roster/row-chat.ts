import { rowTopic, type RosterRow } from "@helpovi/core";

import { useOpenTopic } from "@/components/topics/use-topics";

/** Where a press on a Bot leads: its Bot Chat, or the topic that holds what is newest (`rowTopic`). */
export function useRowChat() {
  const open = useOpenTopic();
  return (row: Pick<RosterRow, "id" | "opens">) => {
    const topic = rowTopic(row, open);
    return {
      to: "/bots/$botId",
      params: { botId: row.id },
      search: topic ? { topic } : {},
    } as const;
  };
}
