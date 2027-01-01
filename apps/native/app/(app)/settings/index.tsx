import { settingsGroups, type SettingsPlace } from "@helpovi/core";
import {
  type SettingsMatch,
  useAboutDetail,
  useAccessStatus,
  useBackupsDetail,
  useHeadcount,
  useMemberTitle,
  useModelsDetail,
  useQuietDetail,
  useRemoteAccessDetail,
  useServerHealth,
  useSettingsSearch,
  useSetupDetail,
} from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { ListGroup, Row, Tile } from "@helpovi/ui-native/components/list";
import { Page } from "@helpovi/ui-native/components/page";
import { SearchField } from "@helpovi/ui-native/components/search-field";
import { EmptyState } from "@helpovi/ui-native/components/states";
import { Contrast } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { useCompanyName } from "@/components/company/appearance";
import { PersonMark } from "@/components/marks";
import { useMemoryService } from "@/components/memory/use-memory-service";
import { useDevices } from "@/components/security/queries";
import { StatusDot, type StatusTone } from "@/components/settings/frame";
import { ThemeChoice } from "@/components/settings/look";
import { SECTION_ICONS } from "@/components/settings/sections";
import { useShell } from "@/components/shell/shell-context";
import { back, go } from "@/lib/go";
import { useSession } from "@/lib/session";
import { settingPath } from "@/lib/setting-arrival";

type Section = SettingsPlace["id"];

/**
 * Settings: the search, the person's account with their theme, then each group's sections as rows
 * naming where they stand. While the search holds words, what it finds stands in their place.
 */
export default function SettingsScreen() {
  const { t } = useTranslation();
  const { owner } = useAccessStatus();
  const [query, setQuery] = useState("");
  const { search } = useShell();
  const matches = useSettingsSearch(query, { wide: false });
  const [first] = matches;
  const open = ({ to, mark }: SettingsMatch) => go(settingPath(to, mark));
  return (
    <Page title={t("settings.title")} onBack={() => back("/")}>
      <SearchField
        testID="settings-search"
        label={t("settings.search.label")}
        surface="ground"
        value={query}
        onChange={setQuery}
        onSubmit={() => first && open(first)}
      />
      {query.trim() === "" ? (
        <>
          <AccountCard />
          {settingsGroups(owner).map(({ group, places }) => (
            <ListGroup
              key={group}
              title={group === "start" ? undefined : t(`settings.groups.${group}`)}
            >
              {places.map(({ id, to }) =>
                // The card above opens the account.
                id === "account" ? null : <SectionRow key={id} id={id} to={to} />,
              )}
            </ListGroup>
          ))}
        </>
      ) : matches.length === 0 ? (
        <View testID="settings-no-result">
          <EmptyState
            title={t("settings.search.none")}
            action={
              <Button testID="search-everywhere" onPress={search}>
                {t("settings.search.everywhere")}
              </Button>
            }
          />
        </View>
      ) : (
        <ListGroup title={t("settings.search.found", { count: matches.length })}>
          {matches.map((match) => (
            <Row
              key={match.id}
              testID={`settings-result-${match.id}`}
              title={match.title}
              subtitle={match.detail}
              opens
              onPress={() => open(match)}
            />
          ))}
        </ListGroup>
      )}
    </Page>
  );
}

/** The signed-in person, opening their account, and the theme they see Helpovi in. */
function AccountCard() {
  const { t } = useTranslation();
  const { person, picture } = useSession();
  const title = useMemberTitle(person.id);
  const name = person.name || person.email;
  return (
    <ListGroup title={t("settings.account.title")}>
      <Row
        testID="settings-profile"
        leading={<PersonMark name={name} picture={picture} size={40} />}
        title={name}
        subtitle={
          title ? t("settings.index.titleEmail", { title, email: person.email }) : person.email
        }
        opens
        onPress={() => go("/settings/profile")}
      />
      <Row
        leading={<Tile icon={Contrast} />}
        title={t("settings.appearance.theme")}
        trailing={<ThemeChoice />}
      />
    </ListGroup>
  );
}

interface Standing {
  detail?: string | null;
  tone?: StatusTone | undefined;
}

/** Where a section stands, for the end of its row; nothing until it is known. */
const STANDINGS: Partial<Record<Section, () => Standing>> = {
  setup: () => ({ detail: useSetupDetail() }),
  company: useCompanyStanding,
  models: () => ({ detail: useModelsDetail() }),
  notifications: () => ({ detail: useQuietDetail() }),
  memory: useMemoryStanding,
  security: useSecurityStanding,
  remoteAccess: () => ({ detail: useRemoteAccessDetail() }),
  backups: () => ({ detail: useBackupsDetail() }),
  server: useServerStanding,
  about: () => ({ detail: useAboutDetail() }),
};
const useNoStanding = (): Standing => ({});

/** A section's row: its tile, its name and, once known, where it stands. */
function SectionRow({ id, to }: { id: Section; to: SettingsPlace["to"] }) {
  const { t } = useTranslation();
  // The same hook for as long as the row is there, since a row is keyed by its section.
  const useStanding = STANDINGS[id] ?? useNoStanding;
  const { detail, tone } = useStanding();
  return (
    <Row
      testID={to.slice(1).replaceAll("/", "-")}
      leading={<Tile icon={SECTION_ICONS[id]} />}
      title={t(`settings.sections.${id}`)}
      detail={detail ?? undefined}
      trailing={tone ? <StatusDot tone={tone} /> : undefined}
      opens
      onPress={() => go(to)}
    />
  );
}

function useCompanyStanding(): Standing {
  const headcount = useHeadcount();
  return { detail: useCompanyName() ?? headcount };
}

function useMemoryStanding(): Standing {
  const { t } = useTranslation();
  const memory = useMemoryService();
  if (!memory.data) return {};
  return { detail: t(memory.data.on ? "memory.setup.row.on" : "memory.setup.row.off") };
}

function useSecurityStanding(): Standing {
  const { t } = useTranslation();
  const devices = useDevices();
  return devices.data
    ? { detail: t("settings.index.devices", { count: devices.data.length }) }
    : {};
}

function useServerStanding(): Standing {
  const health = useServerHealth();
  return health ? { detail: health.words, tone: health.tone } : {};
}
