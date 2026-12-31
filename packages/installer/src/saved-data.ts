import {
  chmodSync,
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
} from "node:fs";
import { dirname, join } from "node:path";

import { dumpLeavingRoom, freeBytes } from "./backup/archive";
import { copyClosed } from "./migrations";
import type { Layout } from "./layout";
import { dumpHoncho, honchoFiles, honchoInstalled, prepareHonchoRestore } from "./steps/honcho";
import { readEnvFile } from "./state";

// What an update keeps of one company to put it back as the earlier version left it: its database,
// memory's, and the files the server keeps in the Hermes home. Bots and their gateway go on during
// an update, so what they write themselves (their profiles, the working folder) is never put back.

/** Where an update keeps it: `updates/<version folder>/`. */
export function undoFiles(layout: Layout, folder: string) {
  const root = join(layout.home, "updates", folder);
  return {
    root,
    database: join(root, "helpovi.db"),
    trial: join(root, "trial.db"),
    memory: join(root, "honcho.dump"),
    /** The compose file that names the Honcho which wrote the dump. */
    compose: join(root, "honcho-compose.yaml"),
    companyFiles: join(root, "hermes-helpovi"),
  };
}
export type UndoFiles = ReturnType<typeof undoFiles>;

/** Puts a saved database in place of the one a newer version changed, journals and all. */
export function putDatabaseBack(saved: string, database: string): void {
  const temp = `${database}.restoring`;
  copyClosed(saved, temp);
  chmodSync(temp, 0o600);
  for (const suffix of ["-wal", "-shm", "-journal"])
    rmSync(`${database}${suffix}`, { force: true });
  renameSync(temp, database);
}

/** Written anew at every start, for the process that runs. */
const OF_THE_RUN: ReadonlySet<string> = new Set(["server.json", "api-hosts"]);

const companyFolder = (hermesHome: string) => join(hermesHome, "helpovi");

/** Saves the files the server keeps for the plugin in the Hermes home; the server must be stopped. */
export function saveCompanyFiles(hermesHome: string, undo: UndoFiles): void {
  const folder = companyFolder(hermesHome);
  rmSync(undo.companyFiles, { recursive: true, force: true });
  if (!existsSync(folder)) return;
  mkdirSync(undo.companyFiles, { recursive: true, mode: 0o700 });
  for (const name of readdirSync(folder))
    if (!OF_THE_RUN.has(name) && !name.endsWith(".tmp"))
      cpSync(join(folder, name), join(undo.companyFiles, name), {
        recursive: true,
        preserveTimestamps: true,
        verbatimSymlinks: true,
      });
}

/** Puts those files back one by one, each through a rename, since a gateway may read them. */
export function putCompanyFilesBack(hermesHome: string, undo: UndoFiles): void {
  if (!existsSync(undo.companyFiles)) return;
  const folder = companyFolder(hermesHome);
  mkdirSync(folder, { recursive: true, mode: 0o700 });
  for (const name of readdirSync(undo.companyFiles)) {
    const live = join(folder, name);
    const staged = join(folder, `.${name}.${process.pid}.tmp`);
    rmSync(staged, { recursive: true, force: true });
    cpSync(join(undo.companyFiles, name), staged, {
      recursive: true,
      preserveTimestamps: true,
      verbatimSymlinks: true,
    });
    // A folder is never renamed over one that holds something.
    if (existsSync(live)) rmSync(live, { recursive: true, force: true });
    renameSync(staged, live);
  }
}

/**
 * Saves memory's database and which Honcho it belongs to; a dump that fails or would fill the disk
 * leaves no part behind.
 */
export async function saveMemory(home: string, undo: UndoFiles): Promise<void> {
  try {
    await dumpLeavingRoom(
      undo.memory,
      () => freeBytes(dirname(undo.memory)),
      (signal) => dumpHoncho(home, undo.memory, signal),
    );
    copyFileSync(honchoFiles(home).compose, undo.compose);
  } catch (error) {
    for (const file of [undo.memory, undo.compose]) rmSync(file, { force: true });
    throw error;
  }
}

/** The images a compose file runs, which decide the form of Honcho's database. */
const imagesIn = (file: string) =>
  readFileSync(file, "utf8")
    .split("\n")
    .filter((line) => /^\s*image:/.test(line))
    .map((line) => line.trim())
    .join("\n");

/** Whether the update moved memory to another Honcho, which the earlier one's database left behind. */
export function memoryMoved(home: string, undo: UndoFiles): boolean {
  const { compose } = honchoFiles(home);
  return (
    honchoInstalled(home) &&
    [compose, undo.compose, undo.memory].every((file) => existsSync(file)) &&
    imagesIn(compose) !== imagesIn(undo.compose)
  );
}

/** Brings back the Honcho the update replaced with its database; the replaced one stays, stopped. */
export async function putMemoryBack(home: string, port: number, undo: UndoFiles): Promise<void> {
  const restored = await prepareHonchoRestore(home, {
    settings: readEnvFile(honchoFiles(home).env),
    dump: undo.memory,
    compose: readFileSync(undo.compose, "utf8"),
    serverPort: port,
  });
  await restored.commit();
}
