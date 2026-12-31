import { randomBytes } from "node:crypto";
import { createWriteStream, openAsBlob } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Readable, Transform } from "node:stream";
import { pipeline } from "node:stream/promises";

// Files that do not fit in a tool's answer or that an assistant cannot write as base64 (ADR-034).
// It asks for a link, and it or its person loads the bytes over plain HTTP. The token in the
// address is the key: 256 random bits, for a quarter of an hour, and only while the grant stands.

/** Where the server serves an assistant's links; the token follows. */
export const ASSISTANT_FILE_PATH = "/assistant-files";
export const LINK_MINUTES = 15;
const TOKEN = /^[\w-]{43}$/;

const plain = (status: number, text: string) =>
  new Response(text, {
    status,
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
  });

interface Link {
  owner: string;
  /** Whether the assistant is still connected, asked at every use. */
  stands: () => Promise<boolean>;
  serve?: (request: Request) => Promise<Response>;
  /** The most bytes an upload may have. */
  maximum?: number;
  sent?: { folder: string; blob: Blob };
  /** An upload whose bytes are on their way, or there. */
  taken?: boolean;
}

class TooLarge extends Error {}

/** A file as its download, for a result too large to stand in the answer. */
export const servedBlob = (file: Blob) => async (): Promise<Response> =>
  new Response(file, {
    headers: {
      "content-type": "application/octet-stream",
      "content-disposition": `attachment; filename*=UTF-8''${encodeURIComponent(file instanceof File ? file.name : "file")}`,
      "x-content-type-options": "nosniff",
      "cache-control": "no-store",
    },
  });

export class AssistantLinks {
  private readonly links = new Map<string, Link>();

  private add(link: Link): string {
    const token = randomBytes(32).toString("base64url");
    this.links.set(token, link);
    setTimeout(() => void this.end(token), LINK_MINUTES * 60_000).unref();
    return token;
  }

  private async end(token: string): Promise<void> {
    const link = this.links.get(token);
    this.links.delete(token);
    if (link?.sent) await rm(link.sent.folder, { recursive: true, force: true });
  }

  /** A link that answers `serve` to whoever opens it. */
  download(
    owner: string,
    stands: Link["stands"],
    serve: (request: Request) => Promise<Response>,
  ): string {
    return this.add({ owner, stands, serve });
  }

  /** A link that takes one file of at most `maximum` bytes; its token names the file afterwards. */
  upload(owner: string, stands: Link["stands"], maximum: number): string {
    return this.add({ owner, stands, maximum });
  }

  /** The bytes sent to an upload link of `owner`; null when there are none. */
  sent(owner: string, token: string): Blob | null {
    const link = this.links.get(token);
    return link?.owner === owner ? (link.sent?.blob ?? null) : null;
  }

  /** Answers a request to the link `token`: GET for a download, PUT or POST for an upload. */
  async answer(request: Request, token: string): Promise<Response> {
    const link = TOKEN.test(token) ? this.links.get(token) : undefined;
    if (!link || !(await link.stands())) return plain(404, "This link no longer works.");
    if (link.serve)
      return request.method === "GET" ? link.serve(request) : plain(405, "Open it with GET.");
    if (request.method !== "PUT" && request.method !== "POST")
      return plain(405, "Send the file's bytes with PUT.");
    if (link.taken) return plain(409, "This link already took a file.");
    if (!request.body) return plain(400, "Send the file's bytes as the body.");
    link.taken = true;
    const folder = await mkdtemp(join(tmpdir(), "helpovi-assistant-file-"));
    try {
      const blob = await this.store(request.body, folder, link.maximum ?? 0);
      // The link may have ended while its bytes came in.
      if (this.links.get(token) !== link) throw new Error("The link ended.");
      link.sent = { folder, blob };
      return Response.json({ bytes: blob.size });
    } catch (error) {
      link.taken = false;
      await rm(folder, { recursive: true, force: true });
      return error instanceof TooLarge
        ? plain(413, `The file is larger than ${link.maximum} bytes.`)
        : plain(400, "The file did not arrive whole. Send it again.");
    }
  }

  private async store(body: ReadableStream, folder: string, maximum: number): Promise<Blob> {
    const file = join(folder, "file");
    let bytes = 0;
    const counted = new Transform({
      transform(chunk: Buffer, _, next) {
        bytes += chunk.length;
        next(bytes > maximum ? new TooLarge() : null, chunk);
      },
    });
    await pipeline(Readable.fromWeb(body), counted, createWriteStream(file, { mode: 0o600 }));
    return openAsBlob(file);
  }

  async close(): Promise<void> {
    await Promise.all([...this.links.keys()].map((token) => this.end(token)));
  }
}
