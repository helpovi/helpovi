import type { AnyRouter } from "@orpc/server";
import { z } from "zod";

import { proceduresOf } from "./action-catalog";

/** What a caller sends to a procedure and gets back, as JSON Schema; null for nothing declared. */
export interface ApiForm {
  input: unknown;
  output: unknown;
}

/** A zod schema as JSON Schema; what JSON cannot carry (a file, a date) reads as anything. */
export function formOf(schema: z.ZodType, io: "input" | "output"): unknown {
  const json = z.toJSONSchema(schema, { io, unrepresentable: "any" });
  delete json.$schema;
  return json;
}

const ITERATOR_DETAILS = "ORPC_EVENT_ITERATOR_DETAILS";

/** The schema of a stream's events, which oRPC keeps under a symbol only its contract package exports. */
function eventsOf(schema: unknown): unknown {
  const standard: unknown =
    typeof schema === "object" && schema !== null && "~standard" in schema
      ? schema["~standard"]
      : null;
  if (typeof standard !== "object" || standard === null) return null;
  const mark = Object.getOwnPropertySymbols(standard).find(
    ({ description }) => description === ITERATOR_DETAILS,
  );
  const details: unknown = mark && Reflect.get(standard, mark);
  return typeof details === "object" && details !== null && "yields" in details
    ? details.yields
    : null;
}

function anyForm(name: string, schema: unknown, io: "input" | "output"): unknown {
  if (!schema) return null;
  if (schema instanceof z.ZodType) return formOf(schema, io);
  const events = eventsOf(schema);
  if (events instanceof z.ZodType) return formOf(events, io);
  throw new Error(`${name}: its ${io} is neither a zod schema nor a stream of one`);
}

/** Every procedure's form by its dotted name, which `pnpm forms:check` compares with the last release. */
export const apiForms = (router: AnyRouter): Record<string, ApiForm> =>
  Object.fromEntries(
    proceduresOf(router).map(({ name, procedure }) => [
      name,
      {
        input: anyForm(name, procedure["~orpc"].inputSchema, "input"),
        output: anyForm(name, procedure["~orpc"].outputSchema, "output"),
      },
    ]),
  );
