import { DRAFT_MAX_CHARS } from "@helpovi/api/schemas/drafts";
import { NO_DRAFT, syncedDrafts } from "@helpovi/core";
import { useSyncedDraft } from "@helpovi/core/queries";
import { useCallback } from "react";
import { AppState } from "react-native";

import { type Session, useSession } from "./session";
import type { LocalFile } from "./local-file";

function openDrafts({ client, storage }: Session) {
  const account: Parameters<typeof syncedDrafts>[1] = {
    get: (chat) => client.drafts.get({ chat }),
    save: (chat, draft) => client.drafts.save({ chat, ...draft }),
  };
  const drafts = syncedDrafts(storage, account, DRAFT_MAX_CHARS);
  /** Reads again when the app comes to the front, and saves what waits when it leaves. */
  const watch = (front: () => void) => {
    const turned = AppState.addEventListener("change", (state) => {
      if (state === "active") front();
      else drafts.flush(account);
    });
    return () => turned.remove();
  };
  return { drafts, watch };
}

/** One keeper per sign-in, so a draft typed in one chat still saves after the person leaves it. */
const kept = new WeakMap<Session["client"], ReturnType<typeof openDrafts>>();

function draftsOf(session: Session) {
  let held = kept.get(session.client);
  if (!held) {
    held = openDrafts(session);
    kept.set(session.client, held);
  }
  return held;
}

/** The unsent message of a chat, topic or group, kept on this phone and in the person's account. */
export function useDraft(chat: string, brought?: string) {
  const { drafts, watch } = draftsOf(useSession());
  return useSyncedDraft(drafts, watch, chat, brought);
}

/** Files on their way to the chat that opens next, by that chat; they live only while the app is open. */
const filesFor = new Map<string, LocalFile[]>();

/** Moves what stands unsent in one chat to another, newly opened one, with the files of its box. */
export function useMoveDraft(): (from: string, to: string, files: LocalFile[]) => void {
  const session = useSession();
  return useCallback(
    (from, to, files) => {
      const { drafts } = draftsOf(session);
      drafts.write(to, drafts.read(from));
      drafts.write(from, NO_DRAFT);
      if (files.length > 0) filesFor.set(to, files);
    },
    [session],
  );
}

/** The files that came along to `chat`, once. */
export function movedFiles(chat: string): LocalFile[] {
  const files = filesFor.get(chat) ?? [];
  filesFor.delete(chat);
  return files;
}
