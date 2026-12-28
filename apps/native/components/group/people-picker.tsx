import type { Participant } from "@helpovi/api/schemas/participant";
import { personId } from "@helpovi/api/schemas/person";
import { useTranslation } from "@helpovi/i18n";
import { ListGroup } from "@helpovi/ui-native/components/list";
import { ListSkeleton, LoadError } from "@helpovi/ui-native/components/states";
import { Text } from "@helpovi/ui-native/components/text";
import { View } from "react-native";

import { usePeoplePictures } from "@/components/chat/speaker";
import { PersonMark } from "@/components/marks";

import { CheckRow } from "./check-row";

/** The people who may be brought into a conversation with the picked Bots, each a check row. */
export function PeoplePicker({
  people,
  failed,
  onRetry,
  picked,
  onToggle,
  disabled,
  none,
  hint,
}: {
  /** Undefined while they are read. */
  people: readonly Participant[] | undefined;
  failed: boolean;
  onRetry: () => void;
  picked: ReadonlySet<string>;
  onToggle: (id: string) => void;
  disabled: boolean;
  /** What stands in place of an empty list, and below the list, when a new conversation's words do not fit. */
  none?: string;
  hint?: string;
}) {
  const { t } = useTranslation();
  const pictures = usePeoplePictures((people?.length ?? 0) > 0);
  if (failed) return <LoadError message={t("groups.people.loadFailed")} onRetry={onRetry} />;
  if (!people) return <ListSkeleton rows={2} />;
  return (
    <ListGroup title={t("groups.people.title")} footer={hint ?? t("groups.people.pickHint")}>
      {people.length === 0 ? (
        <View className="px-4 py-3">
          <Text size="subhead" tone="ink-2">
            {none ?? t("groups.people.none")}
          </Text>
        </View>
      ) : (
        people.map(({ id, name }) => (
          <CheckRow
            key={id}
            testID={`person-${id}`}
            art={<PersonMark name={name} picture={pictures.get(personId(id)) ?? null} size={28} />}
            name={name}
            on={picked.has(id)}
            disabled={disabled}
            onToggle={() => onToggle(id)}
          />
        ))
      )}
    </ListGroup>
  );
}
