#!/usr/bin/env node
// Moves an installation made under the product's earlier name, Novogent 0.1.0, to Helpovi's folders
// and names, once, on the computer it runs on. Run it with the Node of that installation:
//
//   ~/.novogent/bin/node deploy/move-from-novogent.mjs [--check | --undo] [--home <folder>]
//
// The folder is renamed, never copied: a Bot's record is bound to its folder's inode and birth time
// (`profileDirectory` in packages/hermes/src/discovery.ts), so a copy would lose every Bot. Each
// file it changes is saved first in `before-move/`, and `move.json` lists every step for `--undo`.
// Afterwards the installation has its data and no program, as after `helpovi uninstall`; installing
// Helpovi on this computer finds it and keeps its choices.
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  chmodSync,
  copyFileSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  readlinkSync,
  realpathSync,
  renameSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { homedir, userInfo } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";

const args = process.argv.slice(2);
const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const check = args.includes("--check");
const from = resolve(option("--home") ?? join(homedir(), ".novogent"));
const to = join(dirname(from), basename(from).replace("novogent", "helpovi"));
const saved = join(to, "before-move");
const journalFile = join(to, "move.json");

const say = (line) => console.log(line);
const stop = (line) => {
  console.error(`Stopped, nothing was changed: ${line}`);
  process.exit(1);
};
const json = (file) => JSON.parse(readFileSync(file, "utf8"));
const sha = (text) => createHash("sha256").update(text).digest("hex");
const present = (path) => lstatSync(path, { throwIfNoEntry: false }) !== undefined;
const launch = (...rest) => spawnSync("launchctl", rest, { encoding: "utf8" });

if (process.platform !== "darwin" && process.platform !== "linux")
  stop("this script moves an installation on macOS or Linux.");

// ---- What is there -----------------------------------------------------------------------------

/** The installation and its workspaces, each with its record. */
function homesOf(root) {
  const homes = [{ home: root, state: json(join(root, "install.json")) }];
  const folder = join(root, "workspaces");
  if (existsSync(folder))
    for (const id of readdirSync(folder)) {
      const home = join(folder, id);
      if (existsSync(join(home, "install.json")))
        homes.push({ home, state: json(join(home, "install.json")) });
    }
  return homes;
}

function serviceFiles(homes) {
  const files = [];
  for (const { home } of homes) {
    const plain = home === join(homedir(), ".novogent");
    const suffix = plain ? "" : `-${sha(home).slice(0, 6)}`;
    for (const name of ["novogent", "novogent-tunnel"]) {
      const service = `${name}${suffix}`;
      const places =
        process.platform === "darwin"
          ? [
              join(homedir(), "Library", "LaunchAgents", `com.${service}.plist`),
              join(home, "tunnel", `com.${service}.plist`),
            ]
          : [
              join(
                process.env.XDG_CONFIG_HOME ?? join(homedir(), ".config"),
                "systemd",
                "user",
                `${service}.service`,
              ),
            ];
      for (const file of places) if (existsSync(file)) files.push({ service, file });
    }
  }
  return files;
}

// ---- The new words -----------------------------------------------------------------------------

/**
 * How stored text changes. `all` renames the product everywhere, for settings and what Bots are
 * told; `names` renames only what the software reads (tools, events, keys), for chats and the
 * person's own files. Neither touches a host name, an address's domain or a path that did not move.
 */
