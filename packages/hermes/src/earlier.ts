import { z } from "zod";

import type { HermesApi } from "./api";
import type { ChatExportFormat } from "./chats";
import { assertProfileName } from "./profile-name";
import { transcriptRowsSchema, type TranscriptPage } from "./schemas";

/** Opens the cursors of Helpovi's plugin, which reads what stands before a fresh start. */
const EARLIER = "earlier:";

/** Whether the cursor reads on before a fresh start, where Hermes's own reading ends. */
export const readsEarlier = (cursor: string | undefined): boolean =>
  cursor?.startsWith(EARLIER) ?? false;

/** Which stored rows from before a conversation was started afresh to read. */
export interface EarlierRows {
  session: string;
  limit: number;
  cursor?: string | undefined;
}

const pageSchema = z.object({ rows: transcriptRowsSchema, cursor: z.string().nullable() });

/**
 * The rows a conversation holds from before a person started it afresh, oldest first, with a
 * `fresh_start` row where each new start began. Hermes keeps them and shows the newest stretch alone.
 */
export async function earlierRows(
  api: Pick<HermesApi, "request">,
  profile: string,
  { session, limit, cursor }: EarlierRows,
): Promise<TranscriptPage> {
  assertProfileName(profile);
  const page = await api.request("POST", "/api/plugins/helpovi/history/earlier", {
    body: { profile, session, limit, ...(cursor ? { cursor } : {}) },
    schema: pageSchema,
  });
  return { rows: page.rows, nextCursor: page.cursor };
}

/** Rendering a long chat as a file reads all of it; Hermes's own client gives it a minute. */
const EXPORT_TIMEOUT_MS = 120_000;
const exportSchema = z.object({ content: z.string(), too_large: z.boolean() });

/** Which conversation to render as a file, and how. */
export interface WholeExport {
  session: string;
  format: ChatExportFormat;
  redact: boolean;
}

/**
 * A whole conversation as a file, as Hermes renders one for saving. Hermes's own `session.export`
 * holds nothing from before a fresh start.
 */
export async function exportWhole(
  api: Pick<HermesApi, "request">,
  profile: string,
  { session, format, redact }: WholeExport,
): Promise<{ content: string; tooLarge: boolean }> {
  assertProfileName(profile);
  const file = await api.request("POST", "/api/plugins/helpovi/history/export", {
    body: { profile, session, format, redact },
    schema: exportSchema,
    timeoutMs: EXPORT_TIMEOUT_MS,
  });
  return { content: file.content, tooLarge: file.too_large };
}
