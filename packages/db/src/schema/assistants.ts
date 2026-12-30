import { integer, primaryKey, sqliteTable, text } from "drizzle-orm/sqlite-core";

import { user } from "./auth";

/**
 * When an outside assistant last acted for a person (ADR-034), which Settings shows beside it.
 * `clientId` is the assistant's OAuth client, whose grant better-auth keeps (`oauth_consent`); the
 * row goes when the person disconnects the assistant.
 */
export const assistantUse = sqliteTable(
  "assistant_use",
  {
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    clientId: text("client_id").notNull(),
    usedAt: integer("used_at", { mode: "timestamp_ms" }).notNull(),
  },
  (table) => [primaryKey({ columns: [table.userId, table.clientId] })],
);
