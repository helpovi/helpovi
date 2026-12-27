import { rpc, type StateCookie } from "./account.ts";
import type { StackUrls } from "./stack/stack.ts";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

/** The cards on the board now. Hermes keeps them in the development home, past the run's own end. */
export async function boardCards(
  stack: StackUrls,
  cookies: readonly StateCookie[],
): Promise<string[]> {
  const board = await rpc(stack, "board/list", undefined, cookies, 60_000);
  if (!isRecord(board) || !Array.isArray(board.columns)) throw new Error("No board.");
  return board.columns
    .filter(isRecord)
    .flatMap(({ cards }) => (Array.isArray(cards) ? cards : []))
    .filter(isRecord)
    .map(({ id }) => String(id));
}

/** Archives what came since `before`: a Bot that finds the same work open hands nothing over. */
export async function archiveCards(
  stack: StackUrls,
  cookies: readonly StateCookie[],
  before: readonly string[],
): Promise<void> {
  for (const id of await boardCards(stack, cookies))
    if (!before.includes(id))
      await rpc(stack, "board/move", { id, to: "archived" }, cookies, 60_000);
}
