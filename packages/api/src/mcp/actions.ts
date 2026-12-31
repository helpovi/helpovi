import { call, ORPCError, type AnyProcedure, type AnyRouter } from "@orpc/server";

import {
  areaAbout,
  branchesOf,
  catalogSearch,
  drain,
  FILE_MARK,
  inputOf,
  isAsyncIterable,
  isJson,
  nodeOf,
  problemOf,
  proceduresOf,
  SCHEMA_DEPTH,
  type ActionAccess,
} from "../action-catalog";
import { READ_FIRST } from "../bot-action-lines";
import type { Context } from "../context";
import { appRouter } from "../routers";
import { ASSISTANT_READS } from "./reads";
import { RESULT_MAX, type AssistantRun, type AssistantRuns } from "./runs";
import { GUIDE_SKILL } from "./skills";

// What an outside assistant reaches of the API (ADR-034): every procedure, signed-in ones included,
// with every value it answers, because it acts as the person who agreed. A file goes in and comes
// out as base64 or by a link, and what takes long goes on after the answer (`runs.ts`).

/** One action an assistant can find: the procedure's dotted name, what it does and its input. */
export interface AssistantAction {
  name: string;
  does: string;
  access: ActionAccess;
  /** Whether it only reads, by `ASSISTANT_READS`. */
  reads: boolean;
  /** The file `open_helpovi_skill` opens before this action, for one whose input cannot say enough. */
  read?: { skill: string; file: string };
  /** The input as JSON Schema; null for an action that takes none. */
  input: unknown;
}

type Entry =
  | { action: AssistantAction; procedure: AnyProcedure }
  | { name: string; does: string; refusal: string };

/** The most bytes of one file that stands in an answer; a larger one is answered as a link. */
const FILE_INLINE = 5 * 1024 * 1024;
/**
 * How long a call waits. No client names its own limit and each gives up after about a minute, so
 * work that takes longer goes on and is read with `read_helpovi_run`.
 */
export const RUN_MS = 45_000;
/** How long a live stream is followed: it never ends, so a call answers what came meanwhile. */
const LISTEN_MS = 10_000;
/** How many events of a live stream a call answers. */
const LIVE_EVENTS = 500;

/** The streams that follow something live and never end. */
const LIVE: ReadonlySet<string> = new Set(["bots.events", "groups.events", "live.watch"]);

const OWN_DEVICE =
  "It signs up the app or browser a person holds, with the keys its system made for its notifications, and changes only that device.";

/** The actions that mean nothing without the device that makes them, each with the reason it reads. */
export const NOT_FOR_ASSISTANTS: Readonly<Record<string, string>> = {
  "notifications.register": OWN_DEVICE,
  "notifications.setProgress": OWN_DEVICE,
};

/** What stands for a file in an input's JSON Schema. */
const fileInput = () => ({
  type: "object",
  description:
    "A file: its name, its media type, and its bytes as base64 or as the upload id link_helpovi_file answered.",
  properties: {
    name: { type: "string" },
    type: { type: "string" },
    base64: { type: "string" },
    upload: { type: "string" },
  },
  required: ["name"],
});

/** Every procedure of a router by its dotted name: an action an assistant runs, or why it cannot. */
export function assistantActions(router: AnyRouter): Map<string, Entry> {
  const found = new Map<string, Entry>();
  for (const { name, does, access, procedure } of proceduresOf(router)) {
    const refusal = NOT_FOR_ASSISTANTS[name];
    if (refusal) {
      found.set(name, { name, does, refusal });
      continue;
    }
    try {
      const action = {
        name,
        does,
        access,
        reads: ASSISTANT_READS.has(name),
        ...(READ_FIRST[name] ? { read: { skill: GUIDE_SKILL, file: READ_FIRST[name] } } : {}),
        input: inputOf(procedure, fileInput),
      };
      found.set(name, { action, procedure });
    } catch {
      found.set(name, { name, does, refusal: "Its input cannot be written as JSON." });
    }
  }
  return found;
}

let entries: Map<string, Entry> | null = null;

