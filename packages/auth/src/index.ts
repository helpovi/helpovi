import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2";
import { expo } from "@better-auth/expo";
import type { Database } from "@helpovi/db";
import * as schema from "@helpovi/db/schema/auth";
import { betterAuth } from "better-auth";

import { accessRules } from "./access";
import { changeAccount, type AccountAnswer, type AccountChange } from "./assistant-account";
import {
  assistantAccess,
  assistantGate,
  isAssistantDiscovery,
  type AssistantCall,
  UNUSED_ASSISTANT_PATHS,
} from "./assistants";
import { desktopSignIn } from "./desktop";
import {
  originNamedBy,
  phoneAddressesFor,
  plainHostsFor,
  signInOriginsFor,
  trustedOriginsFor,
  type AuthConfig,
} from "./origins";
import { passkeys } from "./passkeys";
import { passwordFallback } from "./password";
import { phonePairing } from "./phone";
import { signInLimits } from "./rate-limit";
import { signOutAssistants } from "./sign-out-assistants";
import { type ThisComputer, thisComputerSignIn } from "./this-computer";
import { authenticatorCodes, UNUSED_TWO_FACTOR_PATHS } from "./two-factor";

export { trustedOriginsFor, type AuthConfig, type ThisComputer };

/** Where `createSignIn` tells better-auth the caller's address; it replaces what a caller sends. */
const CLIENT_ADDRESS = "x-helpovi-client-address";
/** The `address:port` of this computer the caller reached; it too replaces what a caller sends. */
const REACHED_ADDRESS = "x-helpovi-reached-address";

/**
 * The cookies a sign-in sets: Secure, for every https address and for localhost, or plain, for an
 * http address on the local network, where a browser drops a Secure cookie and with it the session.
 */
export type CookieSecurity = "secure" | "plain";

/** What better-auth serves and no Helpovi client asks for; each would only be one more way in. */
const UNUSED_PATHS = [
  "/account-info",
  "/change-email",
  "/delete-user",
  "/get-access-token",
  "/link-social",
  "/refresh-token",
  "/request-password-reset",
  "/reset-password",
  "/revoke-sessions",
  "/send-verification-email",
  "/sign-in/social",
  "/unlink-account",
  "/update-session",
  "/verify-email",
  "/verify-password",
];

export function createAuth(
  env: AuthConfig,
  database: Database,
  cookies: CookieSecurity = "secure",
  computer?: ThisComputer,
) {
  // Accounts the passkey sign-up admitted itself; the sign-up rules let each through once.
  const admitted = new Set<string>();
  return betterAuth({
    database: drizzleAdapter(database, {
      provider: "sqlite",
      schema,
    }),
    trustedOrigins: trustedOriginsFor(env),
    rateLimit: { enabled: env.NODE_ENV === "production", customStorage: signInLimits(database) },
    emailAndPassword: { enabled: true },
    disabledPaths: [...UNUSED_PATHS, ...UNUSED_TWO_FACTOR_PATHS, ...UNUSED_ASSISTANT_PATHS],
    user: {
      additionalFields: {
        // Set on the installation's owners: its first account, and each person an owner made one
        // (`transfer.setOwner`). Members leave it empty; a request can never set it.
        superadmin: {
          type: "boolean",
          required: false,
          input: false,
        },
        // Set while an owner keeps the account closed (`people.close`): it signs in nowhere, and
        // nothing runs for it. Its access stays on record for the day it is opened again.
        closedAt: {
          type: "date",
          required: false,
          input: false,
        },
      },
    },
    ...accessRules(database, admitted, env.HELPOVI_OWNER_CODE),
    secret: env.BETTER_AUTH_SECRET,
    // One server answers at several trusted addresses (localhost, a LAN name, a tunnel domain), each
    // with its own cookies and passkeys; a request naming any other host is answered as BETTER_AUTH_URL.
    baseURL: { allowedHosts: signInOriginsFor(env), fallback: env.BETTER_AUTH_URL },
    advanced: {
      ipAddress: { ipAddressHeaders: [CLIENT_ADDRESS] },
      ...(cookies === "secure"
        ? { defaultCookieAttributes: { sameSite: "none", secure: true, httpOnly: true } }
        : {
            // SameSite=None needs Secure; the web app on such an address is the server's own site.
            useSecureCookies: false,
            defaultCookieAttributes: { sameSite: "lax", secure: false, httpOnly: true },
          }),
    },
    plugins: [
      expo(),
      ...passkeys(database, admitted, env.HELPOVI_OWNER_CODE),
      passwordFallback(),
      signOutAssistants(database),
      ...authenticatorCodes(),
      ...desktopSignIn(env.CORS_ORIGIN),
      thisComputerSignIn(CLIENT_ADDRESS, computer),
      phonePairing(phoneAddressesFor(env), {
        caller: CLIENT_ADDRESS,
        reached: REACHED_ADDRESS,
      }),
      // A token must never cross a plain http address, so only the Secure sign-in grants one.
      ...(cookies === "secure" ? assistantAccess(env) : []),
    ],
  });
}

