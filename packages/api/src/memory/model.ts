import { randomBytes, timingSafeEqual } from "node:crypto";

import type { Database } from "@helpovi/db";
import { memoryModel as memoryModelTable, memoryUsage } from "@helpovi/db/schema/memory";
import { HermesApiError, memoryModel, type HermesApi } from "@helpovi/hermes";
import { HONCHO_DIMENSIONS } from "@helpovi/installer/honcho";
import { eq, gte } from "drizzle-orm";
import { z } from "zod";

import { companyHold } from "../company/meter";
import type { MemoryModelCause } from "../schemas/missing-parts";
import { addedUsage, localDay, meteredUsageRow, type MeteredUsageRow } from "../company/usage";

// The models the memory service works with (ADR-026). Honcho's OpenAI client is pointed at
// `MEMORY_MODEL_BASE` on this server with the row's key; each call runs on the model the company
// picked, through Helpovi's Hermes plugin, and is summed into `memory_usage` for the Usage page.

export const MODEL_ROW = "memory-model";

/** The base URL Honcho's OpenAI client is given; it calls `/chat/completions` and `/embeddings`. */
export const MEMORY_MODEL_BASE = "/memory-model/v1";
const DEFAULT_PORT = 5731;
const LOOPBACK_HOSTS = new Set(["127.0.0.1", "localhost", "[::1]"]);

/** The address Honcho is given to reach memory's models: this server, on this computer. */
export const modelAddress = (port: number | undefined): string =>
  `http://127.0.0.1:${port ?? DEFAULT_PORT}${MEMORY_MODEL_BASE}`;

/** Whether `url` is this server on this computer, as the model address is, rather than a Honcho. */
export function isOwnAddress(url: string, port: number | undefined): boolean {
  const parsed = URL.parse(url);
  if (!parsed || !LOOPBACK_HOSTS.has(parsed.hostname)) return false;
  const at = parsed.port ? Number(parsed.port) : parsed.protocol === "https:" ? 443 : 80;
  return at === (port ?? DEFAULT_PORT);
}
export const MEMORY_CHAT_ROUTE = `${MEMORY_MODEL_BASE}/chat/completions`;
export const MEMORY_EMBEDDINGS_ROUTE = `${MEMORY_MODEL_BASE}/embeddings`;

export type ModelRow = typeof memoryModelTable.$inferSelect;
type Kind = "chat" | "embedding";

export async function readModelRow(db: Pick<Database, "select">): Promise<ModelRow | null> {
  const [row] = await db
    .select()
    .from(memoryModelTable)
    .where(eq(memoryModelTable.id, MODEL_ROW))
    .limit(1);
  return row ?? null;
}

/** The row, made with a new key the first time it is asked for. */
export async function ensureModelRow(db: Database): Promise<ModelRow> {
  await db
    .insert(memoryModelTable)
    .values({ id: MODEL_ROW, key: randomBytes(32).toString("base64url") })
    .onConflictDoNothing();
  const row = await readModelRow(db);
  if (!row) throw new Error("The memory model row was not written.");
  return row;
}

export const routeOf = (row: ModelRow | null, kind: Kind): memoryModel.ModelRoute | null => {
  const service = kind === "chat" ? row?.chatService : row?.embeddingService;
  const model = kind === "chat" ? row?.chatModel : row?.embeddingModel;
  return service && model ? { service, model } : null;
};

/**
 * The search model offered first for a service: it answers at Honcho's vector size, reads many
 * languages and costs little.
 */
const RECOMMENDED_EMBEDDING = new Map([
  ["openrouter", "qwen/qwen3-embedding-8b"],
  ["openai", "text-embedding-3-small"],
]);
export const recommendedEmbedding = (service: string): string | null =>
  RECOMMENDED_EMBEDDING.get(service) ?? null;

/** What one short test call said of an embedding model. */
export type EmbeddingTrial = "works" | "refused" | "wrongSize";

/**
 * Tries `route` with one short call at Honcho's vector size and records its usage, so a model that
 * cannot serve memory is refused when it is picked rather than in every memory write.
 */
