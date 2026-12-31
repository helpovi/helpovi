import { existsSync, readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

import { newCopyOf } from "@helpovi/db/saved-copies";

import { BackupError } from "./backup/errors";
import { copyDatabase, databaseOf, hermesHomeOf } from "./backup/make";
import { holdRunning, holdService } from "./backup/running";
import { backupFiles } from "./backup/settings";
import { appliedMigrations, newerMigrations } from "./company-data";
import { waitForServer } from "./finish";
import type { Layout } from "./layout";
import { stopServer } from "./listening";
import { installed, reloadPlugin, restartAndWait } from "./manage";
import {
  memoryMoved,
  putCompanyFilesBack,
  putDatabaseBack,
  putMemoryBack,
  undoFiles,
  type UndoFiles,
} from "./saved-data";
import { writeState, type InstallState } from "./state";
import { activate, activeVersion, compareBuilds, currentRoot, readPackage } from "./steps/app";
import { servicesFor } from "./steps/service";
import type { Ui } from "./ui";
import { installedWorkspaces } from "./workspaces";

/** One company of the installation, and what the last update kept of it. */
interface Company {
  layout: Layout;
  state: InstallState;
  database: string;
  undo: UndoFiles;
  /** The newer version changed its database, which the earlier one then refuses. */
  newer: boolean;
  /** The update moved its memory to another Honcho. */
  moved: boolean;
}

/** The newest installed version older than the running one, or null. */
function earlierVersion(layout: Layout): string | null {
  const active = activeVersion(layout);
  const running = currentRoot(layout);
  // A newer version beside this one is an update prepared for the owner's click, not the way back.
  const before = (path: string) => {
    try {
      const build = readPackage(join(path, "node_modules", "helpovi"));
      return !running || compareBuilds(build, readPackage(running)) < 0;
    } catch {
      return false;
    }
  };
  const older = readdirSync(layout.versions)
    .filter((name) => name !== active && !name.endsWith(".partial"))
    .map((name) => join(layout.versions, name))
    .filter((path) => statSync(path).isDirectory() && before(path))
    .sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)[0];
  return older ? join(older, "node_modules", "helpovi") : null;
}

/**
 * Puts back what the update saved of `companies`, whose server is stopped. Each present database
 * is kept beside the one that replaces it. When one cannot go back, those that did return to the
 * newer version's, so all of them always belong to one version. Memory follows by itself: Helpovi
 * runs without it, so its failure is told and changes nothing else.
 */
async function putDataBack(ui: Ui, companies: readonly Company[]): Promise<boolean> {
  const { t } = ui;
  const kept: { database: string; copy: string }[] = [];
  try {
    for (const { database, undo, state, newer } of companies) {
      if (!newer) continue;
      const copy = newCopyOf(database, appliedMigrations(database)?.at(-1) ?? "unknown");
      await copyDatabase(database, copy);
      kept.push({ database, copy });
      putDatabaseBack(undo.database, database);
      putCompanyFilesBack(hermesHomeOf(state), undo);
      ui.ok(t("rollback.dataBack", { kept: copy }));
    }
  } catch (error) {
    for (const { database, copy } of kept.toReversed()) {
      putDatabaseBack(copy, database);
      rmSync(copy, { force: true });
    }
    ui.fail(t("rollback.dataFailed"));
    ui.note(error instanceof Error ? error.message : String(error), t("update.stoppedBy"));
    return false;
  }
  for (const { layout, state, undo, moved } of companies) {
    if (!moved) continue;
    try {
      await ui.task(
        t("rollback.memory"),
        () => putMemoryBack(layout.home, state.port, undo),
        () => t("rollback.memoryBack"),
      );
    } catch {
      ui.warn(t("rollback.memoryFailed", { file: undo.memory }));
    }
  }
  return true;
}

/**
 * `helpovi rollback`: back to the version installed before the current one. Where the newer version
 * changed the data, the earlier one gets the data the update saved, and what was recorded since is
 * missing: that needs a yes, or `withData`.
 */
