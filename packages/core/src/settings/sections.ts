/**
 * The groups the sections stand in: the steps still to do, what is the person's own, what everyone
 * in the workspace shares, and the installation they run on.
 */
export const SETTINGS_GROUPS = ["start", "you", "workspace", "server"] as const;
export type SettingsGroup = (typeof SETTINGS_GROUPS)[number];

/** A section of Settings: a row of its list and the page it opens. */
export interface SettingsPlace {
  id:
    | "setup"
    | "account"
    | "company"
    | "models"
    | "notifications"
    | "security"
    | "assistants"
    | "remoteAccess"
    | "backups"
    | "memory"
    | "changes"
    | "server"
    | "deleted"
    | "about";
  to:
    | "/settings/setup"
    | "/settings/profile"
    | "/settings/company"
    | "/settings/models"
    | "/settings/notifications"
    | "/settings/security"
    | "/settings/assistants"
    | "/settings/remote-access"
    | "/settings/backups"
    | "/settings/memory"
    | "/settings/changes"
    | "/settings/server"
    | "/settings/deleted"
    | "/settings/about";
  group: SettingsGroup;
  /** Other pages that sit under the section: they light its row, and their Back goes to it. */
  under?: readonly string[];
  /** Only an owner of the installation has the section. */
  owner?: boolean;
}

/** In the order the sections are listed; a page under none of them is Settings itself. */
export const SETTINGS_PLACES: readonly SettingsPlace[] = [
  { id: "setup", group: "start", to: "/settings/setup" },
  {
    id: "account",
    group: "you",
    to: "/settings/profile",
    under: ["/settings/writing", "/settings/mail"],
  },
  { id: "notifications", group: "you", to: "/settings/notifications" },
  { id: "security", group: "you", to: "/settings/security" },
  { id: "assistants", group: "you", to: "/settings/assistants" },
  { id: "company", group: "workspace", to: "/settings/company", under: ["/settings/transfer"] },
  { id: "models", group: "workspace", to: "/settings/models", under: ["/settings/local-models"] },
  { id: "memory", group: "workspace", to: "/settings/memory" },
  { id: "changes", group: "workspace", to: "/settings/changes", owner: true },
  { id: "deleted", group: "workspace", to: "/settings/deleted" },
  { id: "server", group: "server", to: "/settings/server", under: ["/settings/logs"] },
  { id: "remoteAccess", group: "server", to: "/settings/remote-access", owner: true },
  { id: "backups", group: "server", to: "/settings/backups", owner: true },
  { id: "about", group: "server", to: "/settings/about" },
];

/** The groups with the sections this person has, in the order they are listed. */
export const settingsGroups = (
  owner: boolean,
): { group: SettingsGroup; places: readonly SettingsPlace[] }[] =>
  SETTINGS_GROUPS.map((group) => ({
    group,
    places: SETTINGS_PLACES.filter((place) => place.group === group && (owner || !place.owner)),
  }));

const within = (path: string, page: string) => path === page || path.startsWith(`${page}/`);

/** The section a Settings path belongs to, its own page or one under it; null for Settings itself. */
export function settingsPlaceAt(path: string): SettingsPlace | null {
  return (
    SETTINGS_PLACES.find(
      (place) => within(path, place.to) || (place.under ?? []).some((page) => within(path, page)),
    ) ?? null
  );
}

/** Where Back goes from a Settings page: to its section from a page under one, else to Settings. */
export function settingsBack(path: string): SettingsPlace["to"] | "/settings" {
  const place = settingsPlaceAt(path);
  return place && path !== place.to ? place.to : "/settings";
}
