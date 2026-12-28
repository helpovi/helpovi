import type { AppRouterClient } from "@helpovi/api/routers/index";
import { accessStatusSchema } from "@helpovi/api/schemas/access";
import { HELPOVI_VERSION } from "@helpovi/api/version";
import { type AppFit, appFit } from "@helpovi/core/app-fit";
import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import { fetch as expoFetch } from "expo/fetch";

import { withForm } from "@/lib/answer-file";
import { followCode, type Way } from "@/lib/updates";

const PROBE_TIMEOUT_MS = 8_000;

export type Found =
  | { ok: true; origin: string }
  | { ok: false; problem: "unreachable" | "notHelpovi" };

type Answer = Awaited<ReturnType<typeof expoFetch>>;

/**
 * Sends calls to the server at `origin`, which may first have to be found; `onAnswer` hears every
 * answer, whatever it says.
 */
export function requestLink(
  origin: string | (() => Promise<string>),
  options: { headers?: () => Record<string, string>; onAnswer?: (answer: Answer) => void } = {},
) {
  return new RPCLink({
    url: async () => `${typeof origin === "string" ? origin : await origin()}/rpc`,
    async fetch(request, init) {
      const headers = new Headers(request.headers);
      for (const [name, value] of Object.entries(options.headers?.() ?? {}))
        headers.set(name, value);
      const response = await expoFetch(request.url, {
        ...init,
        body: await request.blob(),
        headers,
        method: request.method,
        signal: request.signal,
        credentials: "omit",
      });
      options.onAnswer?.(response);
      return withForm(response);
    },
  });
}

/** What every Helpovi has told a stranger since its first release, the versions apart. */
const helpoviSchema = accessStatusSchema.partial({ version: true, oldestApp: true });

/** Asks for the one thing every Helpovi tells a stranger. */
async function ask(origin: string) {
  let answered = false;
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), PROBE_TIMEOUT_MS);
  try {
    const client: AppRouterClient = createORPCClient(
      requestLink(origin, { onAnswer: () => (answered = true) }),
    );
    const told = helpoviSchema.safeParse(
      await client.access.status(undefined, { signal: abort.signal }),
    );
    return { answered, status: told.success ? told.data : null };
  } catch {
    return { answered, status: null };
  } finally {
    clearTimeout(timer);
  }
}

/** Takes the first candidate where Helpovi answers, of whatever version. */
export async function findServer(candidates: readonly string[]): Promise<Found> {
  let answered = false;
  for (const origin of candidates) {
    const told = await ask(origin);
    if (told.status) return { ok: true, origin };
    answered ||= told.answered;
  }
  return { ok: false, problem: answered ? "notHelpovi" : "unreachable" };
}

export interface Read {
  fit: AppFit | "unreachable";
  /** How an app that is too old gets newer code. */
  way: Way;
}

/** Whether this app and the server at `origin` can work together; asked before anything else. */
export async function readFit(origin: string): Promise<Read> {
  const { status } = await ask(origin);
  if (!status) return { fit: "unreachable", way: "install" };
  const fit = appFit(HELPOVI_VERSION, status);
  return { fit, way: await followCode(origin, status, fit) };
}
