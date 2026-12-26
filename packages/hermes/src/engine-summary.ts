// A context engine that takes the place of Hermes's own compaction, such as the hermes-lcm plugin,
// writes its summaries into the chat as a message in the person's or the Bot's role, which Hermes
// does not tell apart. Each block opens and closes with a line of its own:
//   [Session Arc Summary (d1, node 5)] … [Expand for details: …]

const JOIN = "\n\n---\n\n";
/** Before the blocks the engine may repeat what the person last asked for. */
const OBJECTIVE = "[Current user objective preserved from compacted history]";
const BLOCK =
  /\[(?:Recent|Session Arc|Durable|Depth-\d+) Summary \(d\d+, node \d+\)\]\n([\s\S]*?)\n\[Expand for details: [\s\S]*?\](?=\n\n|\s*$)/y;
/** The last line of a block's text, which tells the model what it may look up. */
const LOOKUP = /\n*Expand for details about:[^\n]*\s*$/;

/**
 * The summary a stored message opens with and the words after it, which are the writer's own:
 * Hermes may join the next message onto the summary's. Null for any other message.
 */
export function engineSummary(text: string): { summary: string; rest: string } | null {
  let at = text.length - text.trimStart().length;
  if (text.startsWith(OBJECTIVE, at)) {
    const end = text.indexOf(`${JOIN}[`, at);
    if (end < 0) return null;
    at = end + JOIN.length;
  }
  const blocks: string[] = [];
  for (;;) {
    BLOCK.lastIndex = at;
    const block = BLOCK.exec(text);
    if (!block) break;
    blocks.push((block[1] ?? "").replace(LOOKUP, "").trim());
    at = BLOCK.lastIndex;
    if (!text.startsWith(JOIN, at)) break;
    at += JOIN.length;
  }
  if (blocks.length === 0) return null;
  return { summary: blocks.join(JOIN), rest: text.slice(at).trim() };
}