/** Every procedure of the API by its dotted name, read once. */
function catalog(): Map<string, Entry> {
  entries ??= assistantActions(appRouter);
  return entries;
}

const matching = catalogSearch(catalog);

/**
 * The actions that match `words` best, with their inputs; without words, every area with the names
 * of its actions. An action an assistant cannot run is named with the reason.
 */
export function findAssistantActions(words: string): Record<string, unknown> {
  if (!words) {
    const listed: Record<string, { about: string; actions: string[] }> = {};
    for (const [name, entry] of catalog()) {
      if (!("action" in entry)) continue;
      const area = name.split(".")[0] ?? "";
      listed[area] ??= { about: areaAbout(area), actions: [] };
      listed[area].actions.push(name);
    }
    return {
      areas: listed,
      message: "Call again with words from the area or action you need to see its input.",
    };
  }
  const actions = matching(words).flatMap((name): Record<string, unknown>[] => {
    const entry = catalog().get(name);
    if (!entry) return [];
    return "action" in entry
      ? [{ ...entry.action }]
      : [{ name: entry.name, does: entry.does, unavailable: entry.refusal }];
  });
  if (actions.length === 0)
    return {
      actions,
      message:
        "Nothing matches. Call with no words to see every area and its actions. A service's name matches no action: open_helpovi_skill with file references/connect.md says how one is connected.",
    };
  return {
    actions,
    message:
      "An action with reads true runs with read_helpovi_action, any action with run_helpovi_action. Where an action has read, open that file with open_helpovi_skill first. Access owner needs an owner; the person you act for may not be one.",
  };
}

/** What an assistant's input holds that is no file after all. */
class NotAFile extends Error {}

/** The bytes sent to an upload link, by its id; null when there are none. */
type Sent = (upload: string) => Blob | null;

function fileOf(value: unknown, path: string, sent: Sent): File {
  if (!isJson(value) || typeof value.name !== "string")
    throw new NotAFile(`${path}: a file is an object with name, type, and base64 or upload.`);
  const type = typeof value.type === "string" ? value.type : "application/octet-stream";
  if (typeof value.upload === "string") {
    const blob = sent(value.upload);
    if (!blob)
      throw new NotAFile(
        `${path}: no file arrived for this upload. Ask link_helpovi_file for a link and send the bytes there first.`,
      );
    return new File([blob], value.name, { type });
  }
  const bytes = Buffer.from(typeof value.base64 === "string" ? value.base64 : "", "base64");
  if (bytes.length === 0) throw new NotAFile(`${path}: the file is empty or not base64.`);
  return new File([bytes], value.name, { type });
}

/** `value` with each file its schema marks made from what an assistant sent. */
function withFiles(schema: unknown, value: unknown, sent: Sent): unknown {
  const walk = (inner: unknown, at: unknown, path: string[], depth: number): unknown => {
    const node = nodeOf(inner, schema);
    if (!node || depth > SCHEMA_DEPTH || at === undefined || at === null) return at;
    if (node[FILE_MARK] === true) return fileOf(at, path.join(".") || "input", sent);
    let made: unknown = at;
    for (const branch of branchesOf(node)) made = walk(branch, made, path, depth + 1);
    if (isJson(made) && isJson(node.properties)) {
      const copy = { ...made };
      for (const [key, next] of Object.entries(node.properties))
        if (Object.hasOwn(copy, key)) copy[key] = walk(next, copy[key], [...path, key], depth + 1);
      return copy;
    }
    if (Array.isArray(made) && node.items)
      return made.map((item, index) => walk(node.items, item, [...path, `${index}`], depth + 1));
    return made;
  };
  return walk(schema, value, [], 0);
}

const TEXT_FILE = /^(text\/|application\/(json|csv|xml))/;

/** Makes a link that answers `file`, for one too large to stand in the answer. */
type LinkTo = (file: Blob) => string;

/**
 * The result with each file in it named where it stood: a short text file as its text, a large one
 * as a link, any other collected into `files`, which the answer carries beside the result.
 */
