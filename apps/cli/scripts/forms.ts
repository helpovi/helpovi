import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

import { apiForms, formOf } from "@helpovi/api/api-forms";
import { appRouter } from "@helpovi/api/routers/index";
import { keptAnswersSchema, keptDraftSchema } from "@helpovi/api/schemas/drafts";
import { HELPOVI_VERSION, OLDEST_APP } from "@helpovi/api/version";
import {
  desktopCompanySchema,
  desktopSettingsSchema,
  phonePushSchema,
  phoneWorkspacesSchema,
} from "@helpovi/core/kept-forms";
import { compareVersions, installStateSchema } from "@helpovi/installer";
import { backupSettingsSchema, manifestSchema } from "@helpovi/installer/backup";
import { restoreRecordSchema } from "@helpovi/installer/backup/schemas";
import { releaseStateSchema } from "@helpovi/installer/release";
import { z } from "zod";

import { breaks, formsFile, readForms, type Forms } from "./forms-compare.ts";

// `pnpm forms:check` compares what clients and stored data have from the last release with this
// checkout, and `pnpm forms:write` records this checkout's forms for the release about to be made.
// The record of a release is the one its own tag holds.

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const RELEASED = "apps/cli/released/forms.jsonl";
/** Breaks that were weighed and are carried, each with its reason; empty again after a release. */
const CARRIED = "apps/cli/released/carried.json";
const MIGRATIONS = join(root, "packages/db/src/migrations");

/** Every form kept as JSON outside the database that a person would miss. Add a new one here. */
const STORED: Readonly<Record<string, z.ZodType>> = {
  "browser and phone: draft": keptDraftSchema,
  "browser and phone: begun answers": keptAnswersSchema,
  "phone: workspaces": phoneWorkspacesSchema,
  "phone: notifications": phonePushSchema,
  // The app reads each company on its own, which its schema for the list does not show.
  "desktop: settings": desktopSettingsSchema.extend({ companies: z.array(desktopCompanySchema) }),
  "installation: state": installStateSchema,
  "installation: backup settings": backupSettingsSchema,
  "installation: restore record": restoreRecordSchema,
  "installation: updates": releaseStateSchema,
  "backup: manifest": manifestSchema,
};

function present(): Forms {
  return {
    version: HELPOVI_VERSION,
    api: apiForms(appRouter),
    stored: Object.fromEntries(
      Object.entries(STORED).map(([name, schema]) => [
        name,
        { written: formOf(schema, "output"), read: formOf(schema, "input") },
      ]),
    ),
    migrations: Object.fromEntries(
      readdirSync(MIGRATIONS, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map(({ name }) => [
          name,
          createHash("sha256")
            .update(readFileSync(join(MIGRATIONS, name, "migration.sql")))
            .digest("hex"),
        ]),
    ),
  };
}

const git = (...args: string[]): string | null => {
  try {
    return execFileSync("git", ["-C", root, ...args], {
      encoding: "utf8",
      maxBuffer: 1 << 28,
      stdio: ["ignore", "pipe", "ignore"],
    });
  } catch {
    return null;
  }
};

/** The newest release's record: from its tag, else the one here, made for a release before that. */
function released(): Forms {
  const tag = git("tag", "--list", "v*", "--sort=-v:refname")?.split("\n")[0];
  const tagged = tag ? git("show", `${tag}:${RELEASED}`) : null;
  return readForms(tagged ?? readFileSync(join(root, RELEASED), "utf8"));
}

function main(): number {
  const { values } = parseArgs({
    args: process.argv.slice(2).filter((arg) => arg !== "--"),
    options: { write: { type: "boolean" }, release: { type: "boolean" } },
  });
  const before = released();
  const now = present();
  const apiMayBreak = compareVersions(OLDEST_APP, before.version) > 0;
  const found = breaks(before, now, apiMayBreak);
  const file = join(root, CARRIED);
  const carried = z
    .record(z.string(), z.string().min(1))
    .parse(existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {});
  const open = [...found].filter(([name]) => !Object.hasOwn(carried, name));
  // After `--write` and before the tag, the record here is this version's own and finds nothing.
  const stale =
    before.version === now.version ? [] : Object.keys(carried).filter((name) => !found.has(name));
  if (open.length > 0 || stale.length > 0) {
    for (const [name, problems] of open)
      for (const problem of problems) console.error(`${name}: ${problem}`);
    for (const name of stale) console.error(`${CARRIED}: ${name} breaks nothing any more`);
    console.error(
      `\nRefused: ${open.length} form(s) no longer fit what ${before.version} left behind. Keep the old form ` +
        `working or convert it (.agents/skills/helpovi/references/data/upgrades.md). When it is carried ` +
        `another way, say how in ${CARRIED} under the name before the colon.`,
    );
    return 1;
  }
  if (values.write) {
    writeFileSync(join(root, RELEASED), formsFile(now));
    console.log(`Recorded the forms of ${now.version} in ${RELEASED}.`);
    return 0;
  }
  if (values.release && readFileSync(join(root, RELEASED), "utf8") !== formsFile(now)) {
    console.error(
      `Refused: ${RELEASED} is not of this version. Run pnpm forms:write and commit it.`,
    );
    return 1;
  }
  console.log(
    `Valid: ${Object.keys(now.api).length} procedures, ${Object.keys(now.stored).length} stored forms and ` +
      `${Object.keys(now.migrations).length} migrations fit ${before.version}` +
      `${apiMayBreak ? ` (its apps are refused below ${OLDEST_APP})` : ""}, ${found.size} carried.`,
  );
  return 0;
}

// The router's modules keep timers of their own.
process.exit(main());
