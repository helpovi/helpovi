import type { GroupFile } from "@helpovi/api/schemas/groups";
import type { PendingGroupFile } from "@helpovi/core";

import { FileCard } from "@/components/files/file-card";
import { SentFileView } from "@/components/files/sent-file";
import { client } from "@/utils/orpc";

type ReadFile = typeof client.groups.file;

/** The files a person sent with a message of the group, over its words as in a Bot's chat. */
export function MessageFiles({
  groupId,
  messageId,
  files,
  readFile = client.groups.file,
}: {
  groupId: string;
  messageId: string;
  files: readonly GroupFile[];
  /** The procedure that answers a file: the group's own, unless its reader is not in the group. */
  readFile?: ReadFile;
}) {
  return (
    <ul className="flex flex-wrap justify-end gap-2">
      {files.map((file) => (
        <li key={file.id}>
          <SentFileView
            file={{
              name: file.name,
              size: file.size,
              picture: file.kind === "image",
              key: ["group-file", groupId, file.id],
              read: async (signal) => {
                const got = await readFile({ groupId, messageId, fileId: file.id }, { signal });
                return new Blob([await got.arrayBuffer()], { type: got.type });
              },
            }}
          />
        </li>
      ))}
    </ul>
  );
}

/** The files of a message still on its way, from this device. */
export function PendingFiles({ files }: { files: readonly PendingGroupFile[] }) {
  return (
    <ul className="flex flex-wrap justify-end gap-2">
      {files.map((file, index) => (
        <li key={`${index}-${file.name}`}>
          {file.preview ? (
            <img
              src={file.preview}
              alt={file.name}
              className="size-28 rounded-xl object-cover min-[640px]:size-36"
            />
          ) : (
            <FileCard file={file} />
          )}
        </li>
      ))}
    </ul>
  );
}
