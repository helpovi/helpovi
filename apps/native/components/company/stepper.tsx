import { MOST_GROWTH } from "@novogent/ui-native/large-text";
import { IconButton } from "@novogent/ui-native/components/button";
import { Text } from "@novogent/ui-native/components/text";
import { Minus, Plus } from "lucide-react-native";
import { type ComponentRef, useRef, useState } from "react";
import { TextInput, View } from "react-native";
import { useCSSVariable } from "uniwind";

/** A number between a step down and a step up, with its sign where the language writes it. */
export function Stepper({
  testID,
  label,
  value,
  onChange,
  sign,
  error,
  decimal = false,
  less,
  more,
  focus = false,
}: {
  testID: string;
  label: string;
  value: string;
  onChange: (text: string) => void;
  sign?: { sign: string; first: boolean };
  error: string | null;
  decimal?: boolean;
  less: { label: string; disabled: boolean; onPress: () => void };
  more: { label: string; disabled: boolean; onPress: () => void };
  focus?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const [opened] = useState(value);
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  const selection = String(useCSSVariable("--color-focus-ring"));
  const edge = error ? "border-danger" : focused ? "border-focus-ring" : "border-transparent";
  return (
    <View className="gap-1.5">
      <Text size="footnote" tone="ink-2">
        {label}
      </Text>
      <View className="flex-row items-center gap-2">
        <IconButton icon={Minus} variant="soft" {...less} />
        <View
          className={`min-h-control-field flex-1 flex-row items-center gap-1 rounded-lg border-2 bg-fill-1 px-3 ${edge}`}
        >
          {sign ? (
            <Text size="headline" tone="ink-2" className="min-w-5">
              {sign.first ? sign.sign : ""}
            </Text>
          ) : null}
          <TextInput
            ref={input}
            maxFontSizeMultiplier={MOST_GROWTH}
            testID={testID}
            accessibilityLabel={label}
            accessibilityHint={error ?? undefined}
            value={value}
            onChangeText={onChange}
            autoFocus={focus}
            keyboardType={decimal ? "decimal-pad" : "number-pad"}
            autoComplete="off"
            selectionColor={selection}
            onFocus={() => {
              setFocused(true);
              // Typing replaces the number it opened with. `selectTextOnFocus` selects again after the
              // first digit on Android, and the second digit then takes its place.
              if (value !== "" && value === opened) input.current?.setSelection(0, value.length);
            }}
            onBlur={() => setFocused(false)}
            className="flex-1 py-1 text-center font-heading text-headline text-ink"
          />
          {sign ? (
            <Text size="headline" tone="ink-2" className="min-w-5">
              {sign.first ? "" : sign.sign}
            </Text>
          ) : null}
        </View>
        <IconButton icon={Plus} variant="soft" {...more} />
      </View>
      {error ? (
        <Text
          testID="problem"
          size="footnote"
          tone="danger"
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}
