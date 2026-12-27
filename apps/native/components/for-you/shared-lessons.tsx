import type { SharedFact } from "@novogent/api/schemas/memory-shares";
import {
  useChooseShare,
  useDayName,
  useSeeShares,
  useTeamOfShare,
  useUndoShare,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Text } from "@novogent/ui-native/components/text";
import { BookOpen, Scale } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { useBotNames } from "@/components/company/rule-change";
import { FactEditor } from "@/components/memory/learned-facts";
import { useRosterWords } from "@/components/roster/words";

import { NoticeCard } from "./notice-card";

/**
 * What people let their colleagues know since an owner last looked, as one list with an undo and a
 * change for each, and each sentence that contradicts a shared fact with the choice between them.
 */
export function SharedLessons({
  waiting,
  fresh,
}: {
  waiting: readonly SharedFact[];
  fresh: readonly SharedFact[];
}) {
  return (
    <>
      {waiting.map((share) => (
        <ContradictionCard key={share.id} share={share} />
      ))}
      {fresh.length > 0 ? <FreshShares shares={fresh} /> : null}
    </>
  );
}

/** Who said it, which memory it went to, when, whether its words changed since, and its last day. */
function useShareLine() {
  const { t } = useTranslation();
  const words = useRosterWords();
  const teamOf = useTeamOfShare(useBotNames());
  const dayName = useDayName();
  return ({ author, memory, at, changed, until }: SharedFact) => {
    const team = teamOf(memory);
    const place = team ? t("memory.company.team", { name: team }) : t("memory.company.title");
    return [
      author,
      place,
      words.time(at, Date.now()),
      ...(changed ? [t("memory.shares.recentChanged")] : []),
      ...(until ? [t("memory.learned.until", { day: dayName(until) })] : []),
    ].join(" · ");
  };
}

function FreshShares({ shares }: { shares: readonly SharedFact[] }) {
  const { t } = useTranslation();
  const { busy, see } = useSeeShares(shares);
  return (
    <NoticeCard
      testID="for-you-shares"
      icon={BookOpen}
      title={t("memory.shares.title")}
      lines={[t("memory.shares.note")]}
      actions={
        <Button testID="see-shares" size="sm" variant="primary" busy={busy} onPress={see}>
          {t("memory.shares.seen")}
        </Button>
      }
    >
      <View className="mt-2 gap-3">
        {shares.map((share) => (
          <FreshShare key={share.id} share={share} />
        ))}
      </View>
    </NoticeCard>
  );
}

function FreshShare({ share }: { share: SharedFact }) {
  const { t } = useTranslation();
  const line = useShareLine();
  const { busy, undo } = useUndoShare(share);
  const [editing, setEditing] = useState(false);
  const { fact, text, until } = share;
  if (editing && fact)
    return (
      <FactEditor
        memory={share.memory}
        fact={{
          id: fact,
          text,
          until,
          createdAt: new Date(share.at).toISOString(),
          about: null,
          guessed: false,
          asks: false,
        }}
        onDone={() => setEditing(false)}
      />
    );
  return (
    <View testID={`share-${share.id}`}>
      <Text size="subhead">{text}</Text>
      <Text size="footnote" tone="ink-2" className="mt-0.5">
        {line(share)}
      </Text>
      <View className="mt-1.5 flex-row flex-wrap gap-2">
        {undo ? (
          <Button
            testID="undo-share"
            size="sm"
            accessibilityLabel={`${t("memory.undo")} ${text}`}
            busy={busy}
            onPress={() => void undo()}
          >
            {t("memory.undo")}
          </Button>
        ) : null}
        <Button
          testID="change-share"
          size="sm"
          accessibilityLabel={`${t("memory.shares.change")} ${text}`}
          disabled={busy}
          onPress={() => setEditing(true)}
        >
          {t("memory.shares.change")}
        </Button>
      </View>
    </View>
  );
}

function ContradictionCard({ share }: { share: SharedFact }) {
  const { t } = useTranslation();
  const line = useShareLine();
  const { sending, choose } = useChooseShare(share);
  return (
    <NoticeCard
      testID={`contradiction-${share.id}`}
      icon={Scale}
      title={t("memory.shares.contradiction")}
      lines={[t("memory.shares.holds")]}
      actions={(["new", "old", "both"] as const).map((choice) => (
        <Button
          key={choice}
          testID={`choose-${choice}`}
          size="sm"
          variant={choice === "new" ? "primary" : "secondary"}
          busy={sending === choice}
          disabled={sending !== null}
          onPress={() => choose(choice)}
        >
          {t(`memory.shares.choose.${choice}`)}
        </Button>
      ))}
    >
      <View className="mt-2 gap-2">
        <View accessible>
          <Text size="footnote" tone="ink-2">
            {t("memory.shares.old")}
          </Text>
          <Text size="subhead">{share.replaces ?? t("memory.shares.oldGone")}</Text>
        </View>
        <View accessible>
          <Text size="footnote" tone="ink-2">
            {line(share)}
          </Text>
          <Text size="subhead">{share.text}</Text>
        </View>
      </View>
    </NoticeCard>
  );
}
