import {
  newPasswordSchema,
  type NewPassword,
  type PasswordItem,
} from "@helpovi/api/schemas/passwords";

import { isSite, siteName } from "./passwords.ts";

// The logins in the table file (CSV) a browser or a password manager exports. The columns are told
// by their names, never by whose file it is. The file stays on the person's device.

/** The largest file read, in bytes; an export of ten thousand logins is about one. */
export const LOGIN_FILE_BYTES = 5_000_000;

export type LoginItem = Extract<NewPassword, { kind: "login" }>;

/** One login of the file, with the row it stands in, as a spreadsheet counts them. */
export interface FileLogin {
  row: number;
  item: LoginItem;
}

/**
 * Why a row is left out: `site`: it names no safe web address; `password` or `identifier`: it has
 * none; `cells`: it has more cells than the file has columns, so none can be trusted; `long`: a
 * value is longer than the vault takes; `repeat`: an earlier row has the same; `saved`: the Bot has it.
 */
export type LeftOutReason =
  | "site"
  | "password"
  | "identifier"
  | "cells"
  | "long"
  | "repeat"
  | "saved";

/** A row that is left out. Its label is the login's name or site, never what it signs in with. */
export interface LeftOut {
  row: number;
  label: string;
  reason: LeftOutReason;
}

// Several columns of one kind may stand in a file; the first that is filled counts.
const COLUMNS = {
  label: ["title", "name", "account"],
  site: ["url", "loginuri", "website", "site"],
  identifier: ["username", "loginusername", "loginname", "login", "user", "email"],
  password: ["password", "loginpassword"],
  codeKey: ["totp", "logintotp", "otpauth", "otpsecret", "otp"],
} as const;
type Column = keyof typeof COLUMNS;

const nameOf = (cell: string) => cell.toLowerCase().replace(/[^a-z]/g, "");

/** The first of a cell's addresses a login may be filled on: one over https, or one without a scheme. */
function safeSite(cell: string): string | null {
  for (const part of cell.split(/[\s,]+/)) {
    if (/^[a-z][a-z0-9+.-]*:/i.test(part) && !/^https:\/\//i.test(part)) continue;
    if (isSite(part)) return `https://${siteName(part)}`;
  }
  return null;
}

const typeOf = (identifier: string): LoginItem["identifierType"] =>
  /^[^\s@]+@[^\s@]+$/.test(identifier)
    ? "email"
    : /^\+[\d\s().-]{7,}$/.test(identifier)
      ? "phone"
      : "username";

const keyOf = (site: string | null, identifier: string) =>
  `${siteName(site)}\n${identifier.toLowerCase()}`;

/**
 * The logins among a table's rows, and the rows left out with why; null when it has no columns for
 * a site and a password. `saved` is what the Bot has already.
 */
export function readLogins(
  rows: readonly (readonly string[])[],
  saved: readonly Pick<PasswordItem, "kind" | "source" | "site" | "identifier">[],
): { logins: FileLogin[]; leftOut: LeftOut[] } | null {
  const filled = (cells: readonly string[]) => cells.some((cell) => cell.trim());
  const top = rows.findIndex(filled);
  const head = (rows[top] ?? []).map(nameOf);
  const places = (column: Column) =>
    COLUMNS[column].flatMap((name) => head.flatMap((each, at) => (each === name ? [at] : [])));
  const at = {
    label: places("label"),
    site: places("site"),
    identifier: places("identifier"),
    password: places("password"),
    codeKey: places("codeKey"),
  };
  if (at.site.length === 0 || at.password.length === 0) return null;

  const has = new Set(
    saved.flatMap(({ kind, source, site, identifier }) =>
      kind === "login" && source === "own" && identifier ? [keyOf(site, identifier)] : [],
    ),
  );
  const seen = new Set<string>();
  const logins: FileLogin[] = [];
  const leftOut: LeftOut[] = [];
  for (const [index, cells] of rows.entries()) {
    if (index <= top || !filled(cells)) continue;
    const row = index + 1;
    if (cells.length > head.length) {
      leftOut.push({ row, label: "", reason: "cells" });
      continue;
    }
    const value = (column: Column) =>
      at[column].map((place) => (cells[place] ?? "").trim()).find(Boolean) ?? "";
    const site = safeSite(value("site"));
    const label = (value("label") || siteName(site) || "").slice(0, 120).trim();
    const identifier = value("identifier");
    // A password keeps the spaces at its ends, which may be part of it.
    const password = at.password.map((place) => cells[place] ?? "").find(Boolean) ?? "";
    const codeKey = value("codeKey");
    const key = keyOf(site, identifier);
    const leave = (reason: LeftOutReason) => leftOut.push({ row, label, reason });
    if (!site) leave("site");
    else if (!password) leave("password");
    else if (!identifier) leave("identifier");
    else if (has.has(key)) leave("saved");
    else if (seen.has(key)) leave("repeat");
    else {
      const item: LoginItem = {
        kind: "login",
        label,
        site,
        identifierType: typeOf(identifier),
        identifier,
        password,
        ...(codeKey ? { codeKey } : {}),
      };
      if (!newPasswordSchema.safeParse(item).success) leave("long");
      else {
        seen.add(key);
        logins.push({ row, item });
      }
    }
  }
  return { logins, leftOut };
}
