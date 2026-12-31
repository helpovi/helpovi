import { randomBytes, randomUUID } from "node:crypto";

import type { Database } from "@helpovi/db";
import { passkey, session, user } from "@helpovi/db/schema/auth";
import { makeSignature } from "better-auth/crypto";
import { and, eq, gt } from "drizzle-orm";
import z from "zod";

import type { AssistantGrant } from "./assistant-grants";

// The person's own account through an outside assistant (ADR-034). better-auth changes an account
// only for a session, so a change runs under one made for that call and deleted after it. It is as
// old as the grant, so what needs a recent sign-in needs a recent agreement here.

const MARK = "helpovi-assistant:";

/** What an assistant changes of its person's sign-in; none of it is a new way to sign in. */
export const accountChangeSchema = z.discriminatedUnion("do", [
  z.object({ do: z.literal("setName"), name: z.string().min(1).max(100) }),
  z.object({
    do: z.literal("changePassword"),
    currentPassword: z.string().min(1).max(256),
    newPassword: z.string().min(1).max(256),
  }),
  z.object({ do: z.literal("signOutDevice"), id: z.string().min(1).max(200) }),
  z.object({ do: z.literal("signOutOthers") }),
  z.object({ do: z.literal("removePasskey"), id: z.string().min(1).max(200) }),
  z.object({ do: z.literal("startCodes"), password: z.string().min(1).max(256) }),
  z.object({ do: z.literal("finishCodes"), code: z.string().trim().min(1).max(20) }),
  z.object({ do: z.literal("stopCodes"), password: z.string().min(1).max(256) }),
  z.object({ do: z.literal("newBackupCodes"), password: z.string().min(1).max(256) }),
]);
export type AccountChange = z.infer<typeof accountChangeSchema>;

export type AccountAnswer = { ok: true; result: unknown } | { ok: false; problem: string };

/** The person's account as Settings shows it; a device is named by an id, never by its token. */
export async function accountOf(db: Database, userId: string) {
  const [[person], devices, passkeys] = await Promise.all([
    db
      .select({ name: user.name, email: user.email, codes: user.twoFactorEnabled })
      .from(user)
      .where(eq(user.id, userId)),
    db
      .select({
        id: session.id,
        device: session.userAgent,
        address: session.ipAddress,
        signedInAt: session.createdAt,
        lastSeenAt: session.updatedAt,
      })
      .from(session)
      .where(and(eq(session.userId, userId), gt(session.expiresAt, new Date()))),
    db
      .select({ id: passkey.id, name: passkey.name, addedAt: passkey.createdAt })
      .from(passkey)
      .where(eq(passkey.userId, userId)),
  ]);
  return {
    name: person?.name ?? "",
    email: person?.email ?? "",
    authenticatorCodes: person?.codes === true,
    devices: devices.filter(({ device }) => !device?.startsWith(MARK)),
    passkeys,
  };
}

/** The better-auth call of a change. */
function requestOf(change: Exclude<AccountChange, { do: "signOutDevice" }>): [string, object] {
  switch (change.do) {
    case "setName":
      return ["/update-user", { name: change.name }];
    case "changePassword":
      return [
        "/change-password",
        {
          currentPassword: change.currentPassword,
          newPassword: change.newPassword,
          revokeOtherSessions: true,
        },
      ];
    case "signOutOthers":
      return ["/revoke-other-sessions", {}];
    case "removePasskey":
      return ["/passkey/delete-passkey", { id: change.id }];
    case "startCodes":
      return ["/two-factor/enable", { password: change.password }];
    case "finishCodes":
      return ["/two-factor/verify-totp", { code: change.code }];
    case "stopCodes":
      return ["/two-factor/disable", { password: change.password }];
    case "newBackupCodes":
      return ["/two-factor/generate-backup-codes", { password: change.password }];
  }
}

const answerSchema = z.object({
  code: z.string().optional(),
  message: z.string().optional(),
  totpURI: z.string().optional(),
  backupCodes: z.array(z.string()).optional(),
});

const SESSION_MS = 7 * 24 * 60 * 60_000;

/**
 * Makes one change to the account of the grant's person. `ask` answers a request to `/api/auth` at
 * `origin` as one from the assistant's own address, so the sign-in limits count it there.
 */
export async function changeAccount(
  db: Database,
  secret: string,
  { grant, origin }: { grant: AssistantGrant; origin: string },
  change: AccountChange,
  ask: (request: Request) => Promise<Response>,
): Promise<AccountAnswer> {
  const { userId } = grant;
  if (change.do === "signOutDevice") {
    const ended = await db
      .delete(session)
      .where(and(eq(session.id, change.id), eq(session.userId, userId)))
      .returning({ id: session.id });
    return ended.length > 0
      ? { ok: true, result: { ok: true } }
      : { ok: false, problem: "No such device is signed in." };
  }
  const [path, body] = requestOf(change);
  const mark = MARK + randomUUID();
  const token = randomBytes(32).toString("hex");
  await db.insert(session).values({
    id: randomUUID(),
    token,
    userId,
    userAgent: mark,
    createdAt: grant.connectedAt,
    updatedAt: new Date(),
    expiresAt: new Date(Date.now() + SESSION_MS),
  });
  try {
    const signed = encodeURIComponent(`${token}.${await makeSignature(token, secret)}`);
    const name = "better-auth.session_token";
    const reply = await ask(
      new Request(`${origin}/api/auth${path}`, {
        method: "POST",
        headers: {
          host: new URL(origin).host,
          origin,
          "content-type": "application/json",
          "user-agent": mark,
          cookie: `${name}=${signed}; __Secure-${name}=${signed}`,
        },
        body: JSON.stringify(body),
      }),
    );
    const said = answerSchema.safeParse(await reply.json().catch(() => null));
    const { code, message, totpURI, backupCodes } = said.success ? (said.data ?? {}) : {};
    if (!reply.ok)
      return {
        ok: false,
        problem:
          code === "SESSION_NOT_FRESH"
            ? "This needs a recent agreement. The person connects the assistant again, or does it in Helpovi, Settings, Security."
            : `${code ?? reply.status}${message ? `: ${message}` : ""}`,
      };
    return {
      ok: true,
      result: {
        ok: true,
        ...(totpURI ? { totpURI } : {}),
        ...(backupCodes ? { backupCodes } : {}),
      },
    };
  } finally {
    // A new password and finished codes replace the session, and the new one carries the mark too.
    await db.delete(session).where(and(eq(session.userId, userId), eq(session.userAgent, mark)));
  }
}
