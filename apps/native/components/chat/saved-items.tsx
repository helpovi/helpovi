import { useSaveMessages } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import type { MenuAction } from "@novogent/ui-native/components/select";
import { Bookmark, BookmarkPlus } from "lucide-react-native";

/** The "+" menu's saved messages: the list, and keeping what stands in the box to use again. */
export function useSavedItems({
  draft,
  onOpen,
}: {
  draft: string;
  onOpen: () => void;
}): MenuAction[] {
  const { t } = useTranslation();
  const { keep } = useSaveMessages();
  return [
    { label: t("chat.saved.title"), icon: Bookmark, onPress: onOpen },
    {
      label: t("chat.saved.saveThis"),
      icon: BookmarkPlus,
      disabled: draft.trim().length === 0,
      onPress: () => keep(draft.trim()),
    },
  ];
}
