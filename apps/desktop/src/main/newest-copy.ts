/**
 * Which copy of the Mac app runs. macOS knows every copy of an app by one identifier and may open
 * any of them, a backup or an old download included, so a copy that finds a newer one among the
 * installed apps hands over to it.
 */
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

import { compareVersions } from "@novogent/installer";

export interface AppCopy {
  /** The `.app` folder. */
  path: string;
  version: string;
}

/** The copy of `appId` at `path`, or null where another app or none is. */
export function copyAt(path: string, appId: string): AppCopy | null {
  let plist: string;
  try {
    plist = readFileSync(join(path, "Contents", "Info.plist"), "utf8");
  } catch {
    return null;
  }
  const value = (key: string) =>
    plist.match(new RegExp(`<key>${key}</key>\\s*<string>([^<]*)</string>`))?.[1];
  const version = value("CFBundleShortVersionString");
  return version && value("CFBundleIdentifier") === appId ? { path, version } : null;
}

/** The newest of `installed` that is newer than the running copy, or null when none is. */
export function newerCopy(
  running: AppCopy,
  installed: readonly (AppCopy | null)[],
): AppCopy | null {
  let newest = running;
  for (const copy of installed)
    if (copy && compareVersions(copy.version, newest.version) > 0) newest = copy;
  return newest === running ? null : newest;
}

/** Opens a newer installed copy with this one's arguments; whether it did, so this one can end. */
export function handOver(input: { execPath: string; version: string; appId: string }): boolean {
  const newer = newerCopy(
    // The program is at Contents/MacOS inside the .app folder.
    { path: resolve(input.execPath, "../../.."), version: input.version },
    ["/Applications", join(homedir(), "Applications")].map((folder) =>
      copyAt(join(folder, "Novogent.app"), input.appId),
    ),
  );
  if (!newer) return false;
  // Without `-n` macOS brings the running copy of this identifier forward, which is this one.
  const args = ["-n", newer.path, "--args", ...process.argv.slice(1)];
  return spawnSync("/usr/bin/open", args).status === 0;
}
