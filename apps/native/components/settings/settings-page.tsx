import { settingsBack } from "@helpovi/core";
import { Page } from "@helpovi/ui-native/components/page";
import { usePathname } from "expo-router";
import type { ReactNode } from "react";

import { back } from "@/lib/go";
import { useSettingArrival } from "@/lib/setting-arrival";

/** A page of Settings. Opened from a link, its Back goes up to its section, or to Settings. */
export function SettingsPage({
  title,
  intro,
  actions,
  aside,
  children,
}: {
  title: string;
  intro?: string;
  /** Icon buttons at the end of the bar. */
  actions?: ReactNode;
  /** A labelled action beside the title. */
  aside?: ReactNode;
  children: ReactNode;
}) {
  const path = usePathname();
  const arrive = useSettingArrival();
  return (
    <Page
      title={title}
      intro={intro}
      onBack={() => back(settingsBack(path))}
      actions={actions}
      action={aside}
      arrive={arrive}
    >
      {children}
    </Page>
  );
}
