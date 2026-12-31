import { asideKey, readKept } from "@helpovi/core";
import { phonePushSchema, type PhonePush as KeptPush } from "@helpovi/core/kept-forms";
import * as Notifications from "expo-notifications";
import * as SecureStore from "expo-secure-store";
import { useSyncExternalStore } from "react";
import { Platform } from "react-native";

import { carrier } from "./push-carrier";

// What a person chose about notifications in each workspace of this phone, beside its sign-in.

const keyOf = (workspace: string) => `helpovi.push.${workspace}`;

const known = new Map<string, KeptPush>();
const listeners = new Set<() => void>();
/** Counts the changes of mind, so that a sign-up under way sees that it is no longer wanted. */
let turn = 0;

const read = (workspace: string): KeptPush =>
  readKept(SecureStore, keyOf(workspace), phonePushSchema, { orAside: true }) ?? {};

export function keptPush(workspace: string): KeptPush {
  const kept = known.get(workspace) ?? read(workspace);
  known.set(workspace, kept);
  return kept;
}

export function onPushChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export const useKeptPush = (workspace: string): KeptPush =>
  useSyncExternalStore(onPushChange, () => keptPush(workspace));

export function keepPush(workspace: string, kept: KeptPush): void {
  known.set(workspace, kept);
  SecureStore.setItem(keyOf(workspace), JSON.stringify(kept));
  for (const listener of listeners) listener();
}

export const pushTurn = () => turn;
export const nextPushTurn = () => (turn += 1);

/** Ends the phone's push address for the workspace and takes its notes away. */
export async function silencePush(workspace: string): Promise<void> {
  nextPushTurn();
  carrier?.forget(workspace);
  if (Platform.OS !== "ios") return;
  const shown = await Notifications.getPresentedNotificationsAsync();
  await Promise.all(
    shown
      .filter(({ request }) => request.content.data?.workspace === workspace)
      .map(({ request }) => Notifications.dismissNotificationAsync(request.identifier)),
  );
}

/** Forgets the workspace's notifications, as its sign-in ends; the server ends the device with it. */
export async function forgetPush(workspace: string): Promise<void> {
  known.set(workspace, {});
  await SecureStore.deleteItemAsync(keyOf(workspace));
  await SecureStore.deleteItemAsync(asideKey(keyOf(workspace)));
  for (const listener of listeners) listener();
  await silencePush(workspace).catch(() => undefined);
}
