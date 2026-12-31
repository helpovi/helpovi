import { z } from "zod";

import { HermesApiError, type HermesApi } from "./api";
import { PLUGIN } from "./plugin-links";

// The memory service's model calls (ADR-026), answered by Helpovi's Hermes plugin on the API host
// with a model service Hermes holds: Hermes resolves and renews the credential and adapts the call
// to the service's own API, so no key reaches the server.

type Api = Pick<HermesApi, "request">;

/** The service and model a call runs on, as Hermes names them. */
export interface ModelRoute {
  service: string;
  model: string;
}

const count = z.number().int().nonnegative().catch(0);

/** What one call used, with Hermes's cost estimate; null when Hermes has no price for the model. */
export const modelCallUsageSchema = z.object({
  input_tokens: count,
  output_tokens: count,
  cache_read_tokens: count,
  reasoning_tokens: count,
  cost_usd: z.number().nonnegative().nullable(),
});
export type ModelCallUsage = z.infer<typeof modelCallUsageSchema>;

/** An OpenAI chat completion; the server hands it to the memory service as it came. */
const completionSchema = z.looseObject({
  id: z.string(),
  model: z.string(),
  created: z.number(),
  choices: z.array(
    z.looseObject({
      index: z.number().int(),
      finish_reason: z.string().nullish(),
      message: z.looseObject({
        role: z.string(),
        content: z.string().nullish(),
        tool_calls: z
          .array(
            z.looseObject({
              id: z.string(),
              type: z.string(),
              function: z.looseObject({ name: z.string(), arguments: z.string() }),
            }),
          )
          .nullish(),
      }),
    }),
  ),
});
export type ChatCompletion = z.infer<typeof completionSchema>;

const embeddingsSchema = z.looseObject({
  data: z.array(z.looseObject({ index: z.number().int(), embedding: z.unknown() })),
  model: z.string().optional(),
});
export type Embeddings = z.infer<typeof embeddingsSchema>;

// A dream runs a few minutes; the plugin stops its own call at 600 s.
const CALL_TIMEOUT_MS = 610_000;

/** Runs one chat completion request on `route`; `request` is the OpenAI-shaped body, model aside. */
export function chat(
  api: Api,
  route: ModelRoute,
  request: Record<string, unknown>,
  timeoutMs = CALL_TIMEOUT_MS,
): Promise<{ completion: ChatCompletion; usage: ModelCallUsage }> {
  return api.request("POST", `/api/plugins/${PLUGIN}/memory-model/chat`, {
    body: { provider: route.service, model: route.model, request },
    schema: z.object({ completion: completionSchema, usage: modelCallUsageSchema }),
    timeoutMs,
  });
}

/** A model that was not loaded yet takes a while to answer its first call. */
const TRIAL_TIMEOUT_MS = 45_000;
const TRIAL = { messages: [{ role: "user", content: "Call the tool ready once, with ok true." }] };
const TRIAL_TOOL = {
  type: "function",
  function: {
    name: "ready",
    description: "Says that you are ready.",
    parameters: { type: "object", properties: { ok: { type: "boolean" } }, required: ["ok"] },
  },
};
/** How a service says that it does not take the request it was sent, rather than that it is busy. */
const NOT_TAKEN = new Set([400, 404, 422, 501]);

/**
 * Whether the model on `route` uses a tool when it is asked to, which every Bot's work needs, from
 * one short call. Null when nobody can say: it did not answer in time, or it answers nothing at all.
 */
export async function usesTools(api: Api, route: ModelRoute): Promise<boolean | null> {
  try {
    const { completion } = await chat(
      api,
      route,
      { ...TRIAL, tools: [TRIAL_TOOL] },
      TRIAL_TIMEOUT_MS,
    );
    const said = completion.choices[0]?.message;
    if (said?.tool_calls?.length) return true;
    return said?.content?.trim() ? false : null;
  } catch (error) {
    if (!(error instanceof HermesApiError && NOT_TAKEN.has(error.status))) return null;
  }
  // It refused: over the tool when it answers the same words without one.
  return chat(api, route, TRIAL, TRIAL_TIMEOUT_MS).then(
    () => false,
    () => null,
  );
}

const embeddingModelsSchema = z.object({
  embeds: z.boolean(),
  models: z.array(
    z.object({
      id: z.string().min(1).max(256),
      name: z.string().max(200),
      price: z.number().nonnegative().nullable(),
      context: z.number().int().positive().nullable(),
    }),
  ),
});

/**
 * Whether `service` makes embeddings through Hermes (a plan's sign-in Hermes adapts to another API
 * does not), and the embedding models it offers: OpenRouter's own list, or what Hermes's model
 * catalog holds for another service. Empty for a service no catalog describes.
 */
export function embeddingModels(
  api: Api,
  service: string,
): Promise<z.infer<typeof embeddingModelsSchema>> {
  return api.request("GET", `/api/plugins/${PLUGIN}/memory-model/embedding-models`, {
    query: { provider: service },
    schema: embeddingModelsSchema,
  });
}

/** Embeds `input` (a text or a list of texts) on `route`. */
export function embed(
  api: Api,
  route: ModelRoute,
  input: unknown,
  options: { dimensions?: number; encodingFormat?: "float" | "base64" } = {},
): Promise<{ embeddings: Embeddings; usage: ModelCallUsage }> {
  return api.request("POST", `/api/plugins/${PLUGIN}/memory-model/embeddings`, {
    body: {
      provider: route.service,
      model: route.model,
      input,
      ...(options.dimensions ? { dimensions: options.dimensions } : {}),
      ...(options.encodingFormat ? { encoding_format: options.encodingFormat } : {}),
    },
    schema: z.object({ embeddings: embeddingsSchema, usage: modelCallUsageSchema }),
    timeoutMs: CALL_TIMEOUT_MS,
  });
}
