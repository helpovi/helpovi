import { languages } from "@helpovi/i18n";
import { z } from "zod";

import { isAllowedOrigin } from "./server-address.ts";

// What the phone app keeps in its secure store and the desktop app in its settings file. They are
// here, apart from the modules that use them, because `pnpm forms:check` compares them with the last
// release's, and nothing outside an app may import from it.

export const phonePersonSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  /** Their picture, a data address the size of a mark. */
  image: z.string().nullish(),
});
export type PhonePerson = z.infer<typeof phonePersonSchema>;

const phoneWorkspaceSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+$/),
  /** The address in use. */
  origin: z.string().refine(isAllowedOrigin),
  /** Every address it answers at, as its pairing code told; `origin` among them. */
  addresses: z.array(z.string().refine(isAllowedOrigin)).min(1),
  /** The sign-in's id, by which its server proves a home address; none until it was read once. */
  session: z.string().optional(),
  /** The key by which its server proves that this sign-in is over. */
  end: z.string().optional(),
  /** Who signed in last, to open the app before the server answers. */
  person: phonePersonSchema.optional(),
});
export type PhoneWorkspace = z.infer<typeof phoneWorkspaceSchema>;

export const phoneWorkspacesSchema = z.object({
  open: z.string().nullable(),
  all: z.array(phoneWorkspaceSchema),
});
export type PhoneWorkspaces = z.infer<typeof phoneWorkspacesSchema>;

export const phonePushSchema = z.object({
  /** Undefined until the person chose. */
  choice: z.enum(["on", "off"]).optional(),
  /** The id the workspace's server gave this phone; an iPhone has none while only the open app writes its notes. */
  device: z.string().optional(),
});
export type PhonePush = z.infer<typeof phonePushSchema>;

const boundsSchema = z.object({
  x: z.number().int(),
  y: z.number().int(),
  width: z.number().int().min(200).max(20_000),
  height: z.number().int().min(200).max(20_000),
  maximized: z.boolean(),
});
export type WindowBounds = z.infer<typeof boundsSchema>;

/** A company's id names its session partition, so each company's sign-in and storage stay apart. */
const companyIdSchema = z.uuid();

/**
 * What following a company without its page needs: when the person last read each Bot Chat on this
 * device, by Bot id, and the language of the company's page.
 */
const followSchema = z.object({
  seen: z.record(z.string().max(200), z.number()),
  language: z.enum(languages).optional().catch(undefined),
});
export type DesktopFollow = z.infer<typeof followSchema>;

/** What a company's page may record with once the person allows it. */
export const CAPTURES = ["microphone", "camera"] as const;
export type Capture = (typeof CAPTURES)[number];

/**
 * One company's Helpovi in the app: its address, where its window was, and whether it is the
 * Helpovi installed on this computer, whose address follows the installation (`followLocal`).
 */
export const desktopCompanySchema = z.object({
  id: companyIdSchema,
  server: z.string().refine(isAllowedOrigin),
  window: boundsSchema.optional().catch(undefined),
  local: z.literal(true).optional().catch(undefined),
  /** Absent until its page first reports it, so the page loads at start as it did before. */
  follow: followSchema.optional().catch(undefined),
  /** The capture devices the person allowed this address; a refusal is never kept. */
  capture: z.array(z.enum(CAPTURES)).optional().catch(undefined),
});
export type DesktopCompany = z.infer<typeof desktopCompanySchema>;

/** A company that no longer reads is dropped alone; an id or an address counts once. */
const companiesSchema = z
  .array(z.unknown())
  .catch([])
  .transform((entries) => {
    const kept: DesktopCompany[] = [];
    for (const entry of entries) {
      const company = desktopCompanySchema.safeParse(entry);
      if (!company.success) continue;
      const { id, server } = company.data;
      if (kept.some((other) => other.id === id || other.server === server)) continue;
      kept.push(company.data);
    }
    return kept;
  });

/**
 * What the shell keeps between launches, in `desktop.json` in the app's data folder: every
 * company's Helpovi the person added, the one last in front, and that company's language for the
 * menus at the next start, whether the app restarts into an update that this computer's Helpovi
 * still has to follow or that began with no window in sight, and when the app locks. No message
 * content is stored. A field that no longer reads is dropped alone.
 */
export const desktopSettingsSchema = z.object({
  companies: companiesSchema,
  front: companyIdSchema.optional().catch(undefined),
  language: z.enum(languages).optional().catch(undefined),
  updateLocal: z.literal(true).optional().catch(undefined),
  /** The app restarted by itself while no window was in sight, so it opens none. */
  startHidden: z.literal(true).optional().catch(undefined),
  /** In minutes, as `LOCK_AFTER` offers them; absent while the app does not lock. */
  lockAfter: z.literal([0, 5, 15, 60]).optional().catch(undefined),
  /** A Mac asked for the screen once, after the app said what for. */
  screenAsked: z.literal(true).optional().catch(undefined),
});
export type DesktopSettings = z.infer<typeof desktopSettingsSchema>;
