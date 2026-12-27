import type { ComputerSignIn } from "@novogent/api/schemas/computer";
import { useSignIns } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { ListGroup, Tile } from "@novogent/ui-native/components/list";
import { EmptyState, Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { Globe, TriangleAlert } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { AskRemove } from "./ask-remove";

/**
 * The websites the Bot's browser is signed in to. Signing out cannot be undone, so a row asks once
 * and names the other addresses that go with it. Nothing shows when the browser keeps no sign-ins.
 */
export function BotSignIns({ botId, name }: { botId: string; name: string }) {
  const { t } = useTranslation();
  const signIns = useSignIns(botId);
  const { list, sites } = signIns;
  // Whether there is anything to show is known only once it is read.
  if (sites === null || list.isPending) return null;
  const title = t("passwords.signIns.title");
  const note = t("passwords.signIns.note", { name });
  if (sites && sites.length > 0)
    return (
      <ListGroup title={title} footer={note}>
        {sites.map((each) => (
          <SiteRow
            key={each.site}
            item={each}
            details={signIns.details(each)}
            along={signIns.along(each)}
            busy={signIns.ending === each.site}
            onSignOut={() => signIns.signOut(each.site)}
          />
        ))}
      </ListGroup>
    );
  return (
    <View className="gap-1.5">
      <Text size="footnote" tone="ink-2" strong accessibilityRole="header" className="px-1">
        {title}
      </Text>
      {sites ? (
        <EmptyState title={t("passwords.signIns.empty", { name })} />
      ) : (
        <Notice
          tone="warning"
          icon={TriangleAlert}
          action={
            <Button size="sm" onPress={() => void list.refetch()}>
              {t("common.retry")}
            </Button>
          }
        >
          {t("passwords.signIns.loadError")}
        </Notice>
      )}
      <Text size="footnote" tone="ink-2" className="px-1">
        {note}
      </Text>
    </View>
  );
}

function SiteRow({
  item,
  details,
  along,
  busy,
  onSignOut,
}: {
  item: ComputerSignIn;
  details: string;
  along: string | null;
  busy: boolean;
  onSignOut: () => void;
}) {
  const { t } = useTranslation();
  const [asking, setAsking] = useState(false);
  const { site } = item;
  return (
    <View testID={`site-${site}`}>
      <View className="flex-row flex-wrap items-center gap-3 px-4 py-2">
        <Tile icon={Globe} />
        <View className="min-w-40 flex-1">
          <Text size="subhead">{site}</Text>
          <Text size="footnote" tone="ink-2">
            {details}
          </Text>
        </View>
        {asking || item.waiting ? null : (
          <Button
            size="sm"
            accessibilityLabel={t("passwords.signIns.signOutOf", { site })}
            onPress={() => setAsking(true)}
          >
            {t("passwords.signIns.signOut")}
          </Button>
        )}
      </View>
      {asking && !item.waiting ? (
        <AskRemove
          note={[t("passwords.signIns.ask"), along].filter(Boolean).join(" ")}
          confirm={t("passwords.signIns.signOut")}
          busy={busy}
          onRemove={onSignOut}
          onCancel={() => setAsking(false)}
        />
      ) : null}
    </View>
  );
}
