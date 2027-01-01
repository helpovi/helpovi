import { groupView } from "@helpovi/api/schemas/group-id";
import { useTranslation } from "@helpovi/i18n";
import { MessageSquareDot, Pin, PinOff } from "lucide-react";

import type { DeferredPopupProps } from "@/components/deferred-popup";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/shell/menu";
import { useShell } from "@/components/shell/shell-context";
import { useMarkUnread } from "@/components/shell/use-mark-unread";

/** A group row's menu, loaded on its first use. Its other actions stand in the group's own sheet. */
export function GroupRowMenuPopup({
  groupId,
  trigger,
  open,
  onOpenChange,
}: DeferredPopupProps & { groupId: string }) {
  const { t } = useTranslation();
  const markUnread = useMarkUnread();
  const { layout } = useShell();
  const pinned = layout.pinned.includes(groupId);
  return (
    <Menu open={open} onOpenChange={onOpenChange}>
      <MenuTrigger {...trigger} />
      <MenuContent align="end">
        <MenuItem
          data-action="pin"
          icon={pinned ? <PinOff aria-hidden /> : <Pin aria-hidden />}
          onClick={() => layout.setPinned(groupId, !pinned)}
        >
          {t(pinned ? "roster.menu.unpin" : "roster.menu.pin")}
        </MenuItem>
        <MenuItem
          data-action="mark-unread"
          icon={<MessageSquareDot aria-hidden />}
          onClick={() => markUnread(groupView(groupId))}
        >
          {t("roster.markUnread")}
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
