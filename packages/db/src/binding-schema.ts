import { randomBytes } from "node:crypto";

export const newBotId = () => `b~${randomBytes(16).toString("hex")}`;

/** The `memory_receipt` of a company whose memories Honcho still names by Hermes profile. */
export const MEMORY_NAMES = "memory-names";

/** Where the company's records name a Bot, with the rows that do where not every row does. */
const BOT_REFERENCES: readonly (readonly [table: string, column: string, where?: string])[] = [
  ["org_member", "id", "id GLOB 'bot:*'"],
  ["org_member", "reports_to", "reports_to GLOB 'bot:*'"],
  ["budget_rule", "team", "team GLOB 'bot:*'"],
  ["budget_rule", "bot_id"],
  ["budget_reading", "bot_id"],
  ["budget_event", "bot_id"],
  ["backup_reply", "bot_id"],
  ["bot_action", "bot_id"],
  ["bot_card", "bot_id"],
  ["carry_on", "bot_id"],
  ["chat_learned", "bot_id"],
  ["chat_pin", "bot_id"],
  ["decision", "bot_id"],
  ["file_restore", "bot_id"],
  ["goal_drive", "look_bot_id"],
  ["lookout_note", "bot_id"],
  ["notification_bot", "bot_id"],
  ["notification_device_bot", "bot_id"],
  ["notification_routine", "bot_id"],
  ["report", "bot_id"],
  ["routine_setting", "bot_id"],
  ["saved_message", "bot_id"],
  ["template_share", "bot_id"],
  ["app_version", "bot"],
  ["work_link", "assignee"],
  ["work_link", "assigned_by"],
  ["operating_policy", "review_bot"],
  ["memory_service", "memory_bot"],
  ["template_install", "subject", "kind = 'role'"],
  ["app_record", "actor_id", "actor_kind = 'bot'"],
  ["app_version", "actor_id", "actor_kind = 'bot'"],
  ["audit_entry", "actor_id", "actor_kind = 'bot'"],
  ["budget_event", "actor_id", "actor_kind = 'bot'"],
  ["chat_view", "actor_id", "actor_kind = 'bot'"],
  ["decision", "actor_id", "actor_kind = 'bot'"],
  ["goal_measurement", "actor_id", "actor_kind = 'bot'"],
  ["template_install", "actor_id", "actor_kind = 'bot'"],
];

/** Every column of a database as `table.column`, in the column `name`, for `unboundBot`. */
export const STORE_COLUMNS = `
  SELECT m.name || '.' || c.name AS name
  FROM sqlite_schema AS m JOIN pragma_table_info(m.name) AS c WHERE m.type = 'table'
`;

/**
 * Finds a row when a record names a Bot no installation ever had. `columns` is what the database
 * has (`STORE_COLUMNS`): one an earlier version wrote, opened for its update, lacks the
 * tables that came later. Without it the database has the current schema.
 */
export function unboundBot(columns?: ReadonlySet<string>): string {
  const used = BOT_REFERENCES.filter(
    ([table, column]) => columns?.has(`${table}.${column}`) ?? true,
  )
    .map(([table, column, where]) => {
      const id = where?.includes("GLOB") ? `substr(${column}, 5)` : column;
      return `SELECT ${id} AS id FROM ${table}${where ? ` WHERE ${where}` : ""}`;
    })
    .join("\n    UNION ALL ");
  // SQLite resolves every named column even when the registry is empty. Retired bindings
  // still own their old records, including after another Bot takes the same profile name.
  return `
  WITH history AS (
    SELECT h.id AS home_id, h.identity, h.is_primary, h.enrolled_at, h.revoked_at,
           b.id, b.bot_id, b.installation_id, b.profile, b.proof, b.is_main, b.bound_at, b.retired_at
    FROM hermes_installation AS h JOIN bot_binding AS b ON h.id = b.installation_id
  ), used(id) AS (
    ${used}
  )
  SELECT 1 FROM used WHERE id IS NOT NULL AND NOT EXISTS (
    SELECT 1 FROM history WHERE history.bot_id = used.id
  ) LIMIT 1
`;
}
