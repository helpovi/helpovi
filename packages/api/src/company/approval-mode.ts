import type { Database } from "@helpovi/db";
import { botBinding, hermesInstallation } from "@helpovi/db/schema/installations";
import { company, groups, passedWhenOff, type HermesHub } from "@helpovi/hermes";

import { and, eq, isNull } from "drizzle-orm";

import type { Ask } from "../schemas/chat";
import type { ApprovalMode } from "../schemas/company";
import type { GroupApproval } from "../schemas/groups";
import { autonomyOf } from "./autonomy";
import { BindingError } from "./bindings";
import { runChatAt } from "./chat-dispatch";
import type { CompanySource } from "./installations";
import { readPolicy } from "./policy";
import { locateProfile, runProfile } from "./profile-dispatch";
import { inRoom } from "./rooms";

const APPLY_EVERY_MS = 5 * 60_000;

/** How the Bot's Hermes asks before a risky step: never with full access, else as the policy says. */
export async function approvalModeOf(db: Database, botId: string): Promise<ApprovalMode> {
  const { approvalMode } = (await readPolicy(db)).policy;
  return approvalMode === "off" || (await autonomyOf(db, botId)) === "full" ? "off" : approvalMode;
}

/**
 * Gives every Bot, on whichever computer, the approval mode of its level. For after a level changed
 * or, with `full` for the Bots with full access alone, after the policy's mode was written to all. A
 * Bot that cannot be reached gets it from `followApprovalMode` or at its next ask.
 */
export async function applyApprovalModes(
  source: CompanySource,
  { full = false }: { full?: boolean } = {},
): Promise<void> {
  const { db } = source;
  // Every level asks nobody then, and the policy itself wrote that.
  if (await asksNobody(db)) return;
  const bots = await db
    .select({ botId: botBinding.botId })
    .from(botBinding)
    .where(isNull(botBinding.retiredAt));
  await Promise.allSettled(
    bots.map(async ({ botId }) => {
      const mode = await approvalModeOf(db, botId);
      if (!full || mode === "off") await runProfile(source, botId, { op: "approvalMode", mode });
    }),
  );
}

/** The approval mode of each Bot of the company's own computer that is not the policy's, by profile. */
async function ownModes(db: Database): Promise<ReadonlyMap<string, ApprovalMode>> {
  if (await asksNobody(db)) return new Map();
  const bots = await db
    .select({ botId: botBinding.botId, profile: botBinding.profile })
    .from(botBinding)
    .innerJoin(hermesInstallation, eq(hermesInstallation.id, botBinding.installationId))
    .where(and(isNull(botBinding.retiredAt), eq(hermesInstallation.primary, true)));
  const modes = new Map<string, ApprovalMode>();
  for (const { botId, profile } of bots) modes.set(profile, await approvalModeOf(db, botId));
  return modes;
}

/**
 * Keeps the policy's approval mode, or the one of its level, in every Bot of this computer. Hermes asks on its own where a
 * profile has none, and a Bot brought in with the plugin on, or changed in Hermes, has none or another.
 */
export function followApprovalMode(
  db: Database,
  hub: HermesHub,
  { log, now = Date.now }: { log: (line: string) => void; now?: () => number },
) {
  let next = 0;
  let told = "";
  return async (): Promise<void> => {
    if (now() < next) return;
    next = now() + APPLY_EVERY_MS;
    const { policy } = await readPolicy(db);
    const modes = await ownModes(db);
    const unreached = (
      await company.setEveryApprovalMode(hub, (name) => modes.get(name) ?? policy.approvalMode)
    ).join(", ");
    if (unreached && unreached !== told)
      log(`company: the approval mode did not reach ${unreached}`);
    told = unreached;
  };
}

const asksNobody = async (db: Database): Promise<boolean> =>
  (await readPolicy(db)).policy.approvalMode === "off";

/**
 * Lets an approval through that Hermes asked for although the policy or the Bot's level asks nobody,
 * and gives the Bot that mode again. False for an ask that stays with a person: Hermes asks for a saved card,
 * a connector's own question or a call past a spend limit whatever the mode is.
 */
export async function settleByPolicy(
  source: CompanySource,
  botId: string,
  ask: Ask,
): Promise<boolean> {
  if (ask.kind !== "approval" || (ask.target !== "command" && ask.target !== "screen"))
    return false;
  if ((await approvalModeOf(source.db, botId)) !== "off") return false;
  await runProfile(source, botId, { op: "approvalMode", mode: "off" }).catch(() => undefined);
  if (!passedWhenOff(ask)) return false;
  const target = await locateProfile(source, botId);
  const peek = await runChatAt(target, { kind: "answer", action: { op: "peek", askId: ask.id } });
  if (peek.kind !== "answer" || peek.result.op !== "peek") throw new BindingError("mismatch");
  const { pending } = peek.result;
  if (!pending) return false;
  const reply = await runChatAt(target, {
    kind: "answer",
    action: {
      op: "respond",
      askId: ask.id,
      sessionId: pending.ask.sessionId,
      topic: pending.topic,
      approvalId: pending.approvalId,
      handle: pending.handle,
      answer: { kind: "approval", choice: "once" },
    },
  });
  return reply.kind === "answer" && reply.result.op === "respond" && reply.result.answered;
}

/** The same in a group, where Hermes never runs a member on another computer without asking. */
export async function settleGroupByPolicy(
  source: CompanySource,
  groupId: string,
  approval: GroupApproval,
): Promise<boolean> {
  if (!passedWhenOff(approval) || (await approvalModeOf(source.db, approval.botId)) !== "off")
    return false;
  const hub = await source.hermes();
  const state = await inRoom(() => groups.roomState(hub, groupId));
  return answerGroupApproval(hub, state, approval.id, "once");
}

/** Answers what a member waits for in its group; false when nothing waits for that answer. */
export async function answerGroupApproval(
  hub: HermesHub,
  state: groups.HermesRoomState,
  approvalId: string,
  choice: "once" | "deny",
): Promise<boolean> {
  const action = state.driver_status?.pending_actions?.find(
    (each) => each.kind === "approval" && each.request_id === approvalId,
  );
  if (
    !action?.member_id ||
    !state.room.members.some((member) => member.member_id === action.member_id) ||
    !action.task_id ||
    action.execution_generation == null ||
    !action.request_id
  )
    return false;
  const { member_id, task_id, execution_generation, request_id } = action;
  await inRoom(() =>
    groups.approveTask(
      hub,
      state.room.room_id,
      { member_id, task_id, execution_generation, request_id },
      choice,
    ),
  );
  return true;
}
