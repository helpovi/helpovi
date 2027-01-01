import { mkdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

import { waitForServer } from "./finish";
import { sharedHermesWarning } from "./impact";
import { keepTunnels, restartServer } from "./listening";
import { installed } from "./manage";
import { settleHermes } from "./onboard";
import { writeHermesEnv } from "./server-env";
import { securePrivate, writeState, type HermesChoice, type InstallState } from "./state";
import { currentRoot } from "./steps/app";
import { readyHome, refreshGatewayService, reportGateway } from "./steps/hermes";
import {
  detectDocker,
  honchoAddress,
  HonchoError,
  honchoRunning,
  honchoStarted,
  startHoncho,
} from "./steps/honcho";
import { settleNode } from "./steps/node";
import { serverService, servicesFor } from "./steps/service";
import { Stop, type Ui } from "./ui";
import { sharesRuntime } from "./workspaces";

/** How a repair ended. */
export interface RepairResult {
  /** The server reaches the company's Hermes now. */
  reachable: boolean;
  /** The server must start afresh to reach Hermes, and it was not restarted here. */
  restart: boolean;
}

/** Whether memory is on with the Honcho kept in `home`; one turned off or run elsewhere is not. */
export function memoryHere(home: string, databaseFile: string): boolean {
  if (!honchoStarted(home)) return false;
  const database = new DatabaseSync(databaseFile, { readOnly: true });
  try {
    return (
      database
        .prepare("SELECT 1 FROM memory_service WHERE enabled = 1 AND url = ?")
        .get(honchoAddress(home)) !== undefined
    );
  } finally {
    database.close();
  }
}

/** Starts memory's Honcho again when it stopped; what keeps it down is told, never thrown. */
async function wakeMemory(ui: Ui, home: string, databaseFile: string): Promise<void> {
  const { t } = ui;
  try {
    if (!memoryHere(home, databaseFile)) return;
    if ((await detectDocker()) === "ready" && (await honchoRunning(home)) !== false) return;
    await ui.task(
      t("repair.memory"),
      () => startHoncho(home),
      () => t("repair.memoryStarted"),
    );
  } catch (error) {
    const problem = error instanceof HonchoError ? error.problem : "start";
    ui.warn(t("repair.memoryFailed", { reason: t(`memory.problems.${problem}`) }));
  }
}

/**
 * `helpovi repair`: finds this installation's Hermes again and puts back what the server needs to
 * reach it: a usable Hermes (Hermes's own update or installer when there is none), the Node
 * launcher, the Hermes home, Helpovi's plugin, an existing gateway service brought up to date
 * with the installed Hermes, the server's settings, a tunnel that stopped, and
 * memory's own Honcho when its containers are down. Every step is one `onboard` runs and leaves what
 * is already right as it is; the company's data, address and Hermes home stay. With `restart`
 * the server restarts here when its settings changed, Hermes answers or it does not run; without it
 * (the server repairing itself) the result says whether it must.
 */
export async function repair(
  ui: Ui,
  home: string,
  options: { restart: boolean },
): Promise<RepairResult | null> {
  const { t } = ui;
  const found = installed(ui, home);
  if (!found) return null;
  const { layout, state } = found;
  ui.intro(t("repair.title"));
  try {
    if (!currentRoot(layout)) throw new Stop(t("repair.noVersion"));
    const warning = sharedHermesWarning(home, t);
    if (warning) throw new Stop(warning);
    const hermes = await settleHermes(
      ui,
      { hermesBin: state.hermes.bin, skipBrowser: true },
      sharesRuntime(home),
    );
    securePrivate(layout);
    const node = await settleNode(ui, layout, hermes.bin);
    const choice: HermesChoice = {
      ...state.hermes,
      bin: hermes.bin,
      agentDir: hermes.agentDir ?? state.hermes.agentDir,
      version: hermes.version,
    };
    if (choice.bin !== state.hermes.bin)
      ui.info(t("repair.moved", { from: state.hermes.bin, to: choice.bin }));

    mkdirSync(state.workspace, { recursive: true, mode: 0o700 });
    await readyHome(ui, choice, state.workspace, layout.current);

    // Helpovi installs a gateway service only for the person's own home (see `onboard`); one it
    // finds there is brought up to date, and a home without one keeps it so.
    const services = servicesFor(state.service);
    let gatewayService = state.gatewayService;
    if (services && choice.mode === "existing") {
      const refreshed = await ui.task(
        t("repair.gateway"),
        () => refreshGatewayService(choice),
        (result) =>
          result === null
            ? t("repair.noGatewayService")
            : result.ok
              ? t("repair.gatewayStarted")
              : t("repair.gatewayFailed"),
      );
      if (refreshed && !refreshed.ok)
        ui.warn((refreshed.stderr || refreshed.stdout).trim().split("\n").slice(-3).join("\n"));
      gatewayService = refreshed !== null;
    }

    const next: InstallState = {
      ...state,
      hermes: choice,
      node,
      gatewayService,
      updatedAt: new Date().toISOString(),
    };
    writeState(layout, next);
    const changed = writeHermesEnv(layout, next);
    const reachable = await reportGateway(ui, choice);
    // The company's address can be dead while the server and Hermes are well.
    await keepTunnels(layout, (line) => ui.warn(line));
    await wakeMemory(ui, home, layout.database);

    // A server that attached while Hermes was out keeps its failed connection, so it starts afresh
    // once Hermes answers; new settings need a start as well.
    let restart = changed || reachable;
    if (options.restart && services) {
      if (restart || !(await services.status("server", layout)).running) {
        await ui.task(
          t("service.starting"),
          () => restartServer(services, layout, serverService(layout)),
          () => t("service.started"),
        );
        const version = await ui.task(
          t("health.waiting"),
          () => waitForServer(layout, state.port),
          (answer) => (answer === null ? t("health.timeout") : t("health.up", { version: answer })),
        );
        if (version === null) ui.fail(t("health.failed"));
      }
      restart = false;
    }
    ui.outro(reachable ? t("repair.done") : t("repair.notDone"));
    return { reachable, restart };
  } catch (error) {
    if (error instanceof Stop) {
      ui.fail(error.message);
      ui.outro(t("repair.stopped"));
      return null;
    }
    throw error;
  }
}
