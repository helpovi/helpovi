import {
  isProcedure,
  isStartWithMiddlewares,
  ValidationError,
  type AnyMiddleware,
  type AnyProcedure,
  type AnyRouter,
  type ORPCError,
} from "@orpc/server";
import { z } from "zod";

import { ACTION_LINES } from "./bot-action-lines";
import { actionSearch } from "./bot-action-search";
import {
  personProcedure,
  signedInOwnerProcedure,
  signedInProcedure,
  superadminProcedure,
} from "./index";
import { OWN_KEY_MARK, SECRET_MARK, SOME_SECRETS } from "./schemas/secret";

// The API read as a catalog of actions: every procedure by its dotted name, with what it does, who
// must ask for it and its input as JSON Schema. Bots find and run actions through it (`bot-calls.ts`),
// and so do outside assistants (`mcp/`, ADR-034). Each caller words its own refusals.

/** Who must have asked for an action: anyone the policy lets, a person, or an owner. */
export type ActionAccess = "anyone" | "person" | "owner";

export type Json = Record<string, unknown>;

export const isJson = (value: unknown): value is Json =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** The most of a result a caller reads back, in characters of JSON. */
export const RESULT_MAX = 24_000;
/** How many of a stream's last events the result keeps. */
const EVENTS_KEPT = 20;

/**
 * Who must ask for a procedure, from the builder it starts with; a public one is anyone's.
 * `signedIn` marks what holds a person's own sign-in or writes in their name.
 */
export function procedureAccess(procedure: AnyProcedure): {
  access: ActionAccess;
  signedIn: boolean;
} {
  const has = (builder: { "~orpc": { middlewares: readonly AnyMiddleware[] } }) =>
    isStartWithMiddlewares(procedure["~orpc"].middlewares, builder["~orpc"].middlewares);
  if (has(signedInOwnerProcedure)) return { access: "owner", signedIn: true };
  if (has(signedInProcedure)) return { access: "person", signedIn: true };
  if (has(superadminProcedure)) return { access: "owner", signedIn: false };
  return { access: has(personProcedure) ? "person" : "anyone", signedIn: false };
}

const areas: Readonly<Record<string, { about: string; actions: unknown }>> = ACTION_LINES;

/** What the area of an action holds, such as `board` for `board.create`; empty for an unknown one. */
export const areaAbout = (name: string): string => areas[name.split(".")[0] ?? ""]?.about ?? "";

/** A catalog entry as its search reads it: an action, or one the caller cannot run. */
type Findable = { action: { does: string; input: unknown } } | { does: string };

/** A search over a catalog by a caller's words, the best match first, indexed at its first use. */
export function catalogSearch(
  catalog: () => ReadonlyMap<string, Findable>,
): (words: string) => string[] {
  let search: ((words: string) => string[]) | null = null;
  return (words) => {
    search ??= actionSearch(
      [...catalog()].map(([name, entry]) => {
        const { does, input } =
          "action" in entry ? entry.action : { does: entry.does, input: null };
        return { name, does, area: areaAbout(name), input };
      }),
    );
    return search(words);
  };
}

/** The line of the procedure at `path`; empty for a router that is not the app's. */
function lineOf([area = "", ...rest]: readonly string[]): string {
  const line = rest.reduce<unknown>(
    (at, key) => (isJson(at) ? at[key] : undefined),
    areas[area]?.actions,
  );
  return typeof line === "string" ? line : "";
}

/** One procedure of a router as the catalog reads it. */
export interface CatalogProcedure {
  /** The dotted name, such as `board.create`. */
  name: string;
  does: string;
  access: ActionAccess;
  signedIn: boolean;
  procedure: AnyProcedure;
}

/** Every procedure of a router by its dotted name, in the router's order. */
export function proceduresOf(router: AnyRouter): CatalogProcedure[] {
  const found: CatalogProcedure[] = [];
  const walk = (inner: AnyRouter, path: string[]) => {
    if (isProcedure(inner)) {
      found.push({
        name: path.join("."),
        does: lineOf(path),
        ...procedureAccess(inner),
        procedure: inner,
      });
      return;
    }
    for (const [key, next] of Object.entries(inner)) walk(next as AnyRouter, [...path, key]);
  };
  walk(router, []);
  return found;
}

