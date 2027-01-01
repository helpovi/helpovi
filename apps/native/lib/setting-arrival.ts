import { settingAt } from "@helpovi/core";
import type { Arrival } from "@helpovi/ui-native/components/arrival";
import { useLocalSearchParams, useNavigation, usePathname } from "expo-router";

import type { Path } from "./go";

/** The address of a page that opens on one of its settings, named by the setting's own mark. */
export const settingPath = (to: Path, mark: string | undefined): Path =>
  mark ? `${to}?at=${mark}` : to;

/** The setting this page's address points at, if it is one of the page's. */
export function useSettingArrival(): Arrival | undefined {
  const path = usePathname();
  const { at } = useLocalSearchParams<{ at?: string }>();
  // The router's own change of the address would reach whichever page is open by then.
  const navigation = useNavigation<{ setParams: (params: { at: undefined }) => void }>();
  const setting = at ? settingAt(path, at) : null;
  if (!setting) return undefined;
  return { marks: setting.marks, onEnd: () => navigation.setParams({ at: undefined }) };
}
