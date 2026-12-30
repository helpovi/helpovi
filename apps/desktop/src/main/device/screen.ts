import { accessSync, constants } from "node:fs";
import { homedir } from "node:os";
import { delimiter, join } from "node:path";

/** The program Hermes's screen tool speaks to on a person's computer, by the name Hermes calls it. */
const DRIVER = "cua-driver";
/** Where its installer and the usual package managers put it, beside what `PATH` names. */
const usual = (): string[] => [
  join(homedir(), ".local", "bin"),
  "/usr/local/bin",
  "/opt/homebrew/bin",
];

/** The folder that holds the screen driver, the folders of `path` first; null when there is none. */
export function screenDriverFolder(
  path: string,
  others: readonly string[] = usual(),
): string | null {
  for (const folder of [...path.split(delimiter), ...others]) {
    if (!folder) continue;
    try {
      accessSync(join(folder, DRIVER), constants.X_OK);
      return folder;
    } catch {
      // Not in this folder.
    }
  }
  return null;
}

/** `env` with the driver's folder on its `PATH`, so a command finds it by name as Hermes calls it. */
export function withScreenDriver(env: Record<string, string>): Record<string, string> {
  const folders = (env.PATH ?? "").split(delimiter).filter(Boolean);
  const folder = screenDriverFolder(env.PATH ?? "");
  if (!folder || folders.includes(folder)) return env;
  return { ...env, PATH: [...folders, folder].join(delimiter) };
}