/** Marks a file in an input's JSON Schema, for a caller that sends files as text. */
export const FILE_MARK = "x-helpovi-file";

/**
 * The input as JSON Schema, null for none. `file` writes what stands for a file input; without it
 * a file throws, for a caller whose JSON cannot carry one. Dates and custom types throw.
 */
export function inputOf(procedure: AnyProcedure, file?: () => Json): unknown {
  const schema = procedure["~orpc"].inputSchema;
  if (!schema) return null;
  if (!(schema instanceof z.ZodType)) throw new Error("not a zod schema");
  // zod writes a file as a binary string, which JSON cannot carry.
  const json = z.toJSONSchema(schema, {
    io: "input",
    override: (ctx) => {
      if (ctx.zodSchema._zod.def.type !== "file") return;
      if (!file) throw new Error("a file input");
      for (const key of Object.keys(ctx.jsonSchema)) Reflect.deleteProperty(ctx.jsonSchema, key);
      Object.assign(ctx.jsonSchema, file(), { [FILE_MARK]: true });
    },
  });
  delete json.$schema;
  return json;
}

/** The output's fields marked secret, by dotted path, which a result shows hidden. */
export function outputSecretsOf(procedure: AnyProcedure): string[] {
  const schema = procedure["~orpc"].outputSchema;
  if (!(schema instanceof z.ZodType)) return [];
  // An output may hold what JSON Schema cannot (a file, a date); those parts carry no mark.
  return secretFields(z.toJSONSchema(schema, { io: "output", unrepresentable: "any" })).fixed;
}

/** `value` with the secret at `keys` replaced by `shown`, copying only the objects on the way to it. */
export function hiddenAt(value: unknown, keys: readonly string[], shown: string): unknown {
  const [key, ...rest] = keys;
  if (key === undefined || !isJson(value) || !Object.hasOwn(value, key)) return value;
  const inner = value[key];
  return {
    ...value,
    [key]: rest.length > 0 ? hiddenAt(inner, rest, shown) : filled(inner) ? shown : inner,
  };
}

/** How deep a schema is followed; a schema that refers to itself ends here. */
export const SCHEMA_DEPTH = 16;
const BRANCHES = ["anyOf", "oneOf", "allOf"] as const;

/** A JSON Schema node, with a reference into the schema's own definitions followed. */
export function nodeOf(schema: unknown, root: unknown): Json | null {
  if (!isJson(schema)) return null;
  const ref = typeof schema.$ref === "string" ? /^#\/\$defs\/(.+)$/.exec(schema.$ref) : null;
  if (!ref?.[1]) return schema;
  const defs = isJson(root) ? root.$defs : null;
  const named = isJson(defs) ? defs[ref[1]] : null;
  return isJson(named) ? named : null;
}

export const branchesOf = (node: Json): unknown[] =>
  BRANCHES.flatMap((key) => (Array.isArray(node[key]) ? node[key] : []));

/** The secret fields of an input: those marked outright, and the records marked per key. */
export interface SecretFields {
  fixed: string[];
  open: string[];
  /** Those a Bot may hand over itself, as the catalog writes them (`values.*` for a record). */
  own: string[];
}

export function secretFields(schema: unknown): SecretFields {
  const fixed = new Set<string>();
  const open = new Set<string>();
  const own = new Set<string>();
  const walk = (inner: unknown, path: string[], depth: number) => {
    const node = nodeOf(inner, schema);
    if (!node || depth > SCHEMA_DEPTH) return;
    if (node[OWN_KEY_MARK] === true)
      own.add([...path, ...(node[SECRET_MARK] === SOME_SECRETS ? ["*"] : [])].join("."));
    if (node[SECRET_MARK] === true) fixed.add(path.join("."));
    else if (node[SECRET_MARK] === SOME_SECRETS) open.add(path.join("."));
    else {
      for (const branch of branchesOf(node)) walk(branch, path, depth + 1);
      if (isJson(node.properties))
        for (const [key, next] of Object.entries(node.properties))
          walk(next, [...path, key], depth + 1);
    }
  };
  walk(schema, [], 0);
  // A secret that is the whole input, or sits in a list, has no path a card could name.
  return {
    fixed: [...fixed].filter(Boolean),
    open: [...open].filter(Boolean),
    own: [...own].filter(Boolean),
  };
}

