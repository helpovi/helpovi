import { createAuth } from "@helpovi/auth";

import { ENV } from "./env.server";
import { createDb } from "@helpovi/db";

/** The better-auth instance `pnpm auth:generate` reads the account tables from; the server runs `signIn`. */
export const auth = createAuth(ENV, createDb(ENV));
