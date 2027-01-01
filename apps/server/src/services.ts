import { CompanyHermes } from "@helpovi/api/company/installations";
import { HELPOVI_VERSION } from "@helpovi/api/version";
import { ownComputer } from "@helpovi/api/remote-access/this-computer";
import { createSignIn } from "@helpovi/auth";
import { createDb } from "@helpovi/db";
import { HermesHub } from "@helpovi/hermes";

import type { CoercedEnvSchema } from "./env";

export function createServices(
  env: CoercedEnvSchema,
  write: (line: string) => void,
  shared: () => boolean,
) {
  const lines: string[] = [];
  const recentLog = () => (shared() ? lines.slice() : undefined);
  const log = (line: string) => {
    lines.push(line.slice(0, 4096));
    if (lines.length > 200) lines.shift();
    write(line);
  };
  const db = createDb(env);
  const computer = ownComputer(env.HELPOVI_HOME);
  const signIn = createSignIn(env, db, computer);

  const installations = new CompanyHermes(db, () =>
    HermesHub.fromEnv(env, {
      client: { name: "helpovi", version: HELPOVI_VERSION },
      cwd: env.HELPOVI_WORKSPACE || undefined,
      log,
    }),
  );

  return {
    env,
    db,
    computer,
    signIn,
    installations,
    hermes: installations.resolve,
    log,
    recentLog,
  };
}

export type Services = ReturnType<typeof createServices>;