export type Auth = ReturnType<typeof createAuth>;
export type Session = Auth["$Infer"]["Session"];

/** Sign-in for every address the server answers at, each with the cookies its browsers keep. */
export interface SignIn {
  /**
   * Answers a request to `/api/auth/*` from `address`, which its sign-in limits count by. `reached`
   * is the `address:port` of this computer it came in at.
   */
  handler(request: Request, address: string, reached?: string): Promise<Response>;
  /** The session the request's cookies carry, or null. */
  getSession(headers: Headers): Promise<Session | null>;
  /** Whether a path outside `/api/auth` is one sign-in answers: an assistant's discovery documents. */
  answers(pathname: string): boolean;
  /**
   * The grant a request to the MCP endpoint carries (ADR-034), or the answer that refuses it. A
   * grant is read here and nowhere else: no other route takes an assistant's token for a sign-in.
   */
  assistant(request: Request): Promise<AssistantCall | Response>;
  /** Changes the account of the person a call acts for, from the caller's `address`. */
  changeAccount(
    call: AssistantCall,
    change: AccountChange,
    address: string,
  ): Promise<AccountAnswer>;
}

/**
 * One server answers at localhost, https addresses and plain http addresses on the local network.
 * A request naming one of the plain hosts signs in with plain cookies, every other one with Secure
 * cookies; both read the same accounts and sessions.
 */
export function createSignIn(env: AuthConfig, database: Database, computer?: ThisComputer): SignIn {
  const secure = createAuth(env, database, "secure", computer);
  const hosts = plainHostsFor(env);
  const plain = hosts.size > 0 ? createAuth(env, database, "plain", computer) : secure;
  const authFor = (headers: Headers) =>
    hosts.has(headers.get("host")?.toLowerCase() ?? "") ? plain : secure;
  const named = originNamedBy(env);
  // A proxy that ends TLS hands the request on as http. An assistant reads the server's own address
  // from its answers (the issuer, the token endpoint), so they name the scheme the address has.
  const atItsAddress = (request: Request) => {
    const origin = named(request.headers.get("host"));
    const url = new URL(request.url);
    return origin && url.origin !== origin
      ? new Request(new URL(url.pathname + url.search, origin), request)
      : request;
  };
  const handler: SignIn["handler"] = (request, address, reached = "") => {
    const asked = atItsAddress(request);
    asked.headers.set(CLIENT_ADDRESS, address);
    asked.headers.set(REACHED_ADDRESS, reached);
    return authFor(asked.headers).handler(asked);
  };
  return {
    handler,
    getSession: (headers) => authFor(headers).api.getSession({ headers }),
    answers: isAssistantDiscovery,
    assistant: assistantGate(env, database, async () => secure.api.getJwks()),
    changeAccount: (call, change, address) =>
      changeAccount(database, env.BETTER_AUTH_SECRET, call, change, (request) =>
        handler(request, address),
      ),
  };
}
