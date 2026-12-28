import { type ClientLink, createORPCErrorFromJson, isORPCErrorJson } from "@orpc/client";
import { StandardRPCJsonSerializer } from "@orpc/client/standard";
import { File as StoredFile, FileMode, UploadType } from "expo-file-system";
import { z } from "zod";

import { outgoingFile, removeTemporary } from "./temporary-files";

/**
 * A file on this phone, or a part of one, as shared code passes files around. React Native cannot
 * hold bytes in a `File` without copying them through its bridge, so this one keeps the address and
 * its bytes go from storage to the server.
 */
export class LocalFile extends File {
  /** Hears how many bytes went, as an upload of this file goes on. */
  onProgress?: (sent: number) => void;
  /** Ends an upload of this file. */
  signal?: AbortSignal;

  constructor(
    readonly uri: string,
    name: string,
    type: string,
    readonly begin: number,
    readonly end: number,
  ) {
    super([], name, { type });
  }

  override get size(): number {
    return this.end - this.begin;
  }

  override slice(start = 0, end = this.size): LocalFile {
    const inside = (at: number) => Math.min(this.size, Math.max(0, at < 0 ? this.size + at : at));
    const from = inside(start);
    return new LocalFile(
      this.uri,
      this.name,
      this.type,
      this.begin + from,
      this.begin + Math.max(from, inside(end)),
    );
  }

  override async arrayBuffer(): Promise<ArrayBuffer> {
    const handle = new StoredFile(this.uri).open(FileMode.ReadOnly);
    try {
      handle.offset = this.begin;
      const bytes = await handle.readBytes(this.size);
      return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
    } finally {
      handle.close();
    }
  }
}

/** A stored file under the name and type it goes by. */
export const localFile = (file: StoredFile, name: string, type: string) =>
  new LocalFile(file.uri, name, type, 0, file.size);

/** Whether a call carries a file of this phone, which the client's own requests cannot send. */
export const carriesFile = (input: unknown) =>
  typeof input === "object" &&
  input !== null &&
  Object.values(input).some((value) => value instanceof LocalFile);

const serializer = new StandardRPCJsonSerializer();
type Serialized = ReturnType<StandardRPCJsonSerializer["serialize"]>;
const answerSchema = z.object({
  json: z.unknown().optional(),
  meta: z.custom<Serialized[1]>(Array.isArray).default([]),
});

interface ServerDoor {
  /** The server's own address of a path. */
  url: (path: string) => string;
  /** What makes a request the signed-in person's. */
  headers: () => Record<string, string>;
}

/**
 * Sends one call with the file its input holds as the multipart body the server reads, from storage
 * and in a transfer the system carries on for a while when the app goes to the background.
 */
async function send(
  server: ServerDoor,
  path: readonly string[],
  input: unknown,
  signal: AbortSignal | undefined,
): Promise<unknown> {
  const [json, meta, maps, blobs] = serializer.serialize(input);
  const [part] = blobs;
  if (blobs.length !== 1 || !(part instanceof LocalFile))
    throw new TypeError("an upload from this phone carries one file of its storage");
  const headers = server.headers();
  // The sign-in is left out while the workspace's address is looked for, as when it is offline.
  if (!headers.cookie) throw new TypeError("Network request failed");
  const whole = new StoredFile(part.uri);
  const cut = part.size === whole.size ? null : outgoingFile("chunk");
  const stop = AbortSignal.any([signal, part.signal].filter((each) => each !== undefined));
  try {
    if (cut) await cut.write(new Uint8Array(await part.arrayBuffer()));
    const answer = await (cut ?? whole)
      .createUploadTask(server.url(`/rpc/${path.join("/")}`), {
        httpMethod: "POST",
        uploadType: UploadType.MULTIPART,
        fieldName: "0",
        mimeType: part.type || "application/octet-stream",
        parameters: { data: JSON.stringify({ json, meta, maps }) },
        headers,
        signal: stop,
        onProgress: ({ bytesSent }) => part.onProgress?.(Math.min(part.size, bytesSent)),
      })
      .uploadAsync();
    return read(answer);
  } finally {
    if (cut) removeTemporary(cut.uri);
  }
}

function read({ status, body }: { status: number; body: string }): unknown {
  const failed = Object.assign(new Error("upload failed"), { status });
  let parsed: z.infer<typeof answerSchema>;
  try {
    parsed = answerSchema.parse(JSON.parse(body));
  } catch {
    throw failed;
  }
  const value = serializer.deserialize(parsed.json, parsed.meta);
  if (status >= 200 && status < 300) return value;
  throw isORPCErrorJson(value) ? createORPCErrorFromJson(value) : failed;
}

/** Carries the calls whose input holds a `LocalFile`. */
export const uploadLink = (server: ServerDoor): ClientLink<Record<never, never>> => ({
  call: (path, input, options) => send(server, path, input, options.signal),
});
