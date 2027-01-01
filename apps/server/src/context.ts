import { frameKeyOf } from "@helpovi/api/apps/frame";
import type { Context as ApiContext, ServerContext, WorkspaceManager } from "@helpovi/api/context";
import { trustedOriginsFor } from "@helpovi/auth";
import { assistantAddressesFor } from "@helpovi/auth/assistants";
import type { Context as HonoContext } from "hono";

import { firstCompanyData } from "@helpovi/installer/company-data";
import type { Services } from "./services";

export function workspaceContext({
  env: ENV,
  db,
  hermes,
  installations,
  signIn,
  recentLog,
}: Services) {
  // Web origins only: the app schemes (helpovi://, exp://) never host a sign-in return page.
  const webOrigins = trustedOriginsFor(ENV).filter((origin) => /^https?:\/\//.test(origin));

  const dataFolder = ENV.HELPOVI_HOME ? firstCompanyData(ENV.HELPOVI_HOME) : null;

  /** What every procedure gets besides its caller: a person's request and a Bot's call alike. */
  const serverContext: ServerContext = {
    db,
    recentLog,
    hermes,
    installations,
    assistantAddresses: assistantAddressesFor(ENV),
    trustedOrigins: webOrigins,
    ownerCodeRequired: Boolean(ENV.HELPOVI_OWNER_CODE),
    hookPort: ENV.HELPOVI_HOOK_PORT,
    serverPort: ENV.PORT,
    ...(ENV.HELPOVI_HOME ? { installation: ENV.HELPOVI_HOME } : {}),
    ...(dataFolder ? { dataFolder } : {}),
    ...(ENV.HELPOVI_TEMPLATES_DIR ? { templatesDir: ENV.HELPOVI_TEMPLATES_DIR } : {}),
    ...(ENV.HELPOVI_PLUGIN_DIR ? { pluginDir: ENV.HELPOVI_PLUGIN_DIR } : {}),
    frameKey: frameKeyOf(ENV.BETTER_AUTH_SECRET),
  };

  async function createContext(
    context: HonoContext,
    atServer: boolean,
    manager?: WorkspaceManager,
  ): Promise<ApiContext> {
    const session = await signIn.getSession(context.req.raw.headers);
    return { ...serverContext, session, atServer, workspaces: atServer ? manager : undefined };
  }
  return { serverContext, createContext };
}
