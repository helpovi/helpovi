import type { StagedFile } from "@helpovi/core";
import { File as StoredFile } from "expo-file-system";

import { outgoingFile, removeTemporary } from "@/lib/temporary-files";
import { LocalFile } from "@/lib/local-file";

/** Whether the bytes of a file picked into a message box are still on this phone. */
export const isHere = (file: LocalFile): boolean => new StoredFile(file.uri).exists;

/** The files picked on this phone among those a message carries. */
export const pickedFiles = (files: readonly StagedFile[]): LocalFile[] =>
  files.flatMap(({ file }) => (file instanceof LocalFile ? [file] : []));

/** Takes a sent message's files off the phone; a picture is its own preview and stays with it. */
export function dropSent(files: readonly StagedFile[]): void {
  for (const { upload, file } of files)
    if (upload.kind !== "image" && file instanceof LocalFile) removeTemporary(file.uri);
}

/** The file under an address of its own, which stays when its message box lets the other go. */
export function ownCopy(file: LocalFile): LocalFile {
  const copy = outgoingFile(file.name);
  new StoredFile(file.uri).copySync(copy);
  return new LocalFile(copy.uri, file.name, file.type, 0, copy.size);
}
