import { rmSync } from "node:fs";
import { constants, setPriority } from "node:os";
import { basename } from "node:path";

import { hermesVersion } from "../detect/hermes";
import { compareVersions } from "../detect/system";
import { layoutOf, type Layout } from "../layout";
import { readInstallation } from "../state";
import { activeVersion } from "../steps/app";
import { CHANNEL_URL, ChannelError, readChannel } from "./channel";
import { updateWay } from "./here";
import {
  busy,
  endedRun,
  fetchRelease,
  installedBuild,
  problemOf,
  runApart,
  runUpdate,
  startRelease,
  type ReleaseTrust,
} from "./install";
import { RELEASE_KEYS } from "./keys";
import {
  compareReleases,
  isNewer,
  MAX_ENVELOPE_BYTES,
  openRelease,
  ReleaseRefused,
  type ReleaseManifest,
} from "./manifest";
import { preparedRoot, versionPath } from "./prepared";
import {
  readPreparation,
  readReleaseState,
  releaseFiles,
  runs,
  writePreparation,
  type Preparation,
  type RunProblem,
} from "./store";

// Getting a release ready while the installed version keeps running: downloaded, checked, installed
// under `versions/` and tried on a copy of the data. The update that follows only switches to it.
// Preparing changes nothing people use, so it needs nobody's decision; switching does.

const AGAIN_MS = 6 * 60 * 60_000;
const BUSY_AGAIN_MS = 10 * 60_000;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Starts preparing the channel's newest release in a process of its own; false while one runs. */
export async function startPreparing(home: string): Promise<boolean> {
  const layout = layoutOf(home);
  const last = readPreparation(home);
  if (updateWay(home) !== "here" || !installedBuild(layout) || (last && runs(last))) return false;
  writePreparation(home, {
    envelope: last?.envelope ?? null,
    to: last?.to ?? null,
    startedAt: new Date().toISOString(),
    pid: null,
    end: null,
  });
  await runApart(layout, "prepare", ["--release", "--prepare"]);
  return true;
}

/** Starts preparing `release` unless it is ready, being prepared or failed a short while ago. */
export async function keepPrepared(
  home: string,
  release: ReleaseManifest,
  now = Date.now(),
): Promise<boolean> {
  if (preparedRoot(layoutOf(home), release)) return false;
  const last = readPreparation(home);
  const same = last?.to?.version === release.version && last.to.builtAt === release.builtAt;
  if (last?.end && (same || last.end.problem)) {
    const pause = last.end.problem === "busy" ? BUSY_AGAIN_MS : AGAIN_MS;
    if (now - Date.parse(last.end.at) < pause) return false;
  }
  return startPreparing(home);
}

/** Waits until no preparation runs, for at most `limit` milliseconds. */
export async function untilPrepared(home: string, limit = 20 * 60_000): Promise<void> {
  const until = Date.now() + limit;
  for (;;) {
    const last = readPreparation(home);
    if (!last || !runs(last) || Date.now() > until) return;
    await wait(1000);
  }
}

/** The newer release that is ready to switch to, its signature checked again; null when none is. */
export function preparedRelease(
  home: string,
  keys: readonly string[] = RELEASE_KEYS,
): ReleaseManifest | null {
  const layout = layoutOf(home);
  const last = readPreparation(home);
  const from = installedBuild(layout);
  if (!last?.envelope || !from || !last.end || last.end.problem) return null;
  try {
    const release = openRelease(last.envelope, keys);
    return isNewer(release, from) && preparedRoot(layout, release) ? release : null;
  } catch {
    return null;
  }
}

/**
 * Switches the installation to the release that is ready and waits for the end. `unready` when none
 * is or the switch could not begin, which changed nothing; `failed` when the version before it runs
 * again.
 */
export async function switchToPrepared(home: string): Promise<"switched" | "failed" | "unready"> {
  const release = preparedRelease(home);
  const run = release && (await startRelease(home, release, null));
  if (!run) return "unready";
  for (;;) {
    const ended = endedRun(home);
    if (ended?.id === run.id) {
      const { problem } = ended.end;
      if (!problem) return "switched";
      return problem === "update" || problem === "interrupted" ? "failed" : "unready";
    }
    await wait(500);
  }
}

/** The newest genuine release of the one the server saw and the one the channel gives now. */
async function newest(home: string, trust: ReleaseTrust) {
  const found: { envelope: string; release: ReleaseManifest }[] = [];
  let refused: unknown = null;
  const take = (envelope: string) => {
    try {
      found.push({ envelope, release: openRelease(envelope, trust.keys) });
    } catch (error) {
      refused ??= error;
    }
  };
  const saved = readReleaseState(home).envelope;
  if (saved) take(saved);
  try {
    take(await readChannel(CHANNEL_URL, MAX_ENVELOPE_BYTES, trust.fetcher));
  } catch (error) {
    if (!(error instanceof ChannelError)) throw error;
    refused ??= error;
  }
  const last = found.sort((a, b) => compareReleases(b.release, a.release))[0];
  if (!last) throw refused ?? new ReleaseRefused("manifest");
  return last;
}

/** Removes a version prepared earlier that never ran, once a newer one takes its place. */
function dropUnused(layout: Layout, earlier: Preparation["to"], next: ReleaseManifest): void {
  const from = installedBuild(layout);
  if (!earlier?.builtAt || !from) return;
  const { version, builtAt } = earlier;
  if (version === next.version && builtAt === next.builtAt) return;
  const folder = versionPath(layout, earlier);
  if (basename(folder) === activeVersion(layout)) return;
  // One that is older than what runs was installed since, and is the way back.
  if (isNewer({ ...next, version, builtAt }, from))
    rmSync(folder, { recursive: true, force: true });
}

/** The preparing process (`helpovi update --release --prepare`); its record is all it tells. */
export async function prepareRelease(
  home: string,
  trust: ReleaseTrust = { keys: RELEASE_KEYS },
): Promise<number> {
  const layout = layoutOf(home);
  const files = releaseFiles(home);
  const state = readInstallation(layout);
  let record = readPreparation(home);
  if (!state || !record || record.end || record.pid !== null || !runs(record)) return 2;
  const keep = (change: Partial<Preparation>) => {
    record = { ...record!, ...change };
    writePreparation(home, record);
  };
  const earlier = record.to;
  keep({ pid: process.pid });
  try {
    // The person works on this computer meanwhile; npm runs below this process and inherits it.
    setPriority(constants.priority.PRIORITY_BELOW_NORMAL);
  } catch {
    // It prepares as well at the usual priority.
  }

  let problem: RunProblem | null = null;
  try {
    const { envelope, release } = await newest(home, trust);
    const from = installedBuild(layout);
    if (from && isNewer(release, from)) {
      dropUnused(layout, earlier, release);
      keep({ envelope, to: { version: release.version, builtAt: release.builtAt } });
      const hermes = (await hermesVersion(state.hermes)) ?? state.hermes.version;
      if (hermes === null || compareVersions(hermes, release.minHermes) < 0) problem = "hermes";
      else if (!preparedRoot(layout, release)) {
        if (busy(layout, state)) problem = "busy";
        else {
          const root = await fetchRelease(release, files.preparing, trust);
          const code = await runUpdate(root, home, files.prepareLog, ["--prepare"]);
          if (code !== 0 || !preparedRoot(layout, release))
            problem = busy(layout, state) ? "busy" : "update";
        }
      }
    }
  } catch (error) {
    problem = problemOf(error);
  }
  rmSync(files.preparing, { recursive: true, force: true });
  keep({ end: { at: new Date().toISOString(), problem } });
  return problem ? 1 : 0;
}
