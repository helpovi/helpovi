import { Platform, Switch as NativeSwitch, View } from "react-native";
import { useCSSVariable } from "uniwind";

import { useMark } from "./arrival";

/**
 * On or off, as the phone's own switch in the ink. `busy` shows the new state while the change is on
 * its way and takes no press. `label` names what it switches.
 */
export function Switch({
  checked,
  onCheckedChange,
  label,
  disabled = false,
  busy = false,
  testID,
}: {
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
  label: string;
  disabled?: boolean;
  busy?: boolean;
  testID?: string;
}) {
  useMark(testID);
  // Android's knob is wider than its track and lies on the row, so it takes a colour of its own
  // there: one like the row's would leave half a switch.
  const android = Platform.OS === "android";
  const [on, off, thumb] = useCSSVariable([
    android ? "--color-ink-3" : "--color-accent",
    "--color-fill-3",
    android ? (checked ? "--color-accent" : "--color-ink-3") : "--color-elevated",
  ]);
  return (
    // iOS sets its switch at the start of a row unless something holds it.
    <View>
      <NativeSwitch
        testID={testID}
        value={checked}
        onValueChange={onCheckedChange}
        disabled={disabled || busy}
        hitSlop={8}
        accessibilityLabel={label}
        accessibilityState={{ checked, busy, disabled: disabled || busy }}
        trackColor={{ true: String(on), false: String(off) }}
        ios_backgroundColor={String(off)}
        thumbColor={checked || android ? String(thumb) : undefined}
      />
    </View>
  );
}