export async function tryEmbeddingModel(
  db: Database,
  api: Pick<HermesApi, "request">,
  route: memoryModel.ModelRoute,
): Promise<EmbeddingTrial> {
  if (await companyHold(db)) return "refused";
  let answer: Awaited<ReturnType<typeof memoryModel.embed>>;
  try {
    answer = await memoryModel.embed(api, route, "Helpovi memory", {
      dimensions: HONCHO_DIMENSIONS,
      encodingFormat: "float",
    });
  } catch (error) {
    if (error instanceof HermesApiError) return "refused";
    throw error;
  }
  await recordModelUsage(db, "embedding", route, answer.usage);
  const vector = answer.embeddings.data[0]?.embedding;
  return Array.isArray(vector) && vector.length === HONCHO_DIMENSIONS ? "works" : "wrongSize";
}

/** Adds one call's usage to its day's sum. */
export async function recordModelUsage(
  db: Database,
  kind: Kind,
  route: memoryModel.ModelRoute,
  usage: memoryModel.ModelCallUsage,
  now = Date.now(),
): Promise<void> {
  const used = {
    calls: 1,
    inputTokens: usage.input_tokens,
    outputTokens: usage.output_tokens,
    cacheReadTokens: usage.cache_read_tokens,
    reasoningTokens: usage.reasoning_tokens,
    cost: usage.cost_usd ?? 0,
  };
  await db
    .insert(memoryUsage)
    .values({
      day: localDay(now, 0),
      kind,
      service: route.service,
      model: route.model,
      ...used,
    })
    .onConflictDoUpdate({
      target: [memoryUsage.day, memoryUsage.kind, memoryUsage.service, memoryUsage.model],
      set: addedUsage(memoryUsage, used),
    });
}

/** The memory service's usage over the last `days`, per day, service and model. */
export async function memoryUsageOver(
  db: Pick<Database, "select">,
  days: number,
  now = Date.now(),
): Promise<MeteredUsageRow[]> {
  const rows = await db
    .select()
    .from(memoryUsage)
    .where(gte(memoryUsage.day, localDay(now, days - 1)));
  return rows.map(meteredUsageRow);
}

const LOOPBACK = new Set(["127.0.0.1", "::1", "::ffff:127.0.0.1"]);

/** An error the way an OpenAI client reads one, so Honcho retries or gives up on its own terms. */
const failure = (status: number, message: string, type = "invalid_request_error") =>
  Response.json(
    { error: { message, type, code: null, param: null } },
    { status, headers: { "cache-control": "no-store" } },
  );

const sameKey = (given: string, expected: string): boolean => {
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
};

const chatBodySchema = z.looseObject({
  messages: z.array(z.unknown()).min(1),
  stream: z.boolean().nullish(),
  stream_options: z.looseObject({ include_usage: z.boolean().nullish() }).nullish(),
});

const embeddingBodySchema = z.object({
  input: z.union([z.string(), z.array(z.string()).min(1).max(2048)]),
  dimensions: z.number().int().positive().max(8192).nullish(),
  encoding_format: z.enum(["float", "base64"]).nullish(),
});

type Embedded = Awaited<ReturnType<typeof memoryModel.embed>>;

/**
 * Embeddings of one text answered lately. A recall asks Honcho once per memory a Bot reads, and
 * Honcho embeds the turn's message for each, so the same text arrives several times at once.
 */
const EMBEDDED_FRESH_MS = 60_000;
const EMBEDDED_KEPT = 256;
type EmbeddingCache = Map<string, { at: number; answer: Promise<Embedded> }>;
const embeddingCaches = new WeakMap<Database, EmbeddingCache>();

/** The answer for `key` asked within the last minute, if any; a failed one is not kept. */
function embeddedBefore(db: Database, key: string): Promise<Embedded> | undefined {
  const embedded = embeddingCaches.get(db);
  const known = embedded?.get(key);
  if (known && Date.now() - known.at < EMBEDDED_FRESH_MS) return known.answer;
  embedded?.delete(key);
  return undefined;
}

