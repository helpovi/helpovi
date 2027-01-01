import { settingsGroups, type SettingsPlace } from "@helpovi/core";
import {
  useAboutDetail,
  useAccessStatus,
  useBackupsDetail,
  useHeadcount,
  useMemberTitle,
  useModelsDetail,
  useQuietDetail,
  useRemoteAccessDetail,
  useSetupDetail,
} from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Navigate, createFileRoute } from "@tanstack/react-router";
import { Contrast } from "lucide-react";
import type { ReactNode } from "react";

import { useCompanyName } from "@/components/company/appearance";
import { useMemoryService } from "@/components/memory/use-memory-service";
import { Page } from "@/components/page";
import { PersonMark } from "@/components/person-mark";
import { useDevices } from "@/components/security/queries";
import { StatusDot, useServerHealth } from "@/components/settings/frame";
import { LinkRow, ListGroup, Row, Tile } from "@/components/settings/list";
import { ThemeChoice } from "@/components/settings/look";
import { SettingsSearch } from "@/components/settings/search";
import { SECTION_ICONS } from "@/components/settings/sections";
import { useWide } from "@/components/shell/browser";
import { authClient } from "@/lib/auth-client";

export const Route = createFileRoute("/_auth/settings/")({
  component: SettingsScreen,
});

/**
 * Settings on a phone: the search, the person's account with their theme, then each group's
 * sections as rows naming where they stand. The wide frame lists the sections beside the open one,
 * so there it opens Models.
 */
function SettingsScreen() {
  const { t } = useTranslation();
  const wide = useWide();
  const { owner } = useAccessStatus();
  if (wide) return <Navigate to="/settings/models" replace />;
  return (
    <Page title={t("settings.title")} back={{ to: "/" }}>
      <SettingsSearch wide={false}>
        <AccountCard />
        {settingsGroups(owner).map(({ group, places }) => (
          <ListGroup
            key={group}
            title={group === "start" ? undefined : t(`settings.groups.${group}`)}
          >
            {places.map((place) =>
              // The card above opens the account.
              place.id === "account" ? null : <SectionRow key={place.id} place={place} />,
            )}
          </ListGroup>
        ))}
      </SettingsSearch>
    </Page>
  );
}

/** The signed-in person, opening their account, and the theme they see Helpovi in. */
function AccountCard() {
  const { t } = useTranslation();
  const session = authClient.useSession();
  const user = session.data?.user;
  const title = useMemberTitle(user?.id);
  return (
    <section aria-label={t("settings.account.title")}>
      <ListGroup>
        {user ? (
          <LinkRow
            to="/settings/profile"
            id="settings-profile"
            icon={
              <PersonMark
                name={user.name || user.email}
                picture={user.image ?? null}
                className="size-10 bg-accent text-subhead text-accent-ink"
              />
            }
            title={
              <>
                <span className="sr-only">{t("settings.account.title")}, </span>
                <span className="font-heading font-medium">{user.name || user.email}</span>
              </>
            }
            subtitle={
              title ? t("settings.index.titleEmail", { title, email: user.email }) : user.email
            }
          />
        ) : null}
        <Row
          icon={
            <Tile>
              <Contrast />
            </Tile>
          }
          title={t("settings.appearance.theme")}
          trailing={<ThemeChoice />}
          folds
        />
      </ListGroup>
    </section>
  );
}

/** Where a section stands, for the end of its row; null until it is known. */
const DETAILS: Partial<Record<SettingsPlace["id"], () => ReactNode>> = {
  setup: useSetupDetail,
  company: useCompanyDetail,
  models: useModelsDetail,
  notifications: useQuietDetail,
  memory: useMemoryDetail,
  security: useSecurityDetail,
  remoteAccess: useRemoteAccessDetail,
  backups: useBackupsDetail,
  server: useServerDetail,
  about: useVersionDetail,
};
const useNoDetail = () => null;

/** A section's row: its tile, its name and, once known, where it stands. */
function SectionRow({ place }: { place: SettingsPlace }) {
  const { t } = useTranslation();
  // The same hook for as long as the row is there, since a row is keyed by its section.
  const useDetail = DETAILS[place.id] ?? useNoDetail;
  const detail = useDetail();
  const Icon = SECTION_ICONS[place.id];
  return (
    <LinkRow
      to={place.to}
      icon={
        <Tile>
          <Icon />
        </Tile>
      }
      title={t(`settings.sections.${place.id}`)}
      detail={detail}
    />
  );
}

function useCompanyDetail(): ReactNode {
  const headcount = useHeadcount();
  return useCompanyName() ?? headcount;
}

function useMemoryDetail(): ReactNode {
  const { t } = useTranslation();
  const memory = useMemoryService();
  if (!memory.data) return null;
  return memory.data.on ? t("memory.setup.row.on") : t("memory.setup.row.off");
}

function useSecurityDetail(): ReactNode {
  const { t } = useTranslation();
  const devices = useDevices();
  return devices.data ? t("settings.index.devices", { count: devices.data.length }) : null;
}

function useServerDetail(): ReactNode {
  const health = useServerHealth();
  return health ? (
    <span className="flex items-center gap-2">
      <StatusDot tone={health.tone} />
      {health.words}
    </span>
  ) : null;
}

function useVersionDetail(): ReactNode {
  const version = useAboutDetail();
  return version ? <span className="tabular-nums">{version}</span> : null;
}
