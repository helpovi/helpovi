// Whether what one version writes still means the same to another, from the JSON Schemas zod makes
// of both. It knows the keywords those schemas use and compares anything else for equality.

type Schema = Record<string, unknown>;

/**
 * `taken`: the reader validates the value (an older app's request, a stored value), so everything
 * the writer may write has to pass. `shown`: the reader only uses the value (an older app with a
 * newer answer), so what it relied on has to be there, and new choices and longer texts may be.
 */
export type Reading = "taken" | "shown";

const isSchema = (value: unknown): value is Schema =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);
const same = (a: unknown, b: unknown): boolean => JSON.stringify(a) === JSON.stringify(b);
const NOTE = new Set(["description", "title", "default", "examples", "$defs", "$schema", "id"]);

const LEAST = ["minimum", "exclusiveMinimum", "minLength", "minItems", "minProperties"];
const MOST = ["maximum", "exclusiveMaximum", "maxLength", "maxItems", "maxProperties"];
const EXACT = ["pattern", "format", "multipleOf", "contentEncoding", "uniqueItems"];

/** Every way the written form does not fit the reader's, each as `<where>: <what>`; none when it fits. */
export function misfits(written: unknown, read: unknown, reading: Reading): string[] {
  const roots = { written, read };
  const met = new Set<string>();
  const taken = reading === "taken";

  const resolve = (schema: unknown, root: unknown): unknown => {
    let now = schema;
    while (isSchema(now) && typeof now.$ref === "string") {
      if (now.$ref === "#") return root;
      const name = now.$ref.replace("#/$defs/", "");
      now = isSchema(root) && isSchema(root.$defs) ? root.$defs[name] : undefined;
    }
    return now;
  };
  const choices = (schema: Schema): unknown[] | null =>
    Array.isArray(schema.anyOf) ? schema.anyOf : Array.isArray(schema.oneOf) ? schema.oneOf : null;
  const values = (schema: Schema): unknown[] | null =>
    "const" in schema ? [schema.const] : Array.isArray(schema.enum) ? schema.enum : null;
  const types = (schema: Schema): string[] => {
    const named = list(schema.type).concat(typeof schema.type === "string" ? [schema.type] : []);
    if (named.length > 0) return named.map(String);
    return [...new Set((values(schema) ?? []).map((v) => (v === null ? "null" : typeof v)))];
  };
  const takesType = (type: string, wanted: readonly string[]) =>
    wanted.includes(type) || (type === "integer" && wanted.includes("number"));
  /** Both parts of an intersection at once: every property, and every one that is needed. */
  const whole = (schema: Schema, root: unknown): Schema => {
    if (!Array.isArray(schema.allOf)) return schema;
    const parts = schema.allOf.map((part) => resolve(part, root)).filter(isSchema);
    const { allOf: _, ...own } = schema;
    return [own, ...parts].reduce<Schema>((all, part) => {
      const next = whole(part, root);
      return {
        ...all,
        ...next,
        properties: {
          ...(isSchema(all.properties) ? all.properties : {}),
          ...(isSchema(next.properties) ? next.properties : {}),
        },
        required: [...list(all.required), ...list(next.required)],
      };
    }, {});
  };

  function compare(from: unknown, to: unknown, at: string): string[] {
    const w = resolve(from, roots.written);
    const r = resolve(to, roots.read);
    if (w === false || r === true || r === undefined) return [];
    if (!isSchema(r)) return [`${at}: is no longer read`];
    if (Object.keys(r).every((key) => NOTE.has(key))) return [];
    const writes: Schema = isSchema(w) ? whole(w, roots.written) : {};
    const reads = whole(r, roots.read);
    // A recursive form comes back to a pair that is being compared already.
    const pair = `${JSON.stringify(from)}\n${JSON.stringify(to)}`;
    if (JSON.stringify(from)?.includes("$ref")) {
      if (met.has(pair)) return [];
      met.add(pair);
    }

    const many = choices(writes);
    if (many) return many.flatMap((each) => compare(each, to, at)).filter(unique);
    const options = choices(reads);
    if (options) return best(writes, options, at);
    if (Object.keys(writes).every((key) => NOTE.has(key)))
      return [`${at}: may be anything, where ${types(reads).join(" or ") || "one form"} was`];

    const out: string[] = [];
    const wrong = types(writes).filter((type) => !takesType(type, types(reads)));
    if (types(reads).length > 0 && wrong.length > 0)
      return [`${at}: is ${wrong.join(" or ")}, where ${types(reads).join(" or ")} fits`];
    const allowed = values(reads);
    if (allowed && taken) {
      const given = values(writes);
      const refused = given?.filter((value) => !allowed.some((each) => same(each, value)));
      if (!given) out.push(`${at}: takes only ${JSON.stringify(allowed)}`);
      else if (refused?.length) out.push(`${at}: no longer takes ${JSON.stringify(refused)}`);
    }
    if (taken && !values(writes)) out.push(...narrower(writes, reads, at));
    if (types(reads).includes("object")) out.push(...fields(writes, reads, at));
    if (types(reads).includes("array")) out.push(...items(writes, reads, at));
    return out;
  }

  /** The option that comes closest. A choice that is new to somebody who only shows it is no misfit. */
  function best(writes: Schema, options: readonly unknown[], at: string): string[] {
    // A tagged object is read by its tag: compare it with its own kind, and let a new kind be.
    const tag = taken ? null : tagOf(writes);
    const tagged = options.filter((option) => tagOf(resolve(option, roots.read)));
    if (tag && tagged.length > 0) {
      const own = tagged.find((option) => same(tagOf(resolve(option, roots.read)), tag));
      return own ? compare(writes, own, at) : [];
    }
    return (
      options
        .map((option) => compare(writes, option, at))
        .toSorted((a, b) => a.length - b.length)[0] ?? []
    );
  }

  /** The field and value that name an object's kind among others, such as `type: "text"`. */
  function tagOf(schema: unknown): [string, unknown] | null {
    if (!isSchema(schema) || !isSchema(schema.properties)) return null;
    for (const [name, field] of Object.entries(schema.properties))
      if (isSchema(field) && typeof field.const === "string") return [name, field.const];
    return null;
  }

  function narrower(writes: Schema, reads: Schema, at: string): string[] {
    const out: string[] = [];
    const limit = (key: string, tighter: (now: number, then: number) => boolean) => {
      const now = reads[key];
      const then = writes[key];
      if (typeof now !== "number") return;
      if (typeof then !== "number" || tighter(now, then))
        out.push(
          `${at}: ${key} is ${now}, where it was ${typeof then === "number" ? then : "none"}`,
        );
    };
    for (const key of LEAST) if (reads[key] !== 0) limit(key, (now, then) => now > then);
    for (const key of MOST) limit(key, (now, then) => now < then);
    for (const key of EXACT)
      if (reads[key] !== undefined && !same(reads[key], writes[key]))
        out.push(`${at}: has another ${key}`);
    return out;
  }

  function fields(writes: Schema, reads: Schema, at: string): string[] {
    const out: string[] = [];
    const [has, wants] = [writes, reads].map(({ properties }) =>
      isSchema(properties) ? properties : {},
    ) as [Schema, Schema];
    const sure = new Set(list(writes.required));
    for (const name of list(reads.required).map(String))
      if (!sure.has(name))
        out.push(
          taken
            ? `${at}.${name}: is needed now`
            : `${at}.${name}: ${name in has ? "may be missing" : "is gone"}`,
        );
    for (const [name, field] of Object.entries(has)) {
      const wanted = wants[name];
      const rest = reads.additionalProperties;
      if (wanted !== undefined) out.push(...compare(field, wanted, `${at}.${name}`));
      else if (isSchema(rest)) out.push(...compare(field, rest, `${at}.${name}`));
      else if (taken && rest !== true) out.push(`${at}.${name}: is no longer read`);
    }
    // A record: one form for whatever names it holds.
    if (isSchema(reads.additionalProperties)) {
      if (isSchema(writes.additionalProperties))
        out.push(...compare(writes.additionalProperties, reads.additionalProperties, `${at}.*`));
      if (taken && isSchema(reads.propertyNames) && Object.keys(has).length === 0)
        out.push(...compare(writes.propertyNames ?? {}, reads.propertyNames, `${at}.* (name)`));
    }
    return out;
  }

  function items(writes: Schema, reads: Schema, at: string): string[] {
    const [has, wants] = [list(writes.prefixItems), list(reads.prefixItems)];
    const out = wants.flatMap((want, index) =>
      has[index] === undefined
        ? [`${at}[${index}]: is ${taken ? "needed now" : "gone"}`]
        : compare(has[index], want, `${at}[${index}]`),
    );
    if (reads.items !== undefined && writes.items !== undefined)
      out.push(...compare(writes.items, reads.items, `${at}[]`));
    return out;
  }

  return compare(written, read, "$").filter(unique);
}

