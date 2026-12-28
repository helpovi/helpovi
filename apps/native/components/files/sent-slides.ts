import type { SlidesView } from "@helpovi/api/schemas/documents";
import { File } from "expo-file-system";

import { LocalFile } from "@/lib/local-file";
import { useSession } from "@/lib/session";
import { outgoingFile, removeTemporary } from "@/lib/temporary-files";

import { type FileBytes, saveBlob } from "./shared";

/**
 * Slides outside the working folder, drawn by the server: they go there from this phone's storage,
 * because a call can carry a file only from there.
 */
export function useSentSlides() {
  const { client } = useSession();
  return async (
    name: string,
    read: (signal?: AbortSignal) => Promise<FileBytes>,
    signal?: AbortSignal,
  ): Promise<SlidesView> => {
    const kept = outgoingFile(name);
    try {
      await saveBlob(read)(kept, signal);
      const { size } = new File(kept.uri);
      const file = new LocalFile(kept.uri, name, "", 0, size);
      return await client.files.sentSlides({ file }, { signal });
    } finally {
      removeTemporary(kept.uri);
    }
  };
}
