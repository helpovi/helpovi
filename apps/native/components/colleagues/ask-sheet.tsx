import {
  REQUEST_PROMPT_MAX,
  REQUEST_TITLE_MAX,
  type SentRequest,
} from "@novogent/api/schemas/colleagues";
import { personId } from "@novogent/api/schemas/person";
import { dayKey } from "@novogent/core";
import { useAskColleagues, usePeoplePictures } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Field } from "@novogent/ui-native/components/field";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { ListSkeleton, LoadError, Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { CircleAlert } from "lucide-react-native";
import { View } from "react-native";

import { DateField } from "@/components/date-field";
import { CheckRow } from "@/components/group/check-row";
import { PersonMark } from "@/components/marks";
import { TimeField } from "@/components/time-field";

/** A new request to colleagues: who, what is needed, what their Bots do for it and until when. */
export function AskSheet({
  open,
  onOpenChange,
  onAsked,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAsked: (request: SentRequest) => void;
}) {
  const { t } = useTranslation();
  return (
    <Sheet open={open} onClose={() => onOpenChange(false)} title={t("colleagues.title")}>
      <AskForm onAsked={onAsked} />
    </Sheet>
  );
}

function AskForm({ onAsked }: { onAsked: (request: SentRequest) => void }) {
  const { t } = useTranslation();
  const ask = useAskColleagues(onAsked);
  const people = ask.people.data?.people;
  return (
    <View testID="ask-colleagues-form" className="gap-5 px-5 pt-1 pb-2">
      <View className="gap-1.5">
        <Text size="subhead" strong>
          {t("colleagues.ask.who")}
        </Text>
        {ask.people.isError ? (
          <LoadError
            message={t("groups.people.loadFailed")}
            onRetry={() => void ask.people.refetch()}
          />
        ) : !people ? (
          <ListSkeleton rows={2} />
        ) : (
          <People
            people={people}
            picked={ask.picked}
            onToggle={ask.toggle}
            all={ask.all}
            onAll={ask.pickAll}
            disabled={ask.busy}
          />
        )}
        <Text size="footnote" tone="ink-2">
          {t("colleagues.ask.whoHint")}
        </Text>
      </View>
      <Field
        testID="request-title"
        label={t("colleagues.ask.title")}
        autoComplete="off"
        maxLength={REQUEST_TITLE_MAX}
        value={ask.title}
        placeholder={t("colleagues.ask.titlePlaceholder")}
        onChangeText={ask.setTitle}
      />
      <Field
        testID="request-prompt"
        label={t("colleagues.ask.prompt")}
        hint={t("colleagues.ask.promptHint")}
        multiline
        maxLength={REQUEST_PROMPT_MAX}
        value={ask.prompt}
        placeholder={t("colleagues.ask.promptPlaceholder")}
        onChangeText={ask.setPrompt}
      />
      <View className="gap-1.5">
        <Text size="subhead" strong>
          {t("colleagues.ask.due")}
        </Text>
        <View className="flex-row flex-wrap items-center gap-2">
          <DateField
            testID="due-day"
            label={t("colleagues.ask.due")}
            value={ask.day}
            min={dayKey(Date.now())}
            onChange={ask.setDay}
          />
          <TimeField
            testID="due"
            label={t("colleagues.ask.due")}
            minutes={ask.minutes}
            onChange={ask.setMinutes}
          />
        </View>
        <Text size="footnote" tone="ink-2">
          {t(ask.reminds ? "colleagues.ask.dueHint" : "colleagues.ask.dueSoonHint")}
        </Text>
      </View>
      {ask.failure ? (
        <Notice tone="danger" icon={CircleAlert}>
          {ask.failure}
        </Notice>
      ) : null}
      <Button testID="send-request" variant="primary" size="lg" busy={ask.busy} onPress={ask.start}>
        {t("colleagues.ask.send")}
      </Button>
    </View>
  );
}

/** The colleagues as check rows, with everybody first once there are several. */
function People({
  people,
  picked,
  onToggle,
  all,
  onAll,
  disabled,
}: {
  people: readonly { id: string; name: string }[];
  picked: ReadonlySet<string>;
  onToggle: (id: string) => void;
  all: boolean;
  onAll: (on: boolean) => void;
  disabled: boolean;
}) {
  const { t } = useTranslation();
  const pictures = usePeoplePictures(people.length > 0);
  return (
    <View className="overflow-hidden rounded-xl bg-fill-1">
      {people.length > 1 ? (
        <CheckRow
          testID="colleague-everybody"
          art={null}
          name={t("colleagues.ask.everybody")}
          on={all}
          onToggle={() => onAll(!all)}
          disabled={disabled}
        />
      ) : null}
      {people.map(({ id, name }, index) => (
        <View key={id}>
          {index > 0 || people.length > 1 ? <View className="mx-4 h-px bg-line" /> : null}
          <CheckRow
            testID={`colleague-${id}`}
            art={<PersonMark name={name} picture={pictures.get(personId(id)) ?? null} size={28} />}
            name={name}
            on={picked.has(id)}
            onToggle={() => onToggle(id)}
            disabled={disabled}
          />
        </View>
      ))}
    </View>
  );
}
