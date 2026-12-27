import { PUT_OFF_MAX_MS } from "@novogent/api/schemas/put-off";
import { dayKey, postponeChoices } from "@novogent/core";
import { instantOf, type Moment, tomorrowMorning, useWhenBack } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Menu } from "@novogent/ui-native/components/select";
import { Sheet } from "@novogent/ui-native/components/sheet";
import { Text } from "@novogent/ui-native/components/text";
import { Clock } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { MomentFields } from "@/components/board/plan-fields";

/**
 * Later: a list of when something that waits comes back, for this person alone, with a day and time
 * of their own last. A choice past `closes`, when it is due or its Bot stops waiting, is left out;
 * when none is left, the button's place says why.
 */
export function LaterMenu({
  disabled,
  closes = null,
  onPick,
}: {
  disabled: boolean;
  closes?: number | null;
  onPick: (until: number) => void;
}) {
  const { t } = useTranslation();
  const when = useWhenBack();
  const [open, setOpen] = useState(false);
  const [picking, setPicking] = useState(false);
  if (closes !== null && closes > Date.now() && postponeChoices(Date.now(), closes).length === 0)
    return (
      <Text testID="later-closes" size="footnote" tone="ink-2" className="shrink">
        {t("shell.forYou.later.closes", { when: when(closes) })}
      </Text>
    );
  return (
    <>
      <Button testID="postpone" icon={Clock} disabled={disabled} onPress={() => setOpen(true)}>
        {t("company.cards.putOff")}
      </Button>
      <Menu
        open={open}
        onClose={() => setOpen(false)}
        title={t("company.cards.putOff")}
        actions={[
          ...postponeChoices(Date.now(), closes).map((each) => ({
            label: t(`company.cards.postpone.${each.choice}`),
            onPress: () => onPick(each.choice === "hour" ? Date.now() + 3_600_000 : each.until),
          })),
          { label: t("shell.forYou.later.pick"), onPress: () => setPicking(true) },
        ]}
      />
      <PickSheet
        open={picking}
        closes={closes}
        onClose={() => setPicking(false)}
        onPick={(until) => {
          setPicking(false);
          onPick(until);
        }}
      />
    </>
  );
}

interface PickWords {
  title: string;
  save: string;
  hint: string;
  tooLate?: string;
}

interface PickProps {
  closes?: number | null;
  words?: PickWords;
  onClose: () => void;
  onPick: (until: number) => void;
}

/** A day and time of the person's own, within a month; `words` in place of putting off's. */
export function PickMoment(props: PickProps) {
  const [open, setOpen] = useState(true);
  return (
    <PickSheet
      {...props}
      open={open}
      onClose={() => setOpen(false)}
      onGone={props.onClose}
      onPick={(until) => {
        setOpen(false);
        props.onPick(until);
      }}
    />
  );
}

/** The first moment the fields show: tomorrow morning, or today when that is past `closes`. */
function firstMoment(closes: number | null): Moment {
  const morning = tomorrowMorning();
  return closes === null || closes <= Date.now() || instantOf(morning) < closes
    ? morning
    : { day: dayKey(Date.now()), minutes: morning.minutes };
}

function PickSheet({
  open,
  closes = null,
  words,
  onClose,
  onGone,
  onPick,
}: PickProps & { open: boolean; onGone?: () => void }) {
  const { t } = useTranslation();
  const when = useWhenBack();
  const [value, setValue] = useState<Moment>(() => firstMoment(closes));
  const [wrong, setWrong] = useState<string | null>(null);
  const [was, setWas] = useState(open);
  if (was !== open) {
    setWas(open);
    if (open) {
      setValue(firstMoment(closes));
      setWrong(null);
    }
  }
  const pick = () => {
    const now = Date.now();
    const at = instantOf(value);
    if (at <= now || at - now > PUT_OFF_MAX_MS) setWrong(t("shell.forYou.later.range"));
    else if (closes !== null && closes > now && at >= closes)
      setWrong(words?.tooLate ?? t("shell.forYou.later.before", { when: when(closes) }));
    else onPick(at);
  };
  return (
    <Sheet
      open={open}
      onClose={onClose}
      onGone={onGone}
      title={words?.title ?? t("shell.forYou.later.title")}
      footer={
        <Button testID="save-later" variant="primary" size="lg" onPress={pick}>
          {words?.save ?? t("shell.forYou.later.save")}
        </Button>
      }
    >
      <View className="gap-2.5 px-5 pb-2">
        <MomentFields
          value={value}
          onChange={(next) => {
            setWrong(null);
            setValue(next);
          }}
        />
        <Text
          size="footnote"
          tone={wrong ? "danger" : "ink-2"}
          accessibilityRole={wrong ? "alert" : undefined}
          accessibilityLiveRegion="polite"
        >
          {wrong ?? words?.hint ?? t("shell.forYou.later.hint")}
        </Text>
      </View>
    </Sheet>
  );
}
