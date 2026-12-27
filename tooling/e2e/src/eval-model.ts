import { expect } from "@playwright/test";

import { rpc, type StateCookie } from "./account.ts";
import type { StackUrls } from "./stack/stack.ts";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

/** The model the run names: a default would spend on whichever model a service lists first. */
function modelPick(): { service: string; model: string } {
  const [service = "", ...rest] = (process.env.BOT_EVAL_MODEL ?? "").split("/");
  const model = rest.join("/");
  if (!service || !model)
    throw new Error("Name the model: BOT_EVAL_MODEL=<service>/<model>, such as openai-codex/<id>.");
  return { service, model };
}

/** Every model the Bot can be given now, as `<service>/<model>`. */
async function offeredModels(
  stack: StackUrls,
  cookies: readonly StateCookie[],
  botId: string,
): Promise<string[]> {
  const options = await rpc(stack, "models/options", { botId }, cookies, 60_000);
  const groups = isRecord(options) && Array.isArray(options.groups) ? options.groups : [];
  return groups
    .filter(isRecord)
    .flatMap(({ service, models }) =>
      (Array.isArray(models) ? models : [])
        .filter(isRecord)
        .map(({ id }) => `${String(service)}/${String(id)}`),
    );
}

/** Puts a Bot of an evaluation on the real model the run names; resolves to its name. */
export async function giveModel(
  stack: StackUrls,
  cookies: readonly StateCookie[],
  botId: string,
): Promise<string> {
  const pick = modelPick();
  const model = `${pick.service}/${pick.model}`;
  // Hermes fills a new Bot's list of models in the background; a refusal would not say so.
  await expect
    .poll(() => offeredModels(stack, cookies, botId).catch(() => []), {
      message: `the Bot is offered ${model}`,
      timeout: 90_000,
      intervals: [3_000],
    })
    .toContain(model);
  const set = await rpc(stack, "models/set", { botId, ...pick, confirmed: true }, cookies, 120_000);
  expect(set, `the Bot runs on ${model}`).toEqual({ outcome: "saved", warnings: [] });
  return model;
}
