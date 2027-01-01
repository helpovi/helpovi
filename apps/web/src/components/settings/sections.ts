import { settingsPlaceAt, type SettingsPlace } from "@helpovi/core";
import {
  Archive,
  Bell,
  Building2,
  Cable,
  Globe,
  History,
  Info,
  Lightbulb,
  ListChecks,
  Server,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserRound,
  type LucideIcon,
} from "lucide-react";

export const SECTION_ICONS: Record<SettingsPlace["id"], LucideIcon> = {
  setup: ListChecks,
  account: UserRound,
  company: Building2,
  models: Sparkles,
  notifications: Bell,
  security: ShieldCheck,
  assistants: Cable,
  remoteAccess: Globe,
  backups: Archive,
  memory: Lightbulb,
  changes: History,
  server: Server,
  deleted: Trash2,
  about: Info,
};

export { settingsPlaceAt as settingsSectionAt };