function keepEmbedded(db: Database, key: string, answer: Promise<Embedded>): void {
  const embedded: EmbeddingCache = embeddingCaches.get(db) ?? new Map();
  embeddingCaches.set(db, embedded);
  embedded.set(key, { at: Date.now(), answer });
  answer.catch(() => embedded.delete(key));
  for (const oldest of embedded.keys()) {
    if (embedded.size <= EMBEDDED_KEPT) break;
    embedded.delete(oldest);
  }
}

/** The last failure of each kind of call since that kind last answered. */
export interface ModelTrouble {
  cause: MemoryModelCause;
  at: number;
  /** How many calls failed for it in a row. */
  times: number;
}
const troubles = new WeakMap<Database, Map<Kind, ModelTrouble>>();

/** Keeps why a call failed, never what it held; null forgets it, as an answer or a new model does. */
export function noteModelCall(db: Database, kind: Kind, cause: MemoryModelCause | null): void {
  const kept = troubles.get(db) ?? new Map<Kind, ModelTrouble>();
  troubles.set(db, kept);
  const last = kept.get(kind);
  if (!cause) kept.delete(kind);
  else
    kept.set(kind, {
      cause,
      at: Date.now(),
      times: last?.cause === cause ? last.times + 1 : 1,
    });
}

/** What in Helpovi itself keeps a kind of call from its model now. */
const heldBy = async (db: Database, row: ModelRow, kind: Kind) =>
  routeOf(row, kind) ? await companyHold(db) : ("noModel" as const);

/** Why Honcho's calls of this kind fail; what ended since without a new call no longer counts. */
export async function modelTrouble(db: Database, kind: Kind): Promise<ModelTrouble | null> {
  const known = troubles.get(db)?.get(kind);
  if (!known) return null;
  if (known.cause !== "noModel" && known.cause !== "paused" && known.cause !== "limit")
    return known;
  const row = await readModelRow(db);
  return row && (await heldBy(db, row, kind)) === known.cause ? known : null;
}

/** A model that failed once may have had a slow moment; this many in a row is a model that is down. */
const DOWN_AFTER = 3;

/** Why memory learns nothing new, or null while its thinking model works. */
export async function notLearning(db: Database): Promise<MemoryModelCause | null> {
  const trouble = await modelTrouble(db, "chat");
  return trouble && (trouble.cause !== "modelFailing" || trouble.times >= DOWN_AFTER)
    ? trouble.cause
    : null;
}

/** The plugin passes the provider's own status on, and answers 409 for a service it cannot sign in to. */
function causeOf(error: unknown): MemoryModelCause {
  const status = error instanceof HermesApiError ? error.status : null;
  if (status === 402) return "modelCredit";
  return status === 401 || status === 403 || status === 409 ? "modelRefused" : "modelFailing";
}

/** The plugin's refusal in the status an OpenAI client acts on: retry a limit, report the rest. */
function refused(error: unknown): Response {
  if (!(error instanceof HermesApiError)) throw error;
  const detail = z.object({ detail: z.string() }).safeParse(error.detail);
  const message = detail.success ? detail.data.detail : "The model service did not answer.";
  if (error.status === 409) return failure(503, message, "server_error");
  if (error.status === 429) return failure(429, message, "rate_limit_error");
  if (error.status >= 400 && error.status < 500) return failure(error.status, message);
  return failure(502, message, "server_error");
}

/** A finished completion sent as the stream an OpenAI client asked for, in one go. */
function asStream(completion: memoryModel.ChatCompletion, includeUsage: boolean): Response {
  const base = {
    id: completion.id,
    object: "chat.completion.chunk",
    created: completion.created,
    model: completion.model,
  };
  const chunks: unknown[] = [];
  for (const choice of completion.choices) {
    const calls = choice.message.tool_calls ?? [];
    chunks.push({
      ...base,
      choices: [
        {
          index: choice.index,
          delta: {
            role: "assistant",
            content: choice.message.content ?? "",
            ...(calls.length
              ? { tool_calls: calls.map((call, index) => ({ index, ...call })) }
              : {}),
          },
          finish_reason: null,
        },
      ],
    });
    chunks.push({
      ...base,
      choices: [{ index: choice.index, delta: {}, finish_reason: choice.finish_reason ?? "stop" }],
    });
  }
  if (includeUsage) chunks.push({ ...base, choices: [], usage: completion.usage });
  const body = `${chunks.map((chunk) => `data: ${JSON.stringify(chunk)}\n\n`).join("")}data: [DONE]\n\n`;
  return new Response(body, {
    headers: { "content-type": "text/event-stream", "cache-control": "no-store" },
  });
}

