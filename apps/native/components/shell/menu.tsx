import {
  knownMenu,
  MORE_TITLES,
  moreSections,
  railAppAt,
  railAppPage,
  type RailEntry,
  railLayout,
  railPageAt,
  useLostConnection,
} from "@helpovi/core";
import { useHeadcount, useRailMenu } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Icon } from "@helpovi/ui-native/components/icon";
import { Pressable } from "@helpovi/ui-native/components/pressable";
import { Text } from "@helpovi/ui-native/components/text";
import { useQuery } from "@tanstack/react-query";
import { useGlobalSearchParams, usePathname } from "expo-router";
import {
  ChevronDown,
  ChevronsUpDown,
  ChevronUp,
  CirclePause,
  CloudOff,
  Ellipsis,
  ListTree,
  type LucideIcon,
  MessagesSquare,
  PanelTop,
  Search,
  Settings,
} from "lucide-react-native";
import { type ReactNode, useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppIcon } from "@/components/app-icon";
import { useForYou } from "@/components/for-you/use-for-you";
import { WorkspaceMark } from "@/components/marks";
import { SecurityUpdateRow } from "@/components/update/security";
import { backTo, go, type Path } from "@/lib/go";
import { useSession } from "@/lib/session";

import { AccountSheet } from "./account-sheet";
import { CountPill } from "./count";
import { PAGE_ICONS, WEB_ONLY_PAGES } from "./page-icons";
import { useShell } from "./shell-context";

/** One row of the menu: its icon, its name while the menu is open, and what waits there. */
function Item({
  icon,
  art,
  name,
  current = false,
  filled = current,
  count = 0,
  folded,
  under = false,
  spoken,
  end,
  onPress,
  testID,
}: {
  icon?: LucideIcon;
  /** A drawn icon in the place of `icon`. */
  art?: (color: string) => ReactNode;
  name: string;
  current?: boolean;
  /** Has the selected fill; an app's row leaves it to the open page under it. */
  filled?: boolean;
  count?: number;
  folded: boolean;
  /** A page of the app above it. */
  under?: boolean;
  /** What the count says in words. */
  spoken?: string;
  end?: ReactNode;
  onPress: () => void;
  testID?: string;
}) {
  return (
    <Pressable
      testID={testID}
      accessibilityLabel={[name, count > 0 ? spoken : null].filter(Boolean).join(", ")}
      accessibilityState={{ selected: current }}
      onPress={onPress}
      className={`min-h-11 flex-row items-center gap-3 rounded-full ${folded ? "size-11 justify-center self-center" : "px-2.5"} ${under ? "ps-10.5" : ""} ${filled ? "bg-fill-2" : ""}`}
    >
      {art ? (
        art(current ? "--color-highlight" : "--color-ink-2")
      ) : icon ? (
        <Icon icon={icon} size={19} tone={current ? "highlight" : "ink-2"} />
      ) : null}
      {folded ? (
        <View className="absolute end-0 top-0">
          <CountPill count={count} />
        </View>
      ) : (
        <>
          <Text
            size="subhead"
            tone={current ? "ink" : under ? "ink-2" : "ink"}
            strong={current}
            numberOfLines={2}
            className="flex-1"
          >
            {name}
          </Text>
          <CountPill count={count} />
          {end}
        </>
      )}
    </Pressable>
  );
}

const Line = () => <View className="mx-2 my-1.5 h-px bg-line" />;

/**
 * The menu, on the frame's black: the workspace and the person on a card, search, and a card with the
 * chats, the pages in the person's order, every other page under More, and Settings at its foot. The
 * phone opens it over a page; an
 * iPad keeps it beside the page, folded to its icons until there is room for their names.
 */
