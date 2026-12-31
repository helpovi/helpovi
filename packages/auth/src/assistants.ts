import { cimd } from "@better-auth/cimd";
import { fetchClientMetadataResource } from "@better-auth/cimd/node";
import { mcp } from "@better-auth/mcp";
import { createResourceServerChallenge, metadataResponse } from "@better-auth/oauth-provider";
import type { Database } from "@helpovi/db";
import { APIError } from "better-auth/api";
import {
  createInMemoryDpopReplayStore,
  DPOP_SIGNING_ALGORITHMS,
  enforceDpopBinding,
  isDpopBindingError,
  parseAccessTokenAuthorization,
  verifyJwsAccessToken,
} from "better-auth/oauth2";
import { jwt } from "better-auth/plugins";

import { standingGrant, type AssistantGrant } from "./assistant-grants";
import { assistantOriginsFor, originNamedBy, type AuthConfig } from "./origins";

// An outside assistant's way in (ADR-034). better-auth is the OAuth authorization server and
// Helpovi's MCP endpoint its one protected resource, at every address the server offers it on. A
// token is a grant of one person to one assistant and is read only at that endpoint.

/** The path of the MCP endpoint on each address that offers it. */
export const ASSISTANT_PATH = "/mcp";
/** The web page a person signs in and agrees on. */
export const ASSISTANT_PAGE = "/assistant";
/** The one scope a grant has: whatever the person who agreed may do. */
export const ASSISTANT_SCOPE = "helpovi";

const RESOURCE_METADATA = "/.well-known/oauth-protected-resource";

/**
 * What better-auth's OAuth packages serve and no assistant asks for. Each would be one more way to
 * a client or a grant: a client made here could skip the consent page, and a grant ends in
 * Settings, where its tokens end with it.
 */
export const UNUSED_ASSISTANT_PATHS = [
  "/token",
  "/oauth2/client/rotate-keys",
  "/oauth2/client/rotate-secret",
  "/oauth2/continue",
  "/oauth2/create-client",
  "/oauth2/delete-client",
  "/oauth2/delete-consent",
  "/oauth2/end-session",
  "/oauth2/end-session/confirm",
  "/oauth2/get-client",
  "/oauth2/get-clients",
  "/oauth2/get-consent",
  "/oauth2/get-consents",
  "/oauth2/introspect",
  "/oauth2/public-client-prelogin",
  "/oauth2/update-client",
  "/oauth2/update-consent",
  "/oauth2/userinfo",
];

/** The MCP address of a sign-in address. */
export const assistantAddress = (origin: string): string => origin + ASSISTANT_PATH;

/** Every MCP address this server offers, the first sign-in address leading. */
export const assistantAddressesFor = (env: AuthConfig): string[] =>
  assistantOriginsFor(env).map(assistantAddress);

/**
 * The page a person signs in and agrees on. The server serves the web app at every address of an
 * installation, so the page is at the address the assistant was given; development serves the app
 * from an address of its own.
 */
function pageFor(env: AuthConfig): string {
  const web = new URL(env.CORS_ORIGIN).origin;
  return web === new URL(env.BETTER_AUTH_URL).origin ? ASSISTANT_PAGE : web + ASSISTANT_PAGE;
}

/**
 * The authorization server for outside assistants: authorization code with PKCE and rotating
 * refresh tokens, for clients that name themselves by an address (CIMD) or register themselves.
 * Neither kind can skip the consent page. Empty when no address may offer it.
 */
export function assistantAccess(env: AuthConfig) {
  const [first, ...rest] = assistantAddressesFor(env);
  if (!first) return [];
  const named = originNamedBy(env);
  const offered = new Set(assistantOriginsFor(env));
  const page = pageFor(env);
  const provider = mcp({
    resource: first,
    resources: rest,
    // Every address is the same company, so a client is not tied to the one it registered at.
    enforcePerClientResources: false,
    loginPage: page,
    consentPage: page,
    scopes: [ASSISTANT_SCOPE, "offline_access"],
    grantTypes: ["authorization_code", "refresh_token"],
    allowDynamicClientRegistration: true,
    allowUnauthenticatedClientRegistration: true,
    clientRegistrationDefaultScopes: [ASSISTANT_SCOPE, "offline_access"],
    clientRegistrationDefaultApplicationType: "infer",
  });
  const serve = provider.onRequest;
  return [
    jwt({ disableSettingJwtHeader: true }),
    {
      ...provider,
      // The package describes one fixed resource; each address describes its own here, so an
      // assistant that was given the tunnel's address never learns the server's local one.
      onRequest: async (request, ctx) => {
        const { pathname } = new URL(request.url);
        if (pathname !== RESOURCE_METADATA && pathname !== RESOURCE_METADATA + ASSISTANT_PATH)
          return serve?.(request, ctx);
        const origin = named(request.headers.get("host"));
        if (!origin || !offered.has(origin))
          return { response: new Response("Not Found", { status: 404 }) };
        if (request.method !== "GET" && request.method !== "HEAD")
          return { response: new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } }) };
        const described = metadataResponse({
          resource: assistantAddress(origin),
          authorization_servers: [ctx.baseURL],
          bearer_methods_supported: ["header"],
          dpop_signing_alg_values_supported: [...DPOP_SIGNING_ALGORITHMS],
          scopes_supported: [ASSISTANT_SCOPE],
        });
        return {
          response:
            request.method === "HEAD"
              ? new Response(null, { status: described.status, headers: described.headers })
              : described,
        };
      },
    } satisfies typeof provider,
    cimd({
      // Resolves the name once, refuses an address that is not public and never follows a redirect.
      fetchClientMetadataResource,
      metadataProfile: "mcp-2026-07-28",
    }),
  ];
}