/**
 * Answers one of the memory service's model calls (`MEMORY_CHAT_ROUTE`, `MEMORY_EMBEDDINGS_ROUTE`):
 * only from this machine, not relayed by a proxy, with the row's key, and only for a kind of call
 * the company has picked a model for.
 */
export async function handleMemoryModelCall(
  request: Request,
  options: {
    kind: Kind;
    remote: string | undefined;
    db: Database;
    hermes: () => Promise<{ api: Pick<HermesApi, "request"> }>;
  },
): Promise<Response> {
  const relayed = request.headers.has("x-forwarded-for") || request.headers.has("cf-connecting-ip");
  if (!options.remote || !LOOPBACK.has(options.remote) || relayed)
    return failure(403, "The memory model route answers this machine only.");
  const row = await readModelRow(options.db);
  const bearer = /^Bearer (.+)$/.exec(request.headers.get("authorization") ?? "")?.[1];
  if (!row || !bearer || !sameKey(bearer, row.key))
    return failure(401, "The memory model key is missing or out of date.", "authentication_error");
  const route = routeOf(row, options.kind);
  const held = await heldBy(options.db, row, options.kind);
  if (held) noteModelCall(options.db, options.kind, held);
  if (!route)
    return failure(
      503,
      `No ${options.kind} model is picked for memory in Helpovi.`,
      "server_error",
    );
  if (held === "paused") return failure(503, "Company work is paused.", "server_error");
  if (held === "limit") return failure(429, "The company reached its budget.", "rate_limit_error");
  const json: unknown = await request.json().catch(() => null);
  const hub = await options.hermes();

  if (options.kind === "embedding") {
    const body = embeddingBodySchema.safeParse(json);
    if (!body.success) return failure(400, "The embedding request is not one Helpovi reads.");
    const { input, dimensions, encoding_format: format } = body.data;
    // Only one text is asked again; a batch is a write's new facts.
    const key =
      typeof input === "string"
        ? JSON.stringify([route.service, route.model, dimensions ?? null, format ?? null, input])
        : null;
    const before = key ? embeddedBefore(options.db, key) : undefined;
    try {
      const call =
        before ??
        memoryModel.embed(hub.api, route, input, {
          dimensions: dimensions ?? undefined,
          encodingFormat: format ?? undefined,
        });
      if (key && !before) keepEmbedded(options.db, key, call);
      const { embeddings, usage } = await call;
      if (!before) noteModelCall(options.db, "embedding", null);
      // The call that was made counts its tokens once; an answer given again cost nothing.
      if (!before) await recordModelUsage(options.db, "embedding", route, usage);
      const tokens = before ? 0 : usage.input_tokens;
      return Response.json({
        ...embeddings,
        object: "list",
        model: route.model,
        usage: { prompt_tokens: tokens, total_tokens: tokens },
      });
    } catch (error) {
      noteModelCall(options.db, "embedding", causeOf(error));
      return refused(error);
    }
  }

  const body = chatBodySchema.safeParse(json);
  if (!body.success) return failure(400, "The chat request is not one Helpovi reads.");
  const { stream, stream_options: streamOptions, ...rest } = body.data;
  try {
    const { completion, usage } = await memoryModel.chat(hub.api, route, rest);
    noteModelCall(options.db, "chat", null);
    await recordModelUsage(options.db, "chat", route, usage);
    return stream
      ? asStream(completion, streamOptions?.include_usage === true)
      : Response.json(completion);
  } catch (error) {
    noteModelCall(options.db, "chat", causeOf(error));
    return refused(error);
  }
}
