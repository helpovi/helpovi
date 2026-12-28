import type { FolderEntry } from "@helpovi/api/schemas/files";
import { useTranslation } from "@helpovi/i18n";
import { Button, IconButton } from "@helpovi/ui-native/components/button";
import { Text } from "@helpovi/ui-native/components/text";
import { CheckCheck, FolderInput, Share, Trash2, X } from "lucide-react-native";
import { ActivityIndicator, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useFileArchives } from "./archives";
import { useDownload } from "./shared";

/** The room the bar takes at the bottom of a page, which the page keeps free under its content. */
export const SELECTION_ROOM = 120;

/**
 * What can be done to the picked entries at once (move, share, several as one zip, delete with one
 * undo), over the foot of the page where a thumb reaches it.
 */
export function SelectionBar({
  entries,
  picked,
  onPick,
  onMove,
  onDelete,
  deleting,
}: {
  /** The entries the list shows, which "all" picks. */
  entries: readonly FolderEntry[];
  picked: readonly FolderEntry[];
  onPick: (paths: readonly string[]) => void;
  onMove: () => void;
  onDelete: () => void;
  deleting: boolean;
}) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const file = useDownload();
  const { download } = useFileArchives();
  const single = picked.length === 1 && !picked[0]?.folder ? picked[0] : undefined;
  return (
    <View
      testID="selection-bar"
      accessibilityRole="toolbar"
      accessibilityLabel={t("files.select.label")}
      style={{ bottom: insets.bottom + 12 }}
      className="absolute inset-x-4 max-w-xl gap-1 self-center rounded-3xl bg-elevated py-2 ps-2 pe-2 shadow-float"
    >
      <View className="flex-row flex-wrap items-center">
        <IconButton
          testID="pick-none"
          icon={X}
          label={t("files.select.clear")}
          onPress={() => onPick([])}
        />
        <Text
          size="subhead"
          strong
          accessibilityLiveRegion="polite"
          className="min-w-32 flex-1 px-1"
        >
          {t("files.select.count", { count: picked.length })}
        </Text>
        {picked.length < entries.length ? (
          <Button
            size="sm"
            variant="quiet"
            icon={CheckCheck}
            testID="pick-all"
            onPress={() => onPick(entries.map((entry) => entry.path))}
          >
            {t("files.select.all")}
          </Button>
        ) : null}
      </View>
      <View className="flex-row flex-wrap items-center gap-2">
        <Button testID="move-picked" icon={FolderInput} onPress={onMove}>
          {t("files.move")}
        </Button>
        {file.isPending || download.isPending ? (
          <View className="size-control-md items-center justify-center">
            <ActivityIndicator accessibilityLabel={t("common.loading")} />
          </View>
        ) : (
          <IconButton
            testID="share-picked"
            variant="filled"
            icon={Share}
            label={t("phone.files.share")}
            onPress={() =>
              single ? file.mutate(single.path) : download.mutate(picked.map(({ path }) => path))
            }
          />
        )}
        <Button
          testID="delete-picked"
          variant="quietDanger"
          icon={Trash2}
          busy={deleting}
          onPress={onDelete}
        >
          {t("files.delete")}
        </Button>
      </View>
    </View>
  );
}
