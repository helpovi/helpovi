# Upgrades of stored data

How a change carries what earlier releases stored. The rule is AGENTS.md "Carry every installation forward"; this topic owns the procedure. How an installation learns of a release, tries it and goes back is in [signed updates](../operations/updates.md) and the [operations architecture](../operations/architecture.md#update-and-rollback).

## Decide whether the change needs a conversion

Compare the stored form with the one in the newest public release (`git diff v<release> -- <owner>`; `git fetch --tags` first), not with the last commit. A form no release has shipped needs no conversion, only the committed migration.

| Change | What it needs |
| --- | --- |
| A new table, a new optional field, a new value that old rows never hold | Nothing beyond the generated migration, once the default is right for a company that already runs. A default for new companies may differ from what existing ones keep. |
| A rename, split, merge, new type or unit, a required field | A conversion of every stored value |
| The same form with a new meaning | A conversion, or a new name for the new meaning. No type check finds this one. |
| A stricter schema over stored values (a shorter limit, a removed choice) | A conversion of the values it would now refuse, because a failed parse reads as missing data |
| A removed feature | A decision on what becomes of its data, named in the release notes. People's own words are exported or kept unless their deletion is authorized. |

## Let the check find it

`pnpm forms:check`, a step of `pnpm run ci`, compares this checkout with the newest `v*` tag's record ([forms.ts](../../../../../apps/cli/scripts/forms.ts), [forms-compare.ts](../../../../../apps/cli/scripts/forms-compare.ts)):

- **API.** A request the released app sends must still be taken whole, and an answer must still hold what that app shows. New optional fields, new choices and new kinds of event pass. Raising `OLDEST_APP` above the last release lets the API break, because that server then refuses the older apps. Open pages, connected assistants and companies' own apps still meet the change.
- **Stored forms.** What the last release wrote must still be read whole. Add each new form a person would miss to `STORED`.
- **Migrations.** One that a release ran must keep its SQL.

Fix a refusal by keeping the old form readable or by converting it. When a conversion or a wider pattern already carries it, name the form in `apps/cli/released/carried.json` with how. An entry that no longer matches a break is refused too.

## Convert at the owner

| Where it is stored | Where the conversion belongs |
| --- | --- |
| Helpovi's database | The migration, as SQL (below) |
| Files the server derives from the database (the Hermes root's `helpovi/` policy, goals, roles and the like) | None. The server writes them again at start; the plugin of the same release reads them. |
| Files that are the only copy (the working folder, Helpovi's own folder, a Bot's profile and settings) | The code that owns the file, once at the server's start, or in the updater when the server cannot start without it |
| JSON inside a database column | The migration where SQLite's JSON functions can say it, else the owner's code once at the server's start |
| A conversation, a routine, a card, a session | None. Hermes owns them. A client keeps drawing every form of mark, block, card and file link that a release wrote into them. |
| Company apps and their records | The bridge keeps answering the calls published apps make, because their pages are the company's own |
| The browser, `desktop.json`, the phone's secure store and files | The module that reads the key. A JSON value on the web or the phone goes through `readKept` ([kept.ts](../../../../../packages/core/src/kept.ts)): give it the turn from the earlier form as `earlier`, and it writes the new form back at once and keeps the original aside. A single word under a key (a theme, on or off) gets a new key when its meaning changes. |
| A backup | None of its own: the restore runs the migrations on its database, and its files are converted at the next start like an installation's. A new backup format needs a reader for the earlier one. |

A conversion outside the database follows the same steps everywhere: read the old form with a schema of its own, write the new one beside it, put it in place with a rename, and only then remove the old one. Run again after a cut, it finds either form and ends in the same place. Log a value that cannot be converted, without its content, and keep the original.

The schema of the old form lives with the conversion and nowhere else. The rest of the code knows the new form only (AGENTS.md "Keep old code to a minimum"). A conversion stays while an installation may still come from a release before it.

## Move data in a migration

1. Change the schema and run `pnpm db:generate`. Answer its question about a rename truthfully: "created" in place of "renamed" drops the old column with its values.
2. Read the SQL for what it does to rows. SQLite changes a column by copying the table into `__new_<table>`; the `INSERT … SELECT` must carry every value, and a new required column needs a value there.
3. For values the generator cannot derive, add statements to that `migration.sql` before you commit it, or run `pnpm db:generate --custom --name <what it moves>` for a migration of its own. Keep `--> statement-breakpoint` between statements. Move first and drop after: when the generator puts the drop and the new column in one migration, the statement that copies goes between them.
4. Never edit, rename, squash or remove a committed migration. Installed databases record it by name, and one whose SQL changed later leaves old and new installations with different data. Correct a wrong one with a further migration.
5. Prove it with rows (below), then `pnpm db:check`.

An update runs all pending migrations in order, so a migration may rely on every one before it and on no code of its own release.

## Prove it

- **Rows.** A test applies the committed migrations up to the one before the change, inserts rows as the earlier release wrote them, applies the change and reads them through the code that uses them. [migrate.test.ts](../../../../../packages/db/src/migrate.test.ts) shows how to open a database as an earlier version left it. Include a null, an empty value and the longest one.
- **Files and device storage.** A test gives the owner the earlier release's literal content, copied from that release's code, and reads it twice: the second read finds the new form.
- **Failure.** One case shows that a value which cannot be converted leaves the original in place.
- **The whole update** (`helpovi update --check` on a copy of an installation of an earlier release) is evidence of its own level. Report it as not run when no such installation is at hand.

## Way back

The updater saves each database, the server's `helpovi/` files in the Hermes homes and Honcho's database when it runs, before it switches. A start that fails puts them back, and `helpovi rollback` does so later, after a yes. It does not save the working folder, Bots' profiles or what devices keep (`readKept` leaves a device its original). A conversion there therefore leaves a copy of the original that the earlier version can read, or a form the earlier version reads too, until a later release removes it.

## Known gaps

- A device value in a form nobody converted is not used, though it is no longer lost: `readKept` puts it aside before the next write takes its place, and `desktop.json` keeps the fields and companies the app cannot read ([state.ts](../../../../../apps/desktop/src/main/state.ts)). Copies of what the server holds (the Bot list, the appearance) and short histories (recent reactions, pages opened, the welcome's steps) start again instead.
- `pnpm forms:check` does not see JSON inside database columns, files a Bot's profile or the working folder holds, single words under a device key, or a form that kept its shape and changed its meaning. The review of the change does.
- Nothing compares a newer phone app with an older server beyond `OLDEST_SERVER`, and no released app has run its main journey against a newer server ([task 6k6ap4ec](../../../../../docs/work/tasks/2026-12-23-keep-released-apps-working-across-server-updates-6k6ap4ec.md)).
