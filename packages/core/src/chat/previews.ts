import type { HistoryItem } from "@novogent/api/schemas/chat";
import { fileRefKey, readFileRef, type PreviewRef } from "@novogent/api/schemas/file-ref";
import type { HeldVersions } from "@novogent/api/schemas/file-versions";

import type { TimelineEntry } from "./timeline.ts";

/**
 * Where each page a reply draws is read, by the name its line gives. One name can come several
 * times, from the stored history and the live reply; the address given last knows the page's last
 * change.
 */
export function previewPaths(
  lists: Iterable<readonly PreviewRef[] | undefined>,
): ReadonlyMap<string, string> {
  const paths = new Map<string, string>();
  const givenAt = (path: string) => readFileRef(path)?.at ?? 0;
  for (const list of lists)
    for (const { file, path } of list ?? []) {
      const held = paths.get(file);
      if (held === undefined || givenAt(path) >= givenAt(held)) paths.set(file, path);
    }
  return paths;
}

/** What is held of each page the chat's replies draw, by the name their lines give, newest last. */
export function previewVersions(items: readonly HistoryItem[]): ReadonlyMap<string, HeldVersions> {
  const held = new Map<string, HeldVersions>();
  for (const item of items)
    for (const { file, versions } of (item.kind === "message" && item.previews) || [])
      if (versions) held.set(file, versions);
  return held;
}

/** The newest reply of a chat that hands an open file over, with what is held of the file. */
export function handedOverIn(
  entries: readonly TimelineEntry[],
  file: { kind: "folder"; path: string } | { kind: "chat"; path: string },
): { versions: HeldVersions; rowId: number | null } | null {
  const key = file.kind === "chat" ? fileRefKey(file.path) : null;
  for (const entry of entries.toReversed()) {
    if (entry.kind !== "turn") continue;
    for (const group of entry.groups.toReversed()) {
      if (group.kind !== "text") continue;
      const versions = group.files?.find((each) =>
        key === null ? each.folderPath === file.path : fileRefKey(each.path) === key,
      )?.versions;
      if (versions) return { versions, rowId: group.rowId };
    }
  }
  return null;
}
