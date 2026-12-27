import {
  PALETTE_PERIODS,
  type PaletteFilter,
  type PalettePeriod,
  type RosterRow,
  withFilterDay,
} from "@novogent/core";
import { useTranslation } from "@novogent/i18n";
import { Icon } from "@novogent/ui-native/components/icon";
import { Pressable } from "@novogent/ui-native/components/pressable";
import { type Option, Select } from "@novogent/ui-native/components/select";
import { Text } from "@novogent/ui-native/components/text";
import { ChevronDown } from "lucide-react-native";
import { ScrollView, View } from "react-native";

import { useBotOptions } from "@/components/bot-options";
import { DateField } from "@/components/date-field";

/**
 * Under the search field once messages were found: whose they are, which Bot's chats and when they
 * were written. Pressing the chosen writer again takes that filter off.
 */
export function FilterBar({
  filter,
  bots,
  onChange,
}: {
  filter: PaletteFilter;
  bots: readonly RosterRow[];
  onChange: (filter: PaletteFilter) => void;
}) {
  const { t } = useTranslation();
  const options = useBotOptions(bots.map((row) => row.bot));
  return (
    <View testID="palette-filters" className="pb-2">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        accessibilityLabel={t("palette.filter.label")}
        style={{ flexGrow: 0 }}
        contentContainerStyle={{ gap: 8, paddingHorizontal: 16 }}
      >
        {(["me", "bots"] as const).map((by) => (
          <Pill
            key={by}
            testID={`filter-${by}`}
            label={t(`palette.filter.${by}`)}
            chosen={filter.by === by}
            onPress={() => onChange({ ...filter, by: filter.by === by ? null : by })}
          />
        ))}
        {options.length > 1 ? (
          <PillSelect
            testID="palette-bot"
            name={(value) => t("palette.filter.bot", { value })}
            value={filter.botId ?? ""}
            options={[{ value: "", label: t("palette.filter.anyBot") }, ...options]}
            chosen={filter.botId !== null}
            onChange={(botId) => onChange({ ...filter, botId: botId || null })}
          />
        ) : null}
        <PillSelect<PalettePeriod>
          testID="palette-period"
          name={(value) => t("palette.filter.period", { value })}
          value={filter.period}
          options={PALETTE_PERIODS.map((value) => ({
            value,
            label: t(`palette.filter.periods.${value}`),
          }))}
          chosen={filter.period !== "any"}
          onChange={(period) => onChange({ ...filter, period })}
        />
      </ScrollView>
      {filter.period === "days" ? (
        <View className="flex-row gap-2 px-4 pt-3">
          {(["from", "to"] as const).map((end) => (
            <View key={end} className="flex-1">
              <DateField
                testID={`palette-${end}`}
                label={t(`palette.filter.${end}`)}
                value={filter[end]}
                onChange={(day) => onChange(withFilterDay(filter, end, day))}
              />
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

/** A filter pill; with `opens` it carries the arrow of a list behind it. */
function Pill({
  testID,
  label,
  spoken = label,
  chosen,
  opens = false,
  onPress,
}: {
  testID: string;
  label: string;
  /** Its name for a screen reader, with the choice it holds. */
  spoken?: string;
  chosen: boolean;
  opens?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      testID={testID}
      hitSlop={{ top: 4, bottom: 4 }}
      accessibilityLabel={spoken}
      accessibilityState={{ selected: chosen }}
      onPress={onPress}
      className={`min-h-9 flex-row items-center gap-1 rounded-full ps-3.5 ${opens ? "pe-2.5" : "pe-3.5"} ${chosen ? "bg-accent" : "bg-fill-1"}`}
    >
      <Text
        size="footnote"
        strong
        tone={chosen ? "accent-ink" : "ink"}
        numberOfLines={1}
        className="max-w-40"
      >
        {label}
      </Text>
      {opens ? <Icon icon={ChevronDown} size={16} tone={chosen ? "accent-ink" : "ink-2"} /> : null}
    </Pressable>
  );
}

/** A list of choices behind a pill of the same look as the pills beside it. */
function PillSelect<Value extends string>({
  testID,
  name,
  value,
  options,
  chosen,
  onChange,
}: {
  testID: string;
  name: (value: string) => string;
  value: Value;
  options: readonly Option<Value>[];
  chosen: boolean;
  onChange: (value: Value) => void;
}) {
  const label = options.find((option) => option.value === value)?.label ?? "";
  return (
    <Select
      label={name(label)}
      value={value}
      options={options}
      onChange={onChange}
      trigger={(open) => (
        <Pill
          testID={testID}
          label={label}
          spoken={name(label)}
          chosen={chosen}
          opens
          onPress={open}
        />
      )}
    />
  );
}
