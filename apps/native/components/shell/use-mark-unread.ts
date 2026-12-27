import { conversationOnScreen } from "@novogent/core";
import { useApi } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { useGlobalSearchParams, usePathname } from "expo-router";
import { useCallback } from "react";

import { leaveFor } from "@/lib/go";

import { useShell } from "./shell-context";

/**
 * Sets a conversation (a Bot's id, `topicView` or `groupView`) back to unread on every device. The
 * one on screen is left first, because opening it again is what takes the mark off.
 */
export function useMarkUnread(): (chat: string) => void {
  const { t } = useTranslation();
  const { tell } = useApi();
  const { markUnread } = useShell().roster;
  const path = usePathname();
  const { topic } = useGlobalSearchParams<{ topic?: string }>();
  const search = topic ? new URLSearchParams({ topic }).toString() : "";
  return useCallback(
    (chat) => {
      if (conversationOnScreen(path, search) === chat) leaveFor("/");
      void markUnread(chat).catch(() => tell({ tone: "error", text: t("roster.unreadFailed") }));
    },
    [markUnread, path, search, tell, t],
  );
}
