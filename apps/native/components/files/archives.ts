import { type ArchiveProgress, useApi, useArchives } from "@novogent/core/queries";
import { FileMode } from "expo-file-system";
import { shareAsync } from "expo-sharing";
import { fetch } from "expo/fetch";
import { useRef } from "react";

import { go } from "@/lib/go";
import { useSession } from "@/lib/session";
import { givenFile } from "@/lib/temporary-files";

/** Between two messages about one zip's size: each is read out, and stays about this long. */
const SAY_MS = 3_500;
const TONE = { working: undefined, done: "success", failed: "error" } as const;

/** A folder or picked entries as one zip for the share sheet, and a zip unpacked beside itself. */
export function useFileArchives() {
  const session = useSession();
  const { tell } = useApi();
  const said = useRef({ id: "", at: 0 });
  return useArchives({
    // The zip goes to storage as it comes, so a large one never stands in memory whole.
    save: async (paths, name, onBytes) => {
      const file = await givenFile(name, async (to) => {
        const response = await fetch(session.url("/files/raw/archive"), {
          method: "POST",
          headers: { ...session.headers(), "content-type": "application/json" },
          body: JSON.stringify({ paths }),
          credentials: "omit",
        });
        if (!response.ok || !response.body) throw new Error("no archive");
        const reader = response.body.getReader();
        to.create({ overwrite: true });
        const handle = to.open(FileMode.Truncate);
        try {
          let bytes = 0;
          for (;;) {
            const { done, value } = await reader.read();
            if (done) return;
            await handle.writeBytes(value);
            bytes += value.byteLength;
            onBytes(bytes);
          }
        } finally {
          handle.close();
        }
      });
      await shareAsync(file.uri, { dialogTitle: name, mimeType: "application/zip" });
    },
    say: (id, { state, text, action }: ArchiveProgress) => {
      const last = said.current;
      if (state === "working" && last.id === id && Date.now() - last.at < SAY_MS) return;
      said.current = { id: state === "working" ? id : "", at: Date.now() };
      const tone = TONE[state];
      tell({ text, ...(tone ? { tone } : {}), ...(action ? { action } : {}) });
    },
    hold: () => () => undefined,
    open: (path) => go(`/files?path=${encodeURIComponent(path)}`),
  });
}