export async function rollback(ui: Ui, home: string, withData = false): Promise<number> {
  const releases: (() => void)[] = [];
  const hold = (directory: string) => releases.push(holdRunning(backupFiles(directory).running));
  try {
    const found = installed(ui, home);
    if (!found) return 1;
    releases.push(holdService(home));
    const children = installedWorkspaces(found.layout, found.state);
    for (const { layout } of [found, ...children])
      if (existsSync(backupFiles(layout.home).folder)) hold(layout.home);
    return await goBack(ui, found, children, withData);
  } catch (error) {
    if (!(error instanceof BackupError && error.problem === "busy")) throw error;
    ui.fail(ui.t("update.busy"));
    return 1;
  } finally {
    for (const release of releases.toReversed()) release();
  }
}

async function goBack(
  ui: Ui,
  found: { layout: Layout; state: InstallState },
  children: ReturnType<typeof installedWorkspaces>,
  withData: boolean,
): Promise<number> {
  const { t } = ui;
  const { layout, state } = found;
  const root = earlierVersion(layout);
  if (!root) {
    ui.fail(t("rollback.none"));
    return 1;
  }
  const registry = "20261221001404_hermes_installations";
  if (
    existsSync(join(layout.current, "migrations", registry)) &&
    !existsSync(join(root, "migrations", registry))
  ) {
    ui.fail(t("rollback.incompatible"));
    return 1;
  }
  const { version, folder, workspaces } = readPackage(root);
  if (children.length && workspaces !== 1) {
    ui.fail(t("update.incompatible"));
    return 1;
  }
  const active = activeVersion(layout) ?? "";
  const company = (at: Layout, its: InstallState, database: string, undo: UndoFiles): Company => ({
    layout: at,
    state: its,
    database,
    undo,
    newer: newerMigrations(database, join(root, "migrations")).length > 0,
    moved: memoryMoved(at.home, undo),
  });
  const companies = [
    company(layout, state, databaseOf(layout), undoFiles(layout, active)),
    ...children.map((child) =>
      company(
        child.layout,
        child.state,
        child.layout.database,
        undoFiles(layout, join(active, "workspaces", child.record.id)),
      ),
    ),
  ];
  const changed = companies.filter(({ newer, moved }) => newer || moved);
  const services = servicesFor(state.service);
  if (changed.length > 0) {
    // Asked while the newer version still runs, so a no changes nothing.
    if (changed.some(({ newer, undo }) => newer && !existsSync(undo.database))) {
      ui.fail(t("rollback.newerData"));
      return 1;
    }
    const savedAt = new Date(
      Math.min(
        ...changed.map(({ newer, undo }) =>
          Number(statSync(newer ? undo.database : undo.memory).mtime),
        ),
      ),
    );
    const agreed =
      withData ||
      (ui.attended &&
        (await ui.confirm(
          t(
            changed.some(({ newer }) => newer)
              ? changed.some(({ moved }) => moved)
                ? "rollback.askBoth"
                : "rollback.askData"
              : "rollback.askMemory",
            { at: savedAt.toLocaleString() },
          ),
          false,
        )));
    if (!agreed) {
      ui.fail(t("rollback.newerData"));
      ui.info(t("rollback.withData", { at: savedAt.toLocaleString() }));
      return 1;
    }
    if (!services && (await waitForServer(layout, state.port, 1_000)) !== null) {
      ui.fail(t("rollback.stopFirst"));
      return 1;
    }
    if (services) await stopServer(services, layout);
    if (!(await putDataBack(ui, changed))) {
      await restartAndWait(ui, layout, state, t("update.unchanged", { version: state.version }));
      return 1;
    }
  }
  activate(layout, root);
  for (const target of [found, ...children])
    writeState(target.layout, { ...target.state, version, updatedAt: new Date().toISOString() });
  return restartAndWait(ui, layout, state, t("rollback.done", { folder }), async () => {
    for (const target of [found, ...children]) await reloadPlugin(ui, target.state);
  });
}