const unique = <T>(value: T, index: number, all: readonly T[]): boolean =>
  all.indexOf(value) === index;

/** The forms of one version: its API, what it stores outside the database, and its migrations. */
export interface Forms {
  version: string;
  api: Record<string, { input: unknown; output: unknown }>;
  /** Each as this version writes it and as it reads it. */
  stored: Record<string, { written: unknown; read: unknown }>;
  /** The SHA-256 of each migration's SQL by its name. */
  migrations: Record<string, string>;
}

/** What `now` breaks for whoever still has `released`, by the name of the form it is about. */
export function breaks(released: Forms, now: Forms, apiMayBreak: boolean): Map<string, string[]> {
  const found = new Map<string, string[]>();
  const note = (name: string, problems: string[]) => {
    if (problems.length > 0) found.set(name, problems);
  };
  if (!apiMayBreak)
    for (const [name, old] of Object.entries(released.api)) {
      const next = now.api[name];
      if (!next) {
        note(`${name} removed`, ["an installed app still asks for it"]);
        continue;
      }
      // An input that began to be asked for refuses the call that names none.
      note(
        `${name} input`,
        old.input === null
          ? next.input === null
            ? []
            : misfits({}, next.input, "taken")
          : next.input === null
            ? []
            : misfits(old.input, next.input, "taken"),
      );
      note(
        `${name} output`,
        old.output === null
          ? []
          : next.output === null
            ? ["the answer has no form any more"]
            : misfits(next.output, old.output, "shown"),
      );
    }
  for (const [name, old] of Object.entries(released.stored)) {
    const next = now.stored[name];
    note(
      `stored ${name}`,
      next ? misfits(old.written, next.read, "taken") : ["nothing reads it any more"],
    );
  }
  for (const [name, hash] of Object.entries(released.migrations))
    if (now.migrations[name] !== hash)
      note(`migration ${name}`, [
        now.migrations[name]
          ? "its SQL changed after a release ran it"
          : "a release ran it, and it is gone",
      ]);
  return found;
}

/** One line for each form, so that a release changes only the lines whose forms changed. */
export function formsFile(forms: Forms): string {
  const rows = (kind: string, all: Record<string, unknown>) =>
    Object.keys(all)
      .toSorted()
      .map((name) => JSON.stringify([kind, name, all[name]]));
  return `${[
    JSON.stringify(["version", forms.version]),
    ...rows("api", forms.api),
    ...rows("stored", forms.stored),
    ...rows("migration", forms.migrations),
  ].join("\n")}\n`;
}

export function readForms(text: string): Forms {
  const forms: Forms = { version: "", api: {}, stored: {}, migrations: {} };
  for (const line of text.trim().split("\n")) {
    const [kind, name, value] = JSON.parse(line);
    if (kind === "version") forms.version = name;
    else if (kind === "api") forms.api[name] = value;
    else if (kind === "stored") forms.stored[name] = value;
    else if (kind === "migration") forms.migrations[name] = value;
    else throw new Error(`unknown line in the released forms: ${line.slice(0, 80)}`);
  }
  if (!forms.version) throw new Error("the released forms name no version");
  return forms;
}