async function withoutBlobs(value: unknown, files: Blob[], linkTo: LinkTo): Promise<unknown> {
  if (value instanceof Blob) {
    const file = value instanceof File ? value.name : null;
    if (TEXT_FILE.test(value.type) && value.size <= RESULT_MAX / 2)
      return { file, type: value.type, text: await value.text() };
    if (value.size > FILE_INLINE)
      return { file, type: value.type, bytes: value.size, url: linkTo(value) };
    files.push(value);
    return { file, type: value.type, bytes: value.size, attached: files.length };
  }
  if (Array.isArray(value))
    return Promise.all(value.map((inner) => withoutBlobs(inner, files, linkTo)));
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    const made: Record<string, unknown> = {};
    for (const [key, inner] of Object.entries(value))
      made[key] = await withoutBlobs(inner, files, linkTo);
    return made;
  }
  return value;
}

/** What a run needs of the endpoint: where it is kept, and the files that travel by link. */
export interface RunPlace {
  runs: AssistantRuns;
  /** The grant the run belongs to, which alone reads it. */
  owner: string;
  sent: Sent;
  linkTo: LinkTo;
}

/**
 * Runs action `name` as the person in `context`, whose present account the procedure's own policy
 * judges. `reads` refuses an action that may change something. Nothing of the input is logged.
 */
export async function runAssistantAction(
  context: Context,
  name: string,
  input: unknown,
  { runs, owner, sent, linkTo }: RunPlace,
  options: {
    reads?: boolean;
    signal?: AbortSignal;
    failed?: (name: string, error: unknown) => void;
  } = {},
): Promise<AssistantRun> {
  const entry = catalog().get(name);
  if (!entry)
    return {
      ok: false,
      problem: `No action named ${name}. Find it with find_helpovi_action.`,
    };
  if (!("action" in entry)) return { ok: false, problem: `${name}: ${entry.refusal}` };
  if (options.reads && !entry.action.reads)
    return {
      ok: false,
      problem: `${name} may change something. Run it with run_helpovi_action.`,
    };
  const work = async (stop: AbortSignal, events: unknown[]): Promise<AssistantRun> => {
    const live = LIVE.has(name);
    const signal = live ? AbortSignal.any([stop, AbortSignal.timeout(LISTEN_MS)]) : stop;
    try {
      const given = withFiles(entry.action.input, input, sent);
      let result: unknown = await call(
        entry.procedure,
        given ?? (entry.action.input ? {} : undefined),
        { context, signal, path: name.split(".") },
      );
      if (isAsyncIterable(result)) {
        const drained = await drain(result, signal, events, live ? LIVE_EVENTS : undefined);
        result = live
          ? { events: drained.events, note: "It never ends. Call it again to go on listening." }
          : drained;
      }
      const files: Blob[] = [];
      return { ok: true, result: await withoutBlobs(result, files, linkTo), files };
    } catch (error) {
      return {
        ok: false,
        problem: stop.aborted
          ? `${name} was stopped. Part of it may have happened: read the state.`
          : problemFor(name, error, false, options.failed),
      };
    }
  };
  return runs.start(owner, RUN_MS, work, options.signal);
}

/**
 * Why a call of `name` came to nothing, as an assistant reads it: what the procedure answered and
 * whose rights it was judged by, or that its time ran out (`late`). `failed` hears any other error.
 */
export function problemFor(
  name: string,
  error: unknown,
  late: boolean,
  failed?: (name: string, error: unknown) => void,
): string {
  if (error instanceof NotAFile) return `${name}: ${error.message}`;
  if (late)
    return `${name} did not answer in ${RUN_MS / 1000} seconds. It may still have happened: read the state before you run it again.`;
  if (!(error instanceof ORPCError)) {
    failed?.(name, error);
    return `${name} failed on the server; nothing more is known.`;
  }
  const problem = `${name}: ${problemOf(error)}`;
  return error.code === "FORBIDDEN"
    ? `${problem} The person you act for may not do this in Helpovi either; an owner can give them the right.`
    : problem;
}
