import { call, ORPCError, type AnyProcedure, type AnyRouter } from "@orpc/server";

import {
  areaAbout,
  branchesOf,
  catalogSearch,
  clipped,
  drain,
  FILE_MARK,
  hiddenAt,
  inputOf,
  isAsyncIterable,
  isJson,
  nodeOf,
  outputSecretsOf,
  problemOf,
  proceduresOf,
  SCHEMA_DEPTH,
  type ActionAccess,
} from "../action-catalog";
import { READ_FIRST } from "../bot-action-lines";
import type { Context } from "../context";
import { appRouter } from "../routers";
import { ASSISTANT_READS } from "./reads";
import { GUIDE_SKILL } from "./skills";

// What an outside assistant reaches of the API (ADR-034): every procedure, signed-in ones included,
// because it acts as the person who agreed. A file goes in as base64. The few it cannot run need a
// screen, a phone or the person's own device, and each is listed with that reason.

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
  | { action: AssistantAction; procedure: AnyProcedure; hides: readonly string[] }
  | { name: string; does: string; refusal: string };

/** The most bytes of one file an assistant sends or reads back. */
export const FILE_MAX = 5 * 1024 * 1024;
const FILE_MAX_WORDS = `${FILE_MAX / (1024 * 1024)} MB`;
/** The most of a result an assistant reads back, in characters of JSON. */
export const RESULT_MAX = 60_000;
/**
 * How long a call may take. No client names its own limit and each gives up after about a minute,
 * so an action that streams its progress answers with what it reached by then.
 */
export const RUN_MS = 45_000;

const ON_A_SCREEN = "It answers a page that is open on a person's screen.";
const OWN_DEVICE = "It belongs to the device the person holds, which no assistant is.";
const PHONE_SCAN =
  "It shows a code the person scans with their phone, and only Helpovi shows it: they open the Bot's page, Messaging.";

/** The actions an assistant cannot run, each with the reason it reads. */
export const NOT_FOR_ASSISTANTS: Readonly<Record<string, string>> = {
  "bots.events":
    "It follows a chat live and never ends. Read the chat with bots.history, or wait for a reply with the read_bot_reply tool.",
  "groups.events": "It follows a group chat live and never ends. Read it with groups.history.",
  "live.watch":
    "It follows an open app live and never ends. Read what you need with its own action, such as hub.board or board.list.",
  "notifications.register": OWN_DEVICE,
  "notifications.setProgress": OWN_DEVICE,
  "notifications.presence": OWN_DEVICE,
  "notifications.settleCall": "A call rings on the person's own device, which answers it.",
  "voice.live.grant": "A live voice call runs on the person's own device.",
  "voice.live.release": "A live voice call runs on the person's own device.",
  "apps.open":
    "It opens an app on a person's screen. Read and change the app's records with apps.records.list, apps.records.get and their neighbours.",
  "apps.call": ON_A_SCREEN,
  "apps.prompt": ON_A_SCREEN,
  "apps.ask": ON_A_SCREEN,
  "apps.report": ON_A_SCREEN,
  "pages.drawn": ON_A_SCREEN,
  "pages.proof": ON_A_SCREEN,
  "pages.proved": ON_A_SCREEN,
  "views.drawn": ON_A_SCREEN,
  "templates.drawnView": ON_A_SCREEN,
  "computer.takeOver": "A person takes a Bot's screen over with their own keys and pointer.",
  "computer.giveBack": "A person gives back a screen they took over on their own device.",
  "workspaces.open": "It signs the person's own app in to another workspace.",
  "messaging.telegramStart": PHONE_SCAN,
  "messaging.whatsAppStart": PHONE_SCAN,
  "scans.start": PHONE_SCAN,
  "backups.newKey":
    "It shows the recovery key once, and later backups open only with it. The owner makes it in Helpovi, Settings, Backups, and keeps it.",
};

/** Where a person reads a value an action returns hidden, by the action. */
export const HIDDEN_ON: Readonly<Record<string, string>> = {
  "memory.model": "Settings, Memory",
  "memory.setModel": "Settings, Memory",
  "routines.saveHook": "Routines, the routine's own page",
  "messaging.setups": "the Bot's page, Messaging",
};

const hiddenFor = (name: string) =>
  `[hidden: the person reads it in Helpovi, ${HIDDEN_ON[name] ?? "on the page of this setting"}]`;

