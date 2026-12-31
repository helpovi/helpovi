import type { Database } from "@helpovi/db";
import type { BetterAuthPlugin } from "better-auth";
import { createAuthMiddleware, getSessionFromCtx } from "better-auth/api";

import { disconnectAssistants } from "./assistant-grants";

/**
 * Signing out everywhere else, by itself or with a new password, ends the person's outside
 * assistants too (ADR-034): whoever could sign in as them could also have connected one, and its
 * grant outlives every session. It is part of every sign-in, also of the one for plain http
 * addresses, which offers no assistant itself.
 */
export function signOutAssistants(database: Database): BetterAuthPlugin {
  return {
    id: "helpovi-sign-out-assistants",
    hooks: {
      after: [
        {
          matcher: (ctx) => ctx.path === "/change-password",
          handler: createAuthMiddleware(async (ctx) => {
            // A password change makes a new session only once it ended all the others.
            const signedIn = ctx.context.newSession;
            if (signedIn) await disconnectAssistants(database, signedIn.user.id);
          }),
        },
        {
          matcher: (ctx) => ctx.path === "/revoke-other-sessions",
          handler: createAuthMiddleware(async (ctx) => {
            const session = await getSessionFromCtx(ctx);
            if (session) await disconnectAssistants(database, session.user.id);
          }),
        },
      ],
    },
  };
}