export const filled = (value: unknown) => value !== undefined && value !== null && value !== "";

/** Whether a union's branch is another kind than the value's: its constant field differs. */
export function otherBranch(node: Json, value: unknown): boolean {
  if (!isJson(value) || !isJson(node.properties)) return false;
  return Object.entries(node.properties).some(
    ([key, inner]) => isJson(inner) && "const" in inner && value[key] !== inner.const,
  );
}

/** The marked fields `value` fills, by dotted path. An empty value fills none: it keeps what is saved. */
export function filledSecrets(schema: unknown, value: unknown): string[] {
  const found = new Set<string>();
  const walk = (inner: unknown, at: unknown, path: string[], depth: number) => {
    const node = nodeOf(inner, schema);
    if (!node || depth > SCHEMA_DEPTH || !filled(at)) return;
    if (node[SECRET_MARK] === true) {
      found.add(path.join(".") || "input");
      return;
    }
    for (const branch of branchesOf(node)) {
      const next = nodeOf(branch, schema);
      if (next && !otherBranch(next, at)) walk(next, at, path, depth + 1);
    }
    if (isJson(at) && isJson(node.properties))
      for (const [key, next] of Object.entries(node.properties))
        if (Object.hasOwn(at, key)) walk(next, at[key], [...path, key], depth + 1);
    if (Array.isArray(at) && node.items)
      for (const item of at) walk(node.items, item, path, depth + 1);
  };
  walk(schema, value, [], 0);
  return [...found];
}

export function isAsyncIterable(value: unknown): value is AsyncIterable<unknown> {
  return typeof value === "object" && value !== null && Symbol.asyncIterator in value;
}

/**
 * Reads a stream of progress to its end, or until the run's time is up, keeping its last events.
 * They gather in `events`, which a caller may read meanwhile.
 */
export async function drain(
  stream: AsyncIterable<unknown>,
  signal: AbortSignal,
  events: unknown[] = [],
  kept = EVENTS_KEPT,
) {
  try {
    for await (const event of stream) {
      events.push(event);
      if (events.length > kept) events.shift();
      if (signal.aborted) break;
    }
  } catch (error) {
    if (!signal.aborted) throw error;
  }
  return { events, finished: !signal.aborted };
}

/** The result when its JSON is at most `max` characters, else the start of that JSON. */
export function clipped(result: unknown, max = RESULT_MAX): unknown {
  const json = JSON.stringify(result ?? null);
  if (json.length <= max) return result ?? null;
  return {
    clipped: `${json.slice(0, max)}…`,
    note: "The result was longer; ask for less (a page, a filter) to read the rest.",
  };
}

/** What a procedure answered when it refused: where its input does not fit, or its own error. */
export function problemOf(error: ORPCError<string, unknown>): string {
  if (error.cause instanceof ValidationError) return misfitOf(error.cause.issues);
  return `${error.code}${error.message ? `: ${error.message}` : ""}`;
}

/** Where an input does not fit its schema, field by field. */
export function misfitOf(
  issues: readonly {
    message: string;
    path?: readonly (PropertyKey | { key: PropertyKey })[] | undefined;
  }[],
): string {
  return `the input does not fit: ${issues
    .map((issue) => {
      const path = (issue.path ?? []).map((step) =>
        typeof step === "object" ? String(step.key) : String(step),
      );
      return `${path.join(".") || "input"}: ${issue.message}`;
    })
    .join("; ")}`;
}