/** What stands for a file in an input's JSON Schema. */
const fileInput = () => ({
  type: "object",
  description: `A file: its name, its media type and its bytes as base64. At most ${FILE_MAX_WORDS}.`,
  properties: {
    name: { type: "string" },
    type: { type: "string" },
    base64: { type: "string" },
  },
  required: ["name", "base64"],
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
      found.set(name, { action, procedure, hides: outputSecretsOf(procedure) });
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

function fileOf(value: unknown, path: string): File {
  if (!isJson(value) || typeof value.name !== "string" || typeof value.base64 !== "string")
    throw new NotAFile(`${path}: a file is an object with name, type and base64.`);
  const bytes = Buffer.from(value.base64, "base64");
  if (bytes.length === 0) throw new NotAFile(`${path}: the file is empty or not base64.`);
  if (bytes.length > FILE_MAX)
    throw new NotAFile(`${path}: the file is larger than ${FILE_MAX_WORDS}.`);
  const type = typeof value.type === "string" ? value.type : "application/octet-stream";
  return new File([bytes], value.name, { type });
}

/** `value` with each file its schema marks made from the base64 an assistant sent. */
function withFiles(schema: unknown, value: unknown): unknown {
  const walk = (inner: unknown, at: unknown, path: string[], depth: number): unknown => {
    const node = nodeOf(inner, schema);
    if (!node || depth > SCHEMA_DEPTH || at === undefined || at === null) return at;
    if (node[FILE_MARK] === true) return fileOf(at, path.join(".") || "input");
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

/**
 * The result with each file in it named where it stood: a short text file as its text, any other
 * collected into `files`, which the answer carries beside the result.
 */
async function withoutBlobs(value: unknown, files: Blob[]): Promise<unknown> {
  if (value instanceof Blob) {
    const file = value instanceof File ? value.name : null;
    if (TEXT_FILE.test(value.type) && value.size <= RESULT_MAX / 2)
      return { file, type: value.type, text: await value.text() };
    if (value.size > FILE_MAX)
      return {
        file,
        type: value.type,
        bytes: value.size,
        note: `Larger than ${FILE_MAX_WORDS}; the person opens it in Helpovi.`,
      };
    files.push(value);
    return { file, type: value.type, bytes: value.size, attached: files.length };
  }
  if (Array.isArray(value)) return Promise.all(value.map((inner) => withoutBlobs(inner, files)));
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    const made: Record<string, unknown> = {};
    for (const [key, inner] of Object.entries(value)) made[key] = await withoutBlobs(inner, files);
    return made;
  }
  return value;
}

/** What a run answers: the result with the files it holds, or why nothing came of it. */
export type AssistantRun =
  | { ok: true; result: unknown; files: Blob[] }
  | { ok: false; problem: string };

/**
 * Runs action `name` as the person in `context`, whose present account the procedure's own policy
 * judges. `reads` refuses an action that may change something. Nothing of the input is logged.
 */
export async function runAssistantAction(
  context: Context,
  name: string,
  input: unknown,
  options: {
    reads?: boolean;
    signal?: AbortSignal;
    failed?: (name: string, error: unknown) => void;
  },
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
  const deadline = AbortSignal.timeout(RUN_MS);
  const signal = options.signal ? AbortSignal.any([deadline, options.signal]) : deadline;
  try {
    const given = withFiles(entry.action.input, input);
    let result: unknown = await call(
      entry.procedure,
      given ?? (entry.action.input ? {} : undefined),
      { context, signal, path: name.split(".") },
    );
    if (isAsyncIterable(result)) {
      const drained = await drain(result, signal);
      result = drained.finished
        ? drained
        : {
            ...drained,
            note: `It still runs after ${RUN_MS / 1000} seconds. Read how it goes with the reading action of its area before you start it again.`,
          };
    }
    const shown = entry.hides.reduce(
      (at, path) => hiddenAt(at, path.split("."), hiddenFor(name)),
      result,
    );
    const files: Blob[] = [];
    return { ok: true, result: clipped(await withoutBlobs(shown, files), RESULT_MAX), files };
  } catch (error) {
    return { ok: false, problem: problemFor(name, error, deadline.aborted, options.failed) };
  }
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
