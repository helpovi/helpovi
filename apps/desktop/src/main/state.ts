import type { Rectangle } from "electron";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { dirname } from "node:path";

import {
  desktopCompanySchema,
  desktopSettingsSchema,
  type DesktopSettings as Settings,
  type WindowBounds,
} from "@helpovi/core/kept-forms";

type Fields = Record<string, unknown>;
const isFields = (value: unknown): value is Fields =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const defined = (fields: Fields): Fields =>
  Object.fromEntries(Object.entries(fields).filter(([, value]) => value !== undefined));
/** The fields of `raw` that `read` lacks: refused, or from another version. */
const unread = (raw: Fields, read: Fields): Fields =>
  Object.fromEntries(Object.entries(raw).filter(([name]) => read[name] === undefined));

/**
 * What the file holds that this version cannot read. Another version reads it, one before or after
 * this, so it is written back as it is.
 */
interface Unread {
  fields: Fields;
  /** By the company's id. */
  ofCompany: Map<string, Fields>;
  companies: unknown[];
}
const NOTHING_UNREAD: Unread = { fields: {}, ofCompany: new Map(), companies: [] };

function unreadOf(raw: Fields, read: Settings): Unread {
  const entries: unknown[] = Array.isArray(raw.companies) ? raw.companies : [];
  const ofCompany = new Map<string, Fields>();
  const companies: unknown[] = [];
  for (const entry of entries) {
    const company = desktopCompanySchema.safeParse(entry);
    if (!company.success || !isFields(entry)) companies.push(entry);
    else if (!ofCompany.has(company.data.id))
      ofCompany.set(company.data.id, unread(entry, company.data));
  }
  return { fields: unread(raw, read), ofCompany, companies };
}

export interface SettingsStore {
  read(): Settings;
  update(patch: Partial<Settings>): Settings;
}

/**
 * Reads the file once and writes it whole on each change, through a temporary file so a crash
 * mid-write never leaves half a file. A field this version cannot read stays in the file. A file
 * that does not parse starts the shell afresh and is kept beside the new one.
 */
export function settingsStore(file: string, warn: (message: string) => void): SettingsStore {
  let current: Settings | null = null;
  let other = NOTHING_UNREAD;
  const read = (): Settings => {
    if (current) return current;
    current = desktopSettingsSchema.parse({});
    if (!existsSync(file)) return current;
    try {
      const raw: unknown = JSON.parse(readFileSync(file, "utf8"));
      if (!isFields(raw)) throw new Error("not an object");
      current = desktopSettingsSchema.parse(raw);
      other = unreadOf(raw, current);
      const names = [
        ...Object.keys(other.fields),
        ...[...other.ofCompany.values()].flatMap((fields) => Object.keys(fields)),
        ...(other.companies.length > 0 ? ["companies"] : []),
      ];
      if (names.length > 0)
        warn(`Helpovi keeps what it cannot read in ${file}: ${[...new Set(names)].join(", ")}`);
    } catch (error) {
      warn(`Helpovi could not read ${file}: ${error instanceof Error ? error.message : error}`);
      try {
        copyFileSync(file, `${file}.unreadable`);
      } catch {
        // A file nobody may read cannot be copied either; the next write replaces it.
      }
    }
    return current;
  };
  return {
    read,
    update(patch) {
      const next = desktopSettingsSchema.parse({ ...read(), ...patch });
      current = next;
      // What was set or cleared here is no longer the other version's.
      const fields = Object.fromEntries(
        Object.entries(other.fields).filter(([name]) => !(name in patch)),
      );
      other = { ...other, fields };
      const companies = [
        ...next.companies.map((company) => ({
          ...other.ofCompany.get(company.id),
          ...defined(company),
        })),
        ...other.companies,
      ];
      try {
        mkdirSync(dirname(file), { recursive: true });
        const temporary = `${file}.tmp`;
        writeFileSync(
          temporary,
          `${JSON.stringify({ ...fields, ...defined(next), companies }, null, 2)}\n`,
        );
        renameSync(temporary, file);
      } catch (error) {
        warn(`Helpovi could not save ${file}: ${error instanceof Error ? error.message : error}`);
      }
      return next;
    },
  };
}

/** How far a window opened from another sits down and right of it. */
const BESIDE_STEP = 32;

/**
 * The place of a window opened from the window at `bounds`: one step down and right of it, as a
 * new window opens, and narrower or shorter where that step would run off `area`, so it never
 * covers the other exactly, even when that one fills the screen.
 */
export function besideBounds(
  bounds: WindowBounds,
  area: { x: number; y: number; width: number; height: number },
  least: { width: number; height: number },
): WindowBounds {
  const x = bounds.x + BESIDE_STEP;
  const y = bounds.y + BESIDE_STEP;
  return {
    x,
    y,
    width: Math.max(Math.min(bounds.width, area.x + area.width - x), least.width),
    height: Math.max(Math.min(bounds.height, area.y + area.height - y), least.height),
    maximized: false,
  };
}

/** Saved bounds, if at least a corner of them is still on a screen (one may be unplugged). */
export function onScreen(
  bounds: WindowBounds,
  areas: readonly { x: number; y: number; width: number; height: number }[],
): boolean {
  return areas.some((area) => {
    const width =
      Math.min(area.x + area.width, bounds.x + bounds.width) - Math.max(area.x, bounds.x);
    const height =
      Math.min(area.y + area.height, bounds.y + bounds.height) - Math.max(area.y, bounds.y);
    return width >= 120 && height >= 80;
  });
}

export const PANEL_WIDTH = 340;
/** Between the menu bar and its panel, and between the panel and the screen's edges. */
const PANEL_GAP = 6;

/** Where the menu bar's panel stands: centred under the icon, inside its screen, no higher than fits. */
export function panelBounds(icon: Rectangle, height: number, area: Rectangle): Rectangle {
  const y = Math.max(icon.y + icon.height, area.y) + PANEL_GAP;
  const x = Math.round(icon.x + icon.width / 2 - PANEL_WIDTH / 2);
  return {
    x: Math.max(area.x + PANEL_GAP, Math.min(x, area.x + area.width - PANEL_WIDTH - PANEL_GAP)),
    y,
    width: PANEL_WIDTH,
    height: Math.min(height, area.y + area.height - y - PANEL_GAP),
  };
}
