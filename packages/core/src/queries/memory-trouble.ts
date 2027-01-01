import type { MemoryServiceStatus } from "@helpovi/api/schemas/memory";
import type { MemoryCause } from "@helpovi/api/schemas/missing-parts";
import { useTranslation } from "@helpovi/i18n";

import { useApi } from "./api.ts";
import { useMemoryHost, useMemoryHostSetup } from "./memory-setup.ts";

// Why memory does not work and the one thing an owner does about it, for the chat and Settings.

/**
 * `start` starts memory's own Honcho, `connect` gives its address or key again, `check` asks it once
 * more, `models` picks another model; the others open the page that settles it.
 */
export type MemoryStep = "start" | "connect" | "check" | "models" | "accounts" | "budget";

const STEPS: Record<MemoryCause, MemoryStep> = {
  keyRefused: "connect",
  unreachable: "connect",
  slow: "check",
  failing: "check",
  credit: "check",
  stopped: "start",
  dockerStopped: "start",
  noModel: "models",
  // The budget page also holds the pause and ends it.
  paused: "budget",
  limit: "budget",
  modelCredit: "accounts",
  modelRefused: "accounts",
  modelFailing: "models",
};

export const memoryStep = (cause: MemoryCause): MemoryStep => STEPS[cause];

export const MEMORY_PLACES = { accounts: "/settings/models", budget: "/company/budget" } as const;
export type MemoryPlace = "/settings/memory" | (typeof MEMORY_PLACES)[keyof typeof MEMORY_PLACES];

/** What an owner does next about a memory that is on, or null while it works. */
export function memoryTroubleStep(service: MemoryServiceStatus): MemoryStep | null {
  const cause = service.cause ?? service.notLearning;
  return cause ? memoryStep(cause) : null;
}

/** Why memory does not work, in one sentence; null while it does. */
export function useMemoryTroubleText(service: MemoryServiceStatus): string | null {
  const { t } = useTranslation();
  if (service.cause) return t(`memory.trouble.${service.cause}`);
  return service.notLearning ? t(`memory.notLearning.${service.notLearning}`) : null;
}

/** Starting memory's own Honcho again, and following a start that runs. */
export function useMemoryStart() {
  const { t } = useTranslation();
  const { tell } = useApi();
  const running = useMemoryHost().data?.setup.state === "running";
  const { step, problem, start } = useMemoryHostSetup(running, () =>
    tell({ tone: "success", text: t("memory.trouble.started") }),
  );
  return {
    busy: step !== null,
    step: step ? t(`memory.host.steps.${step}`) : null,
    problem,
    start,
  };
}