function wording(paths, kept) {
  const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const home = escape(homedir());
  const longest = paths.toSorted(([a], [b]) => b.length - a.length);
  const moved = longest.flatMap(([a, b]) =>
    a.startsWith(`${homedir()}/`)
      ? [
          [a, b],
          [`~${a.slice(homedir().length)}`, `~${b.slice(homedir().length)}`],
        ]
      : [[a, b]],
  );
  const path = new RegExp(`(${moved.map(([a]) => escape(a)).join("|")})(?![\\w.-]*[\\w-])`, "g");
  const target = new Map(moved);
  const guard = new RegExp(
    [
      ...kept.map(escape),
      "(?<=://)[^/\\s\"'`]*novogent[^/\\s\"'`:]*",
      `(?:${home}|~|/private|/tmp|/Volumes|/opt|/var)/[^\\s"'\`]*novogent[^\\s"'\`/]*`,
    ].join("|"),
    "gi",
  );
  const swap = (text) =>
    text
      .replaceAll("novogent", "helpovi")
      .replaceAll("Novogent", "Helpovi")
      .replaceAll("NOVOGENT", "HELPOVI");
  const names = new RegExp(
    [
      "\\b(?:find|run)_novogent_action\\b",
      "\\bwindow\\.novogent\\b",
      "\\bkeys-for-novogent\\b",
      "\\b__novogent\\w*",
      "\\bnovogent-app-(?=[a-z])",
      "^novogent$",
      "(?<=[\"'])novogent(?=[\"'])",
      "(?<![\\w./@-])novogent(?=[:-][a-z])",
      "(?<=[\\s,{])novogent(?=:)",
      // The marks the server and the plugin set in a chat and read back from it.
      "\\[Novogent(?= [a-z])",
      "(?<=</?)novogent(?=-[a-z])",
      "(?<=\\bCompany facts from )Novogent",
    ].join("|"),
    "g",
  );
  // Kept words are set aside behind a character no text holds, and put back last.
  const over = (text, rename) => {
    const held = [];
    const hold = (word) => `\u0000${held.push(word) - 1}\u0000`;
    const open = text
      .replace(path, (found) => hold(target.get(found)))
      .replace(guard, (found) => hold(found));
    // eslint-disable-next-line no-control-regex
    return rename(open).replace(/\u0000(\d+)\u0000/g, (_, at) => held[Number(at)]);
  };
  return {
    all: (text) => over(text, swap),
    names: (text) => over(text, (open) => open.replace(names, swap)),
    /** Settings that can hold a secret: the names of variables and the moved paths. */
    settings: (text) =>
      over(text, (open) => open.replace(/^(\s*(?:export\s+)?)NOVOGENT_/gm, "$1HELPOVI_")),
  };
}

// ---- Moving ------------------------------------------------------------------------------------

/** Programs, caches and earlier copies: made again, or kept as they were. */
const SKIP = new Set(
  [
    "versions releases updates backups before-move logs node_modules cache installs runtime tools venv",
    "hermes-agent state-snapshots checkpoints audio_cache image_cache .curator_backups .git",
    "source-checks plugin-update-checks honcho hermes-locks",
  ]
    .join(" ")
    .split(" "),
);
const RUNNING =
  /^(gateway\.(lock|pid|sock)|gateway_state\.json|server\.(lock|sock)|spawn-ledger.*)$/;
const SECRETS =
  /(^|\/)(\.env[^/]*|[^/]*\.env|auth\.json|secret|owner-code|credentials.*|vault\/.*)$/;

function* walk(folder) {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    if (SKIP.has(entry.name) || RUNNING.test(entry.name)) continue;
    const path = join(folder, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    yield { path, entry };
  }
}

