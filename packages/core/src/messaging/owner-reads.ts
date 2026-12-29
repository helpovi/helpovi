import type { ReadableChat, ReadableGroup } from "@helpovi/api/schemas/owner-reads";

/** Which conversation an owner reads: a Bot's by its session, or a group's. */
export type ReadPlace = { botId: string; session: string } | { groupId: string };

/** One of everyone's conversations, a Bot's chat or a group, as one list shows both. */
export interface ReadEntry {
  key: string;
  place: ReadPlace;
  kind: ReadableChat["kind"] | "group";
  title: string | null;
  line: string | null;
  at: number | null;
  archived: boolean;
  people: ReadableChat["people"];
  botIds: string[];
}

/** Everyone's conversations in one list, the latest first. */
export function readEntries(
  chats: readonly { botId: string; chats: readonly ReadableChat[] }[],
  groups: readonly ReadableGroup[],
): ReadEntry[] {
  return [
    ...chats.flatMap(({ botId, chats: held }) =>
      held.map(({ session, ...chat }): ReadEntry => ({
        ...chat,
        key: `${botId}/${session}`,
        place: { botId, session },
        botIds: [botId],
      })),
    ),
    ...groups.map(({ id, name, ...group }): ReadEntry => ({
      ...group,
      key: `group/${id}`,
      place: { groupId: id },
      kind: "group",
      title: name,
      line: null,
      archived: false,
    })),
  ].sort((a, b) => (b.at ?? 0) - (a.at ?? 0));
}

/** The conversations one person takes part in and one Bot, that hold the typed words. */
export function filterReads(
  entries: readonly ReadEntry[],
  { person, bot, words }: { person: string | null; bot: string | null; words: string },
): ReadEntry[] {
  const typed = words.trim().toLocaleLowerCase();
  return entries.filter(
    ({ people, botIds, title, line }) =>
      (person === null || people.some(({ id }) => id === person)) &&
      (bot === null || botIds.includes(bot)) &&
      (!typed ||
        [title, line, ...people.map(({ name }) => name)].some((text) =>
          text?.toLocaleLowerCase().includes(typed),
        )),
  );
}
