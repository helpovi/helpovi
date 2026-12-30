import { actionsOf } from "./bot-calls";
import { appRouter } from "./routers";

// The actions a Bot runs most are named in `run_helpovi_action`'s own description with their input,
// so the first call can run one without a search. Helpovi's Hermes plugin reads them from
// `hermes-plugin/direct_actions.json`, which `pnpm --filter @helpovi/api bot-tools` writes from the
// router; the plugin loads without a server, so it cannot ask for them.

/**
 * The actions named with their input, the most used first. Each is one every turn may ask for
 * (`anyone`) with no secret field, so its line never promises what a turn's rights refuse outright.
 * The choice follows the recorded evaluation turns and a Bot's daily work: shared files, routines,
 * the board, the goals and who is on the team.
 */
export const DIRECT_ACTIONS = [
  "routines.list",
  "files.readText",
  "organization.chart",
  "bots.list",
  "board.card",
  "files.search",
  "goals.state",
  "files.writeText",
] as const;

/** One action as `run_helpovi_action`'s description names it. */
export interface DirectAction {
  action: string;
  does: string;
  /** The input's fields in one line, such as `{botId: string, limit?: integer}`; `{}` for none. */
  input: string;
}

type Json = Record<string, unknown>;
const isJson = (value: unknown): value is Json =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** A field's kind in a word; a wrong value answers with the whole schema, so limits stay out. */
function kindOf(schema: unknown): string {
  if (!isJson(schema)) return "any";
  if (Array.isArray(schema.enum))
    return schema.enum.map((each) => JSON.stringify(each)).join(" | ");
  if ("const" in schema) return JSON.stringify(schema.const);
  const branches = [schema.anyOf, schema.oneOf].find(Array.isArray);
  if (branches) return [...new Set(branches.map(kindOf))].join(" | ");
  if (schema.type === "array") return `${kindOf(schema.items)}[]`;
  if (schema.type === "object") return fieldsOf(schema);
  return typeof schema.type === "string" ? schema.type : "any";
}

/** An object's fields in one line; a field the input may leave out carries a question mark. */
function fieldsOf(schema: unknown): string {
  if (!isJson(schema) || !isJson(schema.properties)) return "{}";
  const required = new Set(Array.isArray(schema.required) ? schema.required : []);
  const fields = Object.entries(schema.properties).map(
    ([name, inner]) => `${name}${required.has(name) ? "" : "?"}: ${kindOf(inner)}`,
  );
  return `{${fields.join(", ")}}`;
}

/** The direct actions as the plugin names them; throws for one a Bot cannot run by name alone. */
export function directActions(catalog = actionsOf(appRouter)): DirectAction[] {
  return DIRECT_ACTIONS.map((name) => {
    const entry = catalog.get(name);
    if (!entry || !("action" in entry)) throw new Error(`${name} is no action a Bot runs`);
    const { action } = entry;
    if (action.access !== "anyone" || action.secrets || action.read)
      throw new Error(`${name} needs more than its name and input`);
    return { action: name, does: action.does, input: fieldsOf(action.input) };
  });
}

/** The file's text as the generator writes it and the parity test reads it. */
export const directActionsFile = (actions: readonly DirectAction[] = directActions()): string =>
  `${JSON.stringify(actions, null, 2)}\n`;