export function MenuList({ folded = false, onLeave }: { folded?: boolean; onLeave?: () => void }) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const path = usePathname();
  const { view } = useGlobalSearchParams<{ view?: string }>();
  const shell = useShell();
  const menu = useRailMenu(WEB_ONLY_PAGES);
  const { count: waiting } = useForYou();
  const [more, setMore] = useState(false);
  const [account, setAccount] = useState(false);
  const app = railAppAt(path);
  const here = app
    ? `/apps/${app.name}`
    : path === "/company/views" && view
      ? `/company/views?view=${encodeURIComponent(view)}`
      : railPageAt(path);
  const layout = useMemo(
    () => knownMenu(menu.layout, new Set(menu.entries.map((entry) => entry.id))),
    [menu.layout, menu.entries],
  );
  const shown = railLayout(menu.entries, layout, Infinity, app?.name ?? null, folded);
  const unread = shell.roster.unreadCount + shell.groups.unread.size;
  const chats = path === "/" || /^\/(bots\/(?!new$|from-link$)[^/]+|groups\/)/.test(path);

  const open = (to: Path, below = false) => {
    onLeave?.();
    if (below) backTo(to);
    else go(to);
  };

  const row = (entry: RailEntry) => {
    const name =
      entry.kind === "app"
        ? entry.app.title
        : entry.kind === "view"
          ? entry.view.title
          : t(entry.label);
    const pages = entry.kind === "app" && app?.name === entry.app.name ? entry.app.pages : [];
    const page = app && entry.kind === "app" ? railAppPage(entry.app.pages, app.page) : null;
    return (
      <View key={entry.id}>
        <Item
          testID={`menu-${entry.id}`}
          icon={entry.kind === "page" ? PAGE_ICONS[entry.id] : PanelTop}
          art={
            entry.kind === "app"
              ? (color) => <AppIcon mask={entry.app.iconMask} size={19} color={color} />
              : undefined
          }
          name={name}
          current={here === entry.to}
          filled={here === entry.to && (folded || !page)}
          count={entry.id === "waiting" ? waiting : 0}
          spoken={t("shell.badge.waiting", { count: waiting })}
          folded={folded}
          onPress={() => open(entry.to as Path)}
        />
        {folded
          ? null
          : pages.map((each) => (
              <Item
                key={each.path}
                name={each.title}
                under
                current={page === each.path}
                folded={false}
                onPress={() => open(`${entry.to}/${each.path}` as Path)}
              />
            ))}
      </View>
    );
  };

  return (
    <View
      style={{ paddingTop: insets.top + 8, paddingBottom: Math.max(insets.bottom, 12) }}
      className={`flex-1 ${folded ? "px-1.5" : "px-3"}`}
    >
      <Head folded={folded} onPress={() => setAccount(true)} />
      <View className={folded ? "mb-2" : "mb-2.5 rounded-full bg-elevated px-1.5 shadow-card"}>
        <Item
          testID="menu-search"
          icon={Search}
          name={t("palette.open")}
          folded={folded}
          onPress={() => {
            onLeave?.();
            shell.search();
          }}
        />
      </View>
      <View
        className={`flex-1 overflow-hidden bg-elevated shadow-card ${folded ? "rounded-full" : "rounded-3xl p-1.5"}`}
      >
        <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
          <Item
            testID="menu-chats"
            icon={MessagesSquare}
            name={t("shell.rail.chats")}
            current={chats}
            count={unread}
            spoken={t("shell.badge.unread", { count: unread })}
            folded={folded}
            onPress={() => open("/", true)}
          />
          {shown.groups.map(({ index, title, rows }) => (
            <View key={index}>
              {title ? (
                <Text size="footnote" tone="ink-2" strong className="px-2.5 pt-4 pb-1">
                  {title}
                </Text>
              ) : null}
              {rows.map(({ entry }) => row(entry))}
            </View>
          ))}
          <Item
            testID="menu-more"
            icon={Ellipsis}
            name={t("shell.rail.more")}
            count={!more && shown.more.some((entry) => entry.id === "waiting") ? waiting : 0}
            spoken={t("shell.badge.waiting", { count: waiting })}
            folded={folded}
            end={<Icon icon={more ? ChevronUp : ChevronDown} size={16} tone="ink-3" />}
            onPress={() => setMore((was) => !was)}
          />
          {more
            ? moreSections(shown.more).map((section) => (
                <View key={section.id}>
                  {folded ? (
                    <Line />
                  ) : (
                    <Text size="footnote" tone="ink-2" strong className="px-2.5 pt-3 pb-1">
                      {t(MORE_TITLES[section.id])}
                    </Text>
                  )}
                  {section.entries.map(row)}
                </View>
              ))
            : null}
          {more ? (
            <Item
              testID="edit-menu"
              icon={ListTree}
              name={t("menuEditor.title")}
              folded={folded}
              onPress={() => {
                onLeave?.();
                shell.editMenu();
              }}
            />
          ) : null}
        </ScrollView>
        <Line />
        <SecurityUpdateRow folded={folded} onOpen={() => open("/settings/server")} />
        <PausedRow folded={folded} onOpen={() => open("/company/budget")} />
        <ConnectionRow folded={folded} />
        <Item
          testID="menu-settings"
          icon={Settings}
          name={t("settings.title")}
          current={path.startsWith("/settings") || path === "/people"}
          folded={folded}
          onPress={() => open("/settings")}
        />
      </View>
      <AccountSheet
        open={account}
        onClose={() => setAccount(false)}
        onLeave={() => {
          setAccount(false);
          onLeave?.();
        }}
      />
    </View>
  );
}