function move() {
  if (!existsSync(join(from, "install.json"))) stop(`there is no installation at ${from}.`);
  if (present(to)) stop(`${to} exists already.`);
  if (realpathSync(from) !== from) stop(`${from} is a link.`);
  const homes = homesOf(from);
  const [{ state }] = homes;
  if (state.version !== "0.1.0")
    stop(`it runs version ${state.version}. Update it to 0.1.0 first, then run this again.`);
  if (existsSync(join(from, "companions")) && readdirSync(join(from, "companions")).length)
    stop("another company's Bots run in it as a companion, which this script does not move.");
  for (const { home } of homes)
    if (existsSync(join(home, "honcho")))
      stop(`memory runs in Docker for ${home}, which this script does not move.`);

  // The workspaces' own folders lie inside the installation and move with it.
  const paths = [[from, to]];
  const work = state.workspace;
  const renamedWork = join(dirname(work), basename(work).replace(/^Novogent$/, "Helpovi"));
  if (renamedWork !== work) {
    if (present(renamedWork)) stop(`${renamedWork} exists already.`);
    paths.push([work, renamedWork]);
  }
  const kept = [
    ...new Set(
      homes.flatMap(({ state: { access } }) => [
        ...(access.tunnelName ? [access.tunnelName] : []),
        ...(access.url ? [new URL(access.url).hostname] : []),
      ]),
    ),
  ];
  const words = wording(paths, kept);
  const services = serviceFiles(homes);

  say(`Moves ${from} to ${to}`);
  if (renamedWork !== work) say(`Moves ${work} to ${renamedWork}`);
  say(`Workspaces beside the main one: ${homes.length - 1}`);
  say(`Address people open: ${state.access.url ?? "this computer only"} (stays)`);
  say(`Services that end: ${services.map(({ service }) => service).join(", ") || "none"}`);
  if (check) return say("Only checked, nothing was changed.");

  say("Stopping Novogent and its Bots");
  const node = join(from, "bin", "node");
  const command = join(from, "current", "bin", "novogent.mjs");
  if (state.service !== "none")
    execFileSync(node, [command, "stop", "--home", from], { stdio: "inherit" });
  for (const { service, file } of services) endService(service, file);
  const socket = homes.find(({ home }) => existsSync(join(home, "hermes", "gateway.sock")));
  if (socket) {
    for (const { service, file } of services) startService(service, file);
    stop(`a Hermes gateway still runs in ${socket.home}. Novogent was started again.`);
  }

  const steps = [];
  const journal = (step) => {
    steps.push(step);
    writeFileSync(journalFile, JSON.stringify({ from, to, services, steps }, null, 1), {
      mode: 0o600,
    });
  };
  const rename = (a, b) => {
    if (present(b)) throw new Error(`${b} exists already`);
    renameSync(a, b);
    journal({ kind: "rename", from: a, to: b });
  };
  const keep = (file) => {
    const copy = join(saved, `${steps.length}-${basename(file)}`);
    copyFileSync(file, copy);
    journal({ kind: "file", file, copy });
  };
  const write = (file, text) => {
    const { mode } = lstatSync(file);
    keep(file);
    writeFileSync(file, text);
    chmodSync(file, mode & 0o777);
  };

  try {
    renameSync(from, to);
    mkdirSync(saved, { mode: 0o700 });
    journal({ kind: "rename", from, to });
    if (renamedWork !== work) rename(work, renamedWork);
    for (const { service, file } of services) {
      const now = file.startsWith(`${from}/`) ? file.replace(from, to) : file;
      const copy = join(saved, basename(now));
      copyFileSync(now, copy);
      rmSync(now);
      journal({ kind: "service", service, file, copy });
    }
    // The program goes back only with `--undo`; the new version installs its own.
    for (const name of ["versions", "current", "releases", "updates"])
      if (present(join(to, name))) rename(join(to, name), join(saved, name));

    const moved = homes.map(({ home, state: own }) => ({
      home: home.replace(from, to),
      hermes: own.hermes.home?.startsWith(`${from}/`) ? own.hermes.home.replace(from, to) : null,
    }));
    for (const { home, hermes } of moved) {
      installation(home, words, { rename, write, keep });
      if (hermes) hermesHome(hermes, words, { rename, write, keep });
    }
    workFiles(renamedWork, words, { write });
    for (const { home } of moved.slice(1))
      if (existsSync(join(home, "workspace"))) workFiles(join(home, "workspace"), words, { write });
    relink([to, renamedWork], from, to, journal);
  } catch (error) {
    console.error(`The move failed, so everything goes back: ${error?.stack ?? error}`);
    if (existsSync(journalFile)) undo();
    else {
      if (!present(from)) renameSync(to, from);
      for (const { service, file } of services) startService(service, file);
    }
    process.exit(1);
  }
  say(`\nMoved. Now open Helpovi and choose "Install on this computer", or run`);
  say(`  helpovi onboard --yes`);
  say(`It finds ${to} and keeps its Bots, chats, address and settings.`);
  say(`To go back to Novogent instead: run this script again with --undo.`);
}

/** Helpovi's own files in one installation or workspace: settings, records and the database. */
function installation(home, words, { rename, write, keep }) {
  for (const name of [
    "install.json",
    "novogent.env",
    "plugin-enabled",
    "tunnel/config.yml",
    "workspaces.json",
  ]) {
    const file = join(home, name);
    if (!existsSync(file)) continue;
    const before = readFileSync(file, "utf8");
    const after = words.settings(before);
    if (after !== before) write(file, after);
  }
  if (existsSync(join(home, "novogent.env")))
    rename(join(home, "novogent.env"), join(home, "helpovi.env"));
  const database = join(home, "data", "novogent.db");
  if (!existsSync(database)) return;
  rewriteDatabase(database, words, keep);
  rename(database, join(home, "data", "helpovi.db"));
}

/**
 * 0.1.0 put the number of the disk before the identity of a Bot's folder (`folderProof` in
 * packages/hermes/src/discovery.ts). This finds it in the record of a Bot whose making stopped.
 */
const DISK = /(?<="proof":\s*")\d+:(?=\d+:\d+")/;

