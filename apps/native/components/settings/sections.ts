import type { SettingsPlace } from "@helpovi/core";
import {
  Archive,
  Bell,
  Building2,
  Globe,
  History,
  Info,
  Lightbulb,
  ListChecks,
  type LucideIcon,
  Server,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserRound,
} from "lucide-react-native";

/** A section of Settings this app has; outside assistants are connected on the web. */
export type Section = Exclude<SettingsPlace["id"], "assistants">;

/** The pages of Settings the searches leave out here. */
export const LACKED_SECTIONS = ["section.assistants"] as const;

export const SECTION_ICONS: Record<Section, LucideIcon> = {
  setup: ListChecks,
  account: UserRound,
  notifications: Bell,
  security: ShieldCheck,
  company: Building2,
  models: Sparkles,
  memory: Lightbulb,
  changes: History,
  deleted: Trash2,
  server: Server,
  remoteAccess: Globe,
  backups: Archive,
  about: Info,
};
