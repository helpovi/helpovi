import type { Database } from "@helpovi/db";
import { company, groups, passedWhenOff, type HermesHub } from "@helpovi/hermes";

import type { Ask } from "../schemas/chat";
import type { GroupApproval } from "../schemas/groups";
import { BindingError } from "./bindings";
import { runChatAt } from "./chat-dispatch";
import type { CompanySource } from "./installations";
import { readPolicy } from "./policy";
import { locateProfile, runProfile } from "./profile-dispatch";
import { inRoom } from "./rooms";

const APPLY_EVERY_MS = 5 * 60_000;

/**
 * Keeps the policy's approval mode in every Bot of this computer. Hermes asks on its own where a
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
    const unreached = (await company.setEveryApprovalMode(hub, policy.approvalMode)).join(", ");
    if (unreached && unreached !== told)
      log(`company: the approval mode did not reach ${unreached}`);
    told = unreached;
  };
}

const asksNobody = async (db: Database): Promise<boolean> =>
  (await readPolicy(db)).policy.approvalMode === "off";

/**
 * Lets an approval through that Hermes asked for although the policy asks nobody, and gives the Bot
 * the policy's mode again. False for an ask that stays with a person: Hermes asks for a saved card,
 * a connector's own question or a call past a spend limit whatever the mode is.
 */
export async function settleByPolicy(
  source: CompanySource,
  botId: string,
  ask: Ask,
): Promise<boolean> {
  if (ask.kind !== "approval" || (ask.target !== "command" && ask.target !== "screen"))
    return false;
  if (!(await asksNobody(source.db))) return false;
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
  if (!passedWhenOff(approval) || !(await asksNobody(source.db))) return false;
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