/** What Hermes keeps for the Bots: their settings, skills, routines, files and chats. */
function hermesHome(root, words, { rename, write, keep }) {
  // Hermes keeps the home's Python environment in here and records where by its whole path.
  const installs = join(root, "installs");
  for (const id of existsSync(installs) ? readdirSync(installs) : []) {
    const facts = join(installs, id, "facts.json");
    if (existsSync(facts)) write(facts, words.settings(readFileSync(facts, "utf8")));
  }
  const own = join(root, "novogent");
  for (const name of existsSync(own) ? readdirSync(own) : [])
    if (/^making-.*\.json$/.test(name)) {
      const file = join(own, name);
      write(file, readFileSync(file, "utf8").replace(DISK, ""));
    }
  const scripts = new Map();
  for (const { path, entry } of Array.from(walk(root))) {
    if (entry.isFile() && !/\.(db|db-wal|db-shm|bak.*|zip|sock)$/.test(entry.name)) {
      const text = readText(path);
      if (text !== null) {
        const own = path.slice(root.length);
        const rule = SECRETS.test(own) ? "settings" : own.includes("/sessions/") ? "names" : "all";
        const after = words[rule](text);
        if (after !== text) write(path, after);
      }
    }
    if (!/novogent/i.test(entry.name)) continue;
    let name = words.all(entry.name);
    // A check's file is named after its content (packages/hermes/src/routine-check.ts).
    if (/^novogent-check-[0-9a-f]{16}\.sh$/.test(entry.name))
      name = `helpovi-check-${sha(readFileSync(path, "utf8")).slice(0, 16)}.sh`;
    if (name === entry.name) continue;
    if (entry.isFile()) scripts.set(words.all(entry.name), name);
    rename(path, join(dirname(path), name));
  }
  const jobs = [join(root, "cron", "jobs.json")];
  if (existsSync(join(root, "profiles")))
    for (const profile of readdirSync(join(root, "profiles")))
      jobs.push(join(root, "profiles", profile, "cron", "jobs.json"));
  for (const file of jobs) {
    if (!existsSync(file)) continue;
    const before = readFileSync(file, "utf8");
    const after = [...scripts].reduce((text, [a, b]) => text.replaceAll(a, b), before);
    if (after !== before) write(file, after);
  }
  for (const { path, entry } of Array.from(walk(root)))
    if (entry.isFile() && entry.name === "state.db") rewriteChats(path, words, keep);
    else if (entry.isFile() && /^(kanban|projects)\.db$/.test(entry.name))
      rewriteDatabase(path, words, keep);
}

/** Pages and data in the company's working folder that call Helpovi or name a moved folder. */
function workFiles(folder, words, { write }) {
  for (const { path, entry } of Array.from(walk(folder))) {
    if (!entry.isFile()) continue;
    const text = readText(path);
    if (text === null) continue;
    const after = words.names(text);
    if (after !== text) write(path, after);
  }
}

function readText(file) {
  if (lstatSync(file).size > 4 << 20) return null;
  const bytes = readFileSync(file);
  if (bytes.includes(0) || !/novogent/i.test(bytes.toString("latin1"))) return null;
  const text = bytes.toString("utf8");
  return Buffer.from(text, "utf8").equals(bytes) ? text : null;
}

const quote = (name) => `"${name.replaceAll('"', '""')}"`;

function open(file, keep) {
  const db = new DatabaseSync(file);
  // Everything goes into the one file first, so its saved copy is whole.
  db.exec("PRAGMA wal_checkpoint(TRUNCATE)");
  keep(file);
  return db;
}

function rewriteColumns(db, table, columns, change) {
  const primary = db.prepare(`PRAGMA table_info(${quote(table)})`).all();
  for (const { name, type } of primary) {
    if (columns ? !columns.includes(name) : /INT|REAL|BLOB/i.test(type)) continue;
    const column = quote(name);
    const rows = db
      .prepare(
        `SELECT rowid AS at, ${column} AS text FROM ${quote(table)} WHERE typeof(${column}) = 'text' AND ${column} LIKE '%novogent%'`,
      )
      .all();
    const update = db.prepare(`UPDATE ${quote(table)} SET ${column} = ? WHERE rowid = ?`);
    for (const { at, text } of rows) {
      const after = change(text);
      if (after !== text) update.run(after, at);
    }
  }
}

