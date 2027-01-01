import { settingsGroups, type SettingsPlace } from "@helpovi/core";
import { useAccessStatus, useServerHealth as useHealth } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { cn } from "@helpovi/ui/lib/utils";
import { Link } from "@tanstack/react-router";
import { useId, type ReactNode } from "react";

import { useCompanyName } from "@/components/company/appearance";
import { useMemberTitle } from "@helpovi/core/queries";
import { Page } from "@/components/page";
import { useShownPath } from "@/components/shell/shown-path";
import { authClient } from "@/lib/auth-client";

import { modelSearch } from "./model-home";
import { SettingsSearch } from "./search";
import { SECTION_ICONS, settingsSectionAt } from "./sections";
import { SettingsFrame } from "./settings-page";

/**
 * Settings in the wide frame: the title over who is looking, then the search and the sections nav,
 * which stay in view beside the open section, which the routed page draws as a part of the frame (`SettingsPage`).
 */
export function SettingsWideFrame({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  return (
    <Page title={t("settings.title")} intro={<WhoLine />} width="wide">
      <div className="flex items-start gap-6">
        <div className="sticky top-4 -m-1 max-h-[calc(100dvh-2rem)] w-60 shrink-0 overflow-y-auto p-1">
          <SettingsSearch wide>
            <SettingsNav />
          </SettingsSearch>
        </div>
        <div className="@container min-w-0 flex-1">
          <SettingsFrame.Provider value>{children}</SettingsFrame.Provider>
        </div>
      </div>
    </Page>
  );
}

/**
 * "Company · Name, Title": the company's name where the app knows it (a browser has none), then
 * the signed-in person with what the company calls them.
 */
function WhoLine() {
  const { t } = useTranslation();
  const session = authClient.useSession();
  const user = session.data?.user;
  const title = useMemberTitle(user?.id);
  const company = useCompanyName();
  const name = user ? user.name || user.email : null;
  if (!name) return null;
  const person = title ? t("settings.frame.person", { name, title }) : name;
  return <>{company ? t("settings.frame.line", { company, person }) : person}</>;
}

/** The sections in their groups, the open one in the ink, the server's with a dot of how it is doing. */
function SettingsNav() {
  const { t } = useTranslation();
  const path = useShownPath();
  const open = settingsSectionAt(path);
  const { owner } = useAccessStatus();
  const id = useId();
  return (
    <nav aria-label={t("settings.sections.label")} className="card p-2">
      {settingsGroups(owner).map(({ group, places }) => (
        <div key={group} className="not-first:mt-2.5">
          {group === "start" ? null : (
            <h2 id={`${id}-${group}`} className="px-3 pb-1 text-caption font-medium text-ink-3">
              {t(`settings.groups.${group}`)}
            </h2>
          )}
          <ul
            aria-labelledby={group === "start" ? undefined : `${id}-${group}`}
            className="flex flex-col gap-0.5"
          >
            {places.map((place) => (
              <li key={place.id}>
                <NavRow section={place} current={open?.id === place.id} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function NavRow({ section, current }: { section: SettingsPlace; current: boolean }) {
  const { t } = useTranslation();
  const Icon = SECTION_ICONS[section.id];
  return (
    <Link
      to={section.to}
      search={current && section.id === "models" ? modelSearch : undefined}
      aria-current={current ? "page" : undefined}
      data-settings-section={section.id}
      className={cn(
        "pressable flex h-10 items-center gap-3 compact:h-9 rounded-full px-3 text-start text-body select-none",
        current ? "bg-accent font-medium text-accent-ink" : "text-ink hover:bg-fill-2",
      )}
    >
      <Icon
        aria-hidden
        strokeWidth={1.8}
        className={cn("size-4.5 shrink-0", current ? "text-accent-ink" : "text-ink-2")}
      />
      <span className="min-w-0 flex-1 truncate">{t(`settings.sections.${section.id}`)}</span>
      {section.id === "server" ? <ServerDot /> : null}
    </Link>
  );
}

const DOT = { success: "bg-success", warning: "bg-warning", danger: "bg-danger" } as const;

/** How the server is doing, in words and the dot's colour; null until it answers. */
export function useServerHealth(): { tone: string; words: string } | null {
  const health = useHealth();
  return health && { tone: DOT[health.tone], words: health.words };
}

/** A 7 px status dot in a tone from `useServerHealth`. */
export function StatusDot({ tone }: { tone: string }) {
  return <span aria-hidden className={cn("size-1.75 shrink-0 rounded-full", tone)} />;
}

function ServerDot() {
  const health = useServerHealth();
  if (!health) return null;
  return (
    <>
      <StatusDot tone={health.tone} />
      <span className="sr-only">{health.words}</span>
    </>
  );
}
