import { useFollowing, useMatterWords } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { ListGroup, Row } from "@novogent/ui-native/components/list";
import { Text } from "@novogent/ui-native/components/text";

import { go } from "@/lib/go";

/** How many matters the panel shows; the page holds the rest. */
const SHOWN = 5;

/** What the Bot follows, beside its chat: each matter with its latest state, opened on its page. */
export function FollowingBrief({ botId, name }: { botId: string; name: string }) {
  const { t } = useTranslation();
  const { query, open } = useFollowing(botId);
  const words = useMatterWords(name);
  if (query.isPending) return null;
  return (
    <ListGroup title={t("following.title")}>
      {open.length === 0 ? (
        <Text size="footnote" tone="ink-2" className="px-4 py-3">
          {t(query.isError ? "following.loadFailed" : "following.empty", { name })}
        </Text>
      ) : (
        [
          ...open
            .slice(0, SHOWN)
            .map((matter) => (
              <Row
                key={matter.key}
                testID={`following-brief-${matter.key}`}
                title={words.title(matter)}
                subtitle={[...words.notes(matter), words.state(matter)].join(" · ")}
                opens
                onPress={() =>
                  go(`/bots/${botId}/following?matter=${encodeURIComponent(matter.key)}`)
                }
              />
            )),
          <Row
            key="all"
            testID="following-all"
            title={t("following.all")}
            opens
            onPress={() => go(`/bots/${botId}/following`)}
          />,
        ]
      )}
    </ListGroup>
  );
}
