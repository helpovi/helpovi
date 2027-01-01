import { createHash, randomBytes } from "node:crypto";

import type { BetterAuthPlugin } from "better-auth";
import {
  APIError,
  createAuthEndpoint,
  getSessionFromCtx,
  sessionMiddleware,
} from "better-auth/api";
import { setSessionCookie } from "better-auth/cookies";
import z from "zod";

import { isOwnComputer } from "./phone";

/** The computer the server runs on, as far as somebody who uses it needs it. */
export interface ThisComputer {
  /** Where this computer opens the server without a tunnel; null while that is not known. */
  origin(): string | null;
  /** Whether a browser that names itself `userAgent`, seen at `address`, looks to be on it. */
  holds(address: string, userAgent: string): Promise<boolean>;
}

/** The new tab opens at once, so the code never needs to wait longer. */
const LIFETIME_MS = 60_000;
const key = (code: string) =>
  `helpovi-this-computer:${createHash("sha256").update(code).digest("base64url")}`;

const madeSchema = z.object({
  userId: z.string().min(1),
  sessionId: z.string().min(1),
  from: z.string(),
});

const invalid = () =>
  APIError.from("BAD_REQUEST", {
    code: "MOVE_CODE_INVALID",
    message: "This link has expired or was already used.",
  });

/**
 * Moves somebody who uses the server's own computer from an address for other devices to the one on
 * it, still signed in. The code works once, for a minute, and only for a program on that computer,
 * so it is of no use to whoever else reads it. The sign-in it makes is as old as the one it came
 * from and ends when that one would: moving never counts as a recent sign-in.
 */
export function thisComputerSignIn(
  /** The header that holds the caller's address, written by the server itself. */
  caller: string,
  computer?: ThisComputer,
): BetterAuthPlugin {
  return {
    id: "helpovi-this-computer",
    rateLimit: [
      { pathMatcher: (path) => path === "/this-computer/code", window: 600, max: 20 },
      { pathMatcher: (path) => path === "/this-computer/arrive", window: 60, max: 10 },
    ],
    endpoints: {
      /** The address to move to, or null for a browser that is elsewhere or there already. */
      readThisComputer: createAuthEndpoint(
        "/this-computer",
        { method: "GET", use: [sessionMiddleware] },
        async (ctx) => {
          const headers = ctx.headers ?? new Headers();
          const origin = computer?.origin() ?? null;
          const address = headers.get(caller) ?? "";
          const there =
            origin !== null &&
            !isOwnComputer(headers, address) &&
            (await computer?.holds(address, headers.get("user-agent") ?? ""));
          return ctx.json({ origin: there ? origin : null });
        },
      ),
      createThisComputerCode: createAuthEndpoint(
        "/this-computer/code",
        { method: "POST", use: [sessionMiddleware] },
        async (ctx) => {
          const { session } = ctx.context.session;
          const code = randomBytes(32).toString("base64url");
          const from = ctx.headers?.get("origin") ?? "";
          await ctx.context.internalAdapter.createVerificationValue({
            identifier: key(code),
            value: JSON.stringify({ userId: session.userId, sessionId: session.id, from }),
            expiresAt: new Date(Date.now() + LIFETIME_MS),
          });
          return ctx.json({ code });
        },
      ),
      /** Signs the new tab in, unless somebody is signed in there, and names the page it came from. */
      arriveAtThisComputer: createAuthEndpoint(
        "/this-computer/arrive",
        { method: "POST", body: z.object({ code: z.string().regex(/^[A-Za-z0-9_-]{43}$/) }) },
        async (ctx) => {
          const headers = ctx.headers ?? new Headers();
          if (!isOwnComputer(headers, headers.get(caller) ?? "")) throw invalid();
          const adapter = ctx.context.internalAdapter;
          const row = await adapter.consumeVerificationValue(key(ctx.body.code));
          if (!row || row.expiresAt.getTime() <= Date.now()) throw invalid();
          const { userId, sessionId, from } = madeSchema.parse(JSON.parse(row.value));
          const maker = await ctx.context.adapter.findOne<{ createdAt: Date; expiresAt: Date }>({
            model: "session",
            where: [
              { field: "id", value: sessionId },
              { field: "userId", value: userId },
            ],
          });
          const user = await adapter.findUserById(userId);
          if (!maker || maker.expiresAt.getTime() <= Date.now() || !user) throw invalid();
          const present = await getSessionFromCtx(ctx);
          if (present) return ctx.json({ from });
          const made = await adapter.createSession(userId);
          const age = { createdAt: maker.createdAt, expiresAt: maker.expiresAt };
          const session = await adapter.updateSession(made.token, age);
          if (!session) throw invalid();
          await setSessionCookie(ctx, { session: { ...made, ...age }, user });
          return ctx.json({ from });
        },
      ),
    },
  };
}