/** Whether a path outside `/api/auth` is one the authorization server answers itself. */
export const isAssistantDiscovery = (pathname: string): boolean =>
  pathname === RESOURCE_METADATA ||
  pathname.startsWith(`${RESOURCE_METADATA}/`) ||
  pathname === "/.well-known/oauth-authorization-server" ||
  pathname.startsWith("/.well-known/oauth-authorization-server/");

const invalidToken = (message: string) =>
  new APIError("UNAUTHORIZED", { message, error: "invalid_token", error_description: message });

/** The refusal an MCP client reads, with where it finds out how to ask for a token. */
function challenge(error: unknown, resource: string, request: Request): Response {
  const refused = createResourceServerChallenge(error, resource, {
    challengeScopes: [ASSISTANT_SCOPE],
    request,
  });
  if (!refused) throw error;
  const headers = new Headers(refused.headers);
  headers.set("Content-Type", "application/json");
  return new Response(
    JSON.stringify({ jsonrpc: "2.0", error: { code: -32000, message: refused.message }, id: null }),
    { status: refused.statusCode, headers },
  );
}

/** What the gate read of a call: the grant and the address of this server it came to. */
export interface AssistantCall {
  grant: AssistantGrant;
  origin: string;
}

/** Reads the keys access tokens are signed with, as the authorization server publishes them. */
type SigningKeys = Exclude<Parameters<typeof verifyJwsAccessToken>[1]["jwksFetch"], string>;

/** The keys could not be read, which is the server's failure and no fault of the token. */
class KeysUnread extends Error {}

/**
 * Reads the grant a request to the MCP endpoint carries: a token this server signed for the
 * address the request names, of a person who still stands behind the assistant. Anything else is
 * the answer to send back, which tells an MCP client where to ask for a token.
 */
export function assistantGate(
  env: AuthConfig,
  database: Database,
  keys: SigningKeys,
): (request: Request) => Promise<AssistantCall | Response> {
  const named = originNamedBy(env);
  const offered = new Set(assistantOriginsFor(env));
  const replays = createInMemoryDpopReplayStore();
  // The verifier keeps the keys it read under this object for a while.
  const kept = {};
  const read: SigningKeys = () =>
    keys().catch((cause: unknown) => {
      throw new KeysUnread("The signing keys could not be read.", { cause });
    });
  return async (request) => {
    const origin = named(request.headers.get("host"));
    if (!origin || !offered.has(origin)) return new Response("Not Found", { status: 404 });
    const resource = assistantAddress(origin);
    try {
      const authorization = parseAccessTokenAuthorization(request.headers.get("authorization"));
      if (!authorization?.token)
        throw new APIError("UNAUTHORIZED", { message: "missing authorization header" });
      if (authorization.scheme === "Unknown")
        throw invalidToken("authorization scheme must be Bearer or DPoP");
      const payload = await verifyJwsAccessToken(authorization.token, {
        jwksFetch: read,
        jwksCacheKey: kept,
        verifyOptions: { issuer: `${origin}/api/auth`, audience: resource },
      }).catch((error: unknown) => {
        if (error instanceof KeysUnread) throw error;
        throw invalidToken("invalid access token");
      });
      await enforceDpopBinding({
        payload,
        authorization,
        proofJwt: request.headers.get("dpop"),
        method: request.method,
        url: resource,
        replayStore: replays,
      }).catch((error: unknown) => {
        if (isDpopBindingError(error))
          throw new APIError("UNAUTHORIZED", {
            message: error.message,
            error: error.code,
            error_description: error.message,
          });
        throw error;
      });
      const { sub, azp } = payload;
      const grant =
        typeof sub === "string" && typeof azp === "string"
          ? await standingGrant(database, sub, azp)
          : null;
      // A grant that ended in Settings, or a closed account, ends here before its token expires.
      if (!grant) throw invalidToken("this assistant is no longer connected");
      return { grant, origin };
    } catch (error) {
      return challenge(error, resource, request);
    }
  };
}
