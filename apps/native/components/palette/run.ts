import {
  type BotScreen,
  type PalettePage,
  type PaletteTarget,
  palettePlace,
  paletteSetting,
  parseLanguage,
  parseTheme,
  RAIL_PAGES,
  type Theme,
} from "@helpovi/core";
import { useStopBot } from "@helpovi/core/queries";
import { languages, useTranslation } from "@helpovi/i18n";
import {
  AlarmClock,
  AlarmClockPlus,
  ArrowLeftRight,
  BookMarked,
  Eye,
  FileCheck,
  HandHelping,
  HardDrive,
  House,
  KeyRound,
  Languages,
  LayoutGrid,
  ListFilter,
  LogOut,
  type LucideIcon,
  Mail,
  MessagesSquare,
  Moon,
  NotebookPen,
  Plus,
  ScrollText,
  Settings,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Square,
  Sun,
  UserRound,
  UserRoundPlus,
  Users,
  Video,
} from "lucide-react-native";
import { Uniwind, useUniwind } from "uniwind";

import { SECTION_ICONS } from "@/components/settings/sections";
import { PAGE_ICONS as MENU_ICONS } from "@/components/shell/page-icons";
import { useShell } from "@/components/shell/shell-context";
import { backTo, go, type Path } from "@/lib/go";
import { speak } from "@/lib/preferences";
import { useSession } from "@/lib/session";
import { settingPath } from "@/lib/setting-arrival";

type OtherPage = Exclude<PalettePage, `${"menu" | "section"}.${string}`>;

const OTHER_ICONS: Record<OtherPage, LucideIcon> = {
  home: House,
  settings: Settings,
  people: Users,
  handedOver: FileCheck,
  bringOver: MessagesSquare,
  colleagues: HandHelping,
  transfer: ArrowLeftRight,
  writing: NotebookPen,
  mailAddresses: Mail,
  localModels: HardDrive,
  logs: ScrollText,
};

const PAGE_ICONS = new Map<string, LucideIcon>([
  ...RAIL_PAGES.map(({ id }) => [`menu.${id}`, MENU_ICONS[id]] as const),
  ...Object.entries(SECTION_ICONS).map(([id, icon]) => [`section.${id}`, icon] as const),
  ...Object.entries(OTHER_ICONS),
]);

const SCREENS: Record<BotScreen, { to: string; icon: LucideIcon }> = {
  about: { to: "about", icon: UserRound },
  following: { to: "following", icon: Eye },
  routines: { to: "routines", icon: AlarmClock },
  newRoutine: { to: "routines?new=true", icon: AlarmClockPlus },
  memory: { to: "memory", icon: BookMarked },
  abilities: { to: "abilities", icon: Sparkles },
  connections: { to: "connections", icon: LayoutGrid },
  passwords: { to: "passwords", icon: KeyRound },
  mail: { to: "mail", icon: Mail },
  meetings: { to: "meetings", icon: Video },
  conversations: { to: "conversations", icon: MessagesSquare },
};

const THEMES: Record<Theme, LucideIcon> = { system: Smartphone, light: Sun, dark: Moon };

/** The icon of a row that draws no Bot's face. */
export function paletteIcon(target: PaletteTarget): LucideIcon {
  switch (target.kind) {
    case "page":
      return PAGE_ICONS.get(target.page) ?? Settings;
    case "setting":
      return SlidersHorizontal;
    case "botScreen":
      return SCREENS[target.screen].icon;
    case "theme":
      return THEMES[target.theme];
    case "stop":
      return Square;
    case "newBot":
      return UserRoundPlus;
    case "editMenu":
      return ListFilter;
    case "signOut":
      return LogOut;
    case "language":
      return Languages;
    default:
      return Plus;
  }
}

/** The page a row opens, or null for one that does something where the person is. */
export function paletteAddress(target: PaletteTarget): Path | null {
  switch (target.kind) {
    case "page":
      return palettePlace(target.page).to;
    case "setting": {
      const { to, marks } = paletteSetting(target.setting);
      return settingPath(to, marks[0]);
    }
    case "chat": {
      const search = new URLSearchParams();
      if (target.topic) search.set("topic", target.topic);
      if (target.seek) search.set("seek", target.seek);
      const query = search.toString();
      return `/bots/${target.botId}${query ? `?${query}` : ""}`;
    }
    case "botScreen":
      return `/bots/${target.botId}/${SCREENS[target.screen].to}`;
    case "routine":
      return `/bots/${target.botId}/routines/${encodeURIComponent(target.routineId)}`;
    case "newBot":
      return "/bots/new";
    default:
      return null;
  }
}

const TAB_PAGES: readonly Path[] = ["/", "/waiting", "/board", "/company"];

/** Opens a row's page; the tabs' own pages are gone back to rather than laid over the open one. */
export const openPalettePage = (to: Path) => (TAB_PAGES.includes(to) ? backTo(to) : go(to));

/** The theme and the language as the app shows them now. */
export function usePreferences(): { theme: Theme; language: string } {
  const { theme, hasAdaptiveThemes } = useUniwind();
  const { i18n } = useTranslation();
  return { theme: hasAdaptiveThemes ? "system" : parseTheme(theme), language: i18n.language };
}

/** Does what a row without a page says. */
export function useRunTarget() {
  const { roster, giveTask, editMenu } = useShell();
  const { signOut } = useSession();
  const stop = useStopBot(roster.rows);
  return (target: PaletteTarget): void => {
    switch (target.kind) {
      case "giveTask":
        return giveTask();
      case "editMenu":
        return editMenu();
      case "stop":
        return stop(target.botId);
      case "theme":
        return Uniwind.setTheme(target.theme);
      case "language": {
        const language = parseLanguage(target.language, languages);
        if (language) void speak(language);
        return;
      }
      case "signOut":
        return void signOut();
    }
  };
}
