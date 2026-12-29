import { z } from "zod";

import { autonomySchema } from "./autonomy.ts";
import { botIdSchema } from "./bots.ts";
import { autonomyLevelSchema, decisionAmountSchema } from "./company.ts";

/** One thing an owner or a manager allowed a Bot from now on. */
export const standingPermissionSchema = z.object({
  /** The decision that gave it, which `takeBack` or `company.reverse` ends. */
  id: z.string(),
  covers: z.string(),
  /** The owner's actions it runs itself. */
  actions: z.array(z.string()),
  /** The ways it sends in without a draft. */
  sends: z.array(z.string()),
  each: decisionAmountSchema.nullable(),
  /** When it ends, in epoch ms; null when it holds until it is taken back. */
  until: z.number().nullable(),
});
export type StandingPermission = z.infer<typeof standingPermissionSchema>;

export const botPermissionsSchema = autonomySchema.extend({
  botId: botIdSchema,
  name: z.string(),
  main: z.boolean(),
  standing: z.array(standingPermissionSchema),
});
export type BotPermissions = z.infer<typeof botPermissionsSchema>;

export const setBotPermissionsInputSchema = z
  .object({
    bots: z
      .array(botIdSchema)
      .min(1)
      .max(200)
      .nullable()
      .describe(
        "The Bots to change, or null for every Bot of the company. A level set for all holds for Bots made later too.",
      ),
    level: autonomyLevelSchema
      .nullable()
      .optional()
      .describe(
        "How far they decide alone; null lets them go by what stands above them. Set for all, it replaces the level of every team and Bot.",
      ),
    allow: z
      .object({
        covers: z
          .string()
          .trim()
          .min(10)
          .max(300)
          .describe("What is allowed, in one sentence with its limits, in the owner's language."),
        actions: z
          .array(z.string().max(100))
          .max(20)
          .default([])
          .describe("The owner's actions it takes, by their names from find_helpovi_action."),
        each: decisionAmountSchema
          .optional()
          .describe("The most one decision may spend. Left out, it covers no spending."),
        days: z.number().int().min(1).max(365).default(365),
      })
      .optional()
      .describe("Something they may do or decide themselves from now on."),
    why: z
      .string()
      .trim()
      .min(10)
      .max(300)
      .optional()
      .describe(
        "What you change and for which work, in one sentence in the owners' language. Needed when no owner's own message asks for it; the owners read it.",
      ),
    takeBack: z
      .array(z.string().min(1).max(64))
      .max(100)
      .optional()
      .describe("Ids of permissions in `standing` to end."),
  })
  .refine(({ level, allow, takeBack }) => level !== undefined || allow || takeBack?.length, {
    message: "Name a level, something to allow or something to take back.",
  });
