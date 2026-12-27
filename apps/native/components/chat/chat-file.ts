import { readFileRef } from "@novogent/api/schemas/file-ref";
import { type ChatFileDoor, errorCode, openChatFile } from "@novogent/core";
import { useApi } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { useMutation } from "@tanstack/react-query";
import { shareAsync } from "expo-sharing";

import { type FileBytes, saveBlob } from "@/components/files/shared";
import type { MarkableFile } from "@/components/marks/marking";
import { useSession } from "@/lib/session";
import { givenFile } from "@/lib/temporary-files";

/** A file a chat named as a comment on it names it: when it was handed over stands for its version. */
export function chatMark({
  door,
  path,
  name,
  size,
}: {
  door: ChatFileDoor;
  path: string;
  name: string;
  size: number | null;
}): MarkableFile {
  return {
    file: { kind: "chat", door, path },
    name,
    at: readFileRef(path)?.at ?? null,
    size,
  };
}

/** Reads a file a chat named through the door it came by. */
export function useReadChatFile() {
  const { client } = useSession();
  return async (
    door: ChatFileDoor,
    botId: string,
    path: string,
    signal?: AbortSignal,
  ): Promise<FileBytes> => openChatFile(client, door, botId, path, signal);
}

/** Hands a file a chat named to the phone's share sheet; a message says so when it cannot be read. */
export function useChatFileDownload(botId: string) {
  const { t } = useTranslation();
  const { tell } = useApi();
  const read = useReadChatFile();
  return useMutation({
    mutationFn: async ({
      door,
      path,
      name,
    }: {
      door: ChatFileDoor;
      path: string;
      name: string;
    }) => {
      const file = await givenFile(
        name,
        saveBlob((signal) => read(door, botId, path, signal)),
      );
      await shareAsync(file.uri, { dialogTitle: name, mimeType: file.type || undefined });
    },
    onError: (error, { name }) =>
      tell({
        tone: "error",
        text:
          errorCode(error) === "FORBIDDEN"
            ? t("phone.files.refused")
            : t("chat.replyFile.failed", { name }),
      }),
  });
}