/** A state of the workspace at the menu's foot, in the warning colour. */
function StateRow({ icon, name, folded }: { icon: LucideIcon; name: string; folded: boolean }) {
  return (
    <>
      <Icon icon={icon} size={19} tone="warning" />
      {folded ? null : (
        <Text size="subhead" className="flex-1">
          {name}
        </Text>
      )}
    </>
  );
}

const stateRow = (folded: boolean) =>
  `min-h-11 flex-row items-center gap-3 rounded-full ${folded ? "size-11 justify-center self-center" : "px-2.5"}`;

/** While the company is paused, "Work paused", which opens the Budget page, whose notice resumes. */
function PausedRow({ folded, onOpen }: { folded: boolean; onOpen: () => void }) {
  const { t } = useTranslation();
  const { orpc } = useSession();
  const budget = useQuery({
    ...orpc.budget.state.queryOptions(),
    staleTime: 60_000,
    meta: { ownErrorState: true },
  });
  if (!budget.data?.paused) return null;
  return (
    <Pressable
      testID="menu-paused"
      accessibilityLabel={t("company.pause.rail")}
      onPress={onOpen}
      className={stateRow(folded)}
    >
      <StateRow icon={CirclePause} name={t("company.pause.rail")} folded={folded} />
    </Pressable>
  );
}

/**
 * While the server cannot be reached, whether the network or the server went: the page still shows
 * what it last heard and connects again by itself.
 */
function ConnectionRow({ folded }: { folded: boolean }) {
  const { t } = useTranslation();
  const { roster } = useShell();
  const lost = useLostConnection(roster);
  if (!lost) return null;
  return (
    <View
      testID="menu-connection"
      accessible
      accessibilityLiveRegion="polite"
      accessibilityLabel={t(`shell.rail.${lost}`)}
      accessibilityHint={t(`shell.rail.${lost}Hint`)}
      className={stateRow(folded)}
    >
      <StateRow icon={CloudOff} name={t(`shell.rail.${lost}`)} folded={folded} />
    </View>
  );
}

/** The open workspace and who works in it; its press shows the workspaces and the person. */
function Head({ folded, onPress }: { folded: boolean; onPress: () => void }) {
  const { t } = useTranslation();
  const { orpc } = useSession();
  const look = useQuery({
    ...orpc.company.appearance.queryOptions(),
    meta: { ownErrorState: true },
  }).data;
  const headcount = useHeadcount();
  const name = look?.name ?? t("shell.company");
  return (
    <Pressable
      testID="menu-account"
      accessibilityLabel={t("shell.companies.button", {
        name: [name, headcount].filter(Boolean).join(" "),
      })}
      onPress={onPress}
      className={`flex-row items-center gap-3 ${folded ? "mb-1 min-h-14 justify-center rounded-xl" : "mb-2.5 min-h-16 rounded-3xl bg-elevated ps-3 pe-3.5 shadow-card"}`}
    >
      <WorkspaceMark look={look ?? null} size={40} />
      {folded ? null : (
        <>
          <View className="flex-1">
            <Text size="title" numberOfLines={1}>
              {name}
            </Text>
            {headcount ? (
              <Text size="caption" tone="ink-2" numberOfLines={1}>
                {headcount}
              </Text>
            ) : null}
          </View>
          <Icon icon={ChevronsUpDown} tone="ink-2" />
        </>
      )}
    </Pressable>
  );
}
