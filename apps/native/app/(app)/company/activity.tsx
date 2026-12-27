import { useTranslation } from "@novogent/i18n";
import { Page } from "@novogent/ui-native/components/page";
import { Segmented } from "@novogent/ui-native/components/segmented";
import { router, useLocalSearchParams } from "expo-router";

import { BetweenBots } from "@/components/activity/between-bots";
import { WhoWorked } from "@/components/activity/who-worked";
import { back } from "@/lib/go";

/**
 * What the Bots did lately, for looking back: who worked when (`?days=7` for a week), and with
 * `?view=between` what they asked each other.
 */
export default function ActivityRoute() {
  const { t } = useTranslation();
  const params = useLocalSearchParams<{ view?: string; days?: string }>();
  const view = params.view === "between" ? "between" : "worked";
  return (
    <Page
      title={t("activity.title")}
      intro={t("activity.intro")}
      onBack={() => back("/company")}
      full={view === "worked"}
    >
      <Segmented
        look="view"
        legend={t("activity.views")}
        value={view}
        options={(["worked", "between"] as const).map((value) => ({
          value,
          label: t(`activity.${value}.title`),
        }))}
        onChange={(next) => router.setParams({ view: next === "between" ? next : undefined })}
      />
      {view === "between" ? (
        <BetweenBots />
      ) : (
        <WhoWorked
          days={params.days === "7" ? 7 : 1}
          onDays={(next) => router.setParams({ days: next === 7 ? "7" : undefined })}
        />
      )}
    </Page>
  );
}