function rewriteDatabase(file, words, keep) {
  const db = open(file, keep);
  try {
    db.exec("BEGIN IMMEDIATE; PRAGMA defer_foreign_keys = ON");
    const tables = db
      .prepare(
        "SELECT name FROM sqlite_schema WHERE type = 'table' AND name NOT GLOB 'sqlite_*' AND name NOT GLOB '__*' AND sql NOT LIKE '%WITHOUT ROWID%' AND sql NOT LIKE 'CREATE VIRTUAL%'",
      )
      .all();
    for (const { name } of tables) rewriteColumns(db, name, null, words.names);
    for (const table of ["bot_binding", "trash"])
      if (tables.some(({ name }) => name === table))
        db.exec(
          `UPDATE ${table} SET proof = substr(proof, instr(proof, ':') + 1) WHERE proof GLOB '*:*:*'`,
        );
    db.exec("COMMIT");
    if (db.prepare("PRAGMA foreign_key_check").get()) throw new Error(`${file} is inconsistent`);
  } finally {
    db.close();
  }
}

/**
 * Hermes's own chat store. A Bot reads its earlier tool calls, so they carry the tools' new names.
 * A chat's saved system prompt names the old ones as well: Hermes builds a new one without it.
 */
function rewriteChats(file, words, keep) {
  const db = open(file, keep);
  try {
    const tables = new Set(
      db
        .prepare("SELECT name FROM sqlite_schema WHERE type = 'table'")
        .all()
        .map(({ name }) => name),
    );
    db.exec("BEGIN IMMEDIATE");
    rewriteColumns(
      db,
      "messages",
      ["content", "tool_calls", "tool_name", "display_metadata"],
      words.names,
    );
    // What the server had said to the model around a person's words, its instructions included.
    rewriteColumns(db, "messages", ["api_content"], words.all);
    rewriteColumns(
      db,
      "sessions",
      ["title", "cwd", "git_repo_root", "origin_json", "tool_names", "model_config"],
      words.names,
    );
    if (tables.has("gateway_routing"))
      rewriteColumns(db, "gateway_routing", ["scope", "entry_json"], words.names);
    db.exec("UPDATE sessions SET system_prompt = NULL, system_prompt_hash = NULL");
    db.exec("COMMIT");
  } finally {
    db.close();
  }
}

/** Links that lead into the folder that moved. */
function relink(roots, a, b, journal) {
  const links = [];
  const find = (folder) => {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      const path = join(folder, entry.name);
      if (entry.isSymbolicLink()) links.push(path);
      else if (entry.isDirectory() && !SKIP.has(entry.name)) find(path);
    }
  };
  for (const root of roots) find(root);
  for (const link of links) {
    const target = readlinkSync(link);
    if (target !== a && !target.startsWith(`${a}/`)) continue;
    const next = target.replace(a, b).replace(/\/plugins\/novogent(?=\/|$)/, "/plugins/helpovi");
    rmSync(link);
    symlinkSync(next, link);
    journal({ kind: "link", link, target });
  }
}

// ---- Services and the way back -------------------------------------------------------------------

function endService(service, file) {
  if (process.platform === "darwin") launch("bootout", `gui/${userInfo().uid}/com.${service}`);
  else spawnSync("systemctl", ["--user", "disable", "--now", basename(file)], { stdio: "ignore" });
}

function startService(service, file) {
  if (process.platform === "darwin") launch("bootstrap", `gui/${userInfo().uid}`, file);
  else {
    spawnSync("systemctl", ["--user", "daemon-reload"], { stdio: "ignore" });
    spawnSync("systemctl", ["--user", "enable", "--now", basename(file)], { stdio: "ignore" });
  }
}

function undo() {
  if (!existsSync(journalFile)) stop(`${to} holds no move to take back.`);
  if (present(from)) stop(`${from} exists already.`);
  if (present(join(to, "current")))
    stop(
      `Helpovi is installed in ${to}. Run "helpovi uninstall" first; what was written since the move is lost.`,
    );
  const { steps, services } = json(journalFile);
  for (const step of steps.toReversed()) {
    if (step.kind === "file") {
      const { mode } = lstatSync(step.copy);
      for (const suffix of ["-wal", "-shm"]) rmSync(`${step.file}${suffix}`, { force: true });
      copyFileSync(step.copy, step.file);
      chmodSync(step.file, mode & 0o777);
    } else if (step.kind === "link") {
      rmSync(step.link);
      symlinkSync(step.target, step.link);
    } else if (step.kind === "service") copyFileSync(step.copy, step.file.replace(from, to));
    else renameSync(step.to, step.from);
  }
  rmSync(join(from, "before-move"), { recursive: true });
  rmSync(join(from, "move.json"));
  for (const { service, file } of services) startService(service, file);
  say(`Everything is back in ${from}, and Novogent starts again.`);
}

if (args.includes("--undo")) undo();
else move();
