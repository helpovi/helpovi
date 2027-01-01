import { isImageType } from "@helpovi/core";
import type { useUnsaved } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Icon } from "@helpovi/ui-native/components/icon";
import { Menu } from "@helpovi/ui-native/components/select";
import { Text } from "@helpovi/ui-native/components/text";
import { Camera, ClipboardPaste, FileUp, ImagePlus, RotateCw, X } from "lucide-react-native";
import { useCallback, useState } from "react";
import { Image, Pressable, ScrollView, View } from "react-native";

import { removeTemporary } from "@/lib/temporary-files";
import type { LocalFile } from "@/lib/local-file";
import { type FileSources, type Transfer, useFileSources } from "@/lib/upload";

import { FileCard } from "./file-card";

/** A file picked on this device and not sent yet. */
export interface PickedFile {
  key: string;
  file: LocalFile;
  /** An address of the picture on this device, let go when the file is removed. */
  preview?: string;
  /** Its way to the server, where files go before the message does. */
  transfer?: Transfer;
}

/** Where a form keeps its files past its own closing, as `useUnsaved` returns it. */
type KeptFiles = ReturnType<typeof useUnsaved<PickedFile[]>>;

const NONE: PickedFile[] = [];
// Kept files outlive their form, so their keys never start again.
let picked = 0;

/**
 * The files a form holds until it is sent, or in `kept` until it lets go of them, and the places on
 * the phone they come from.
 */
export function usePickedFiles(kept?: KeptFiles) {
  const own = useState<PickedFile[] | null>(null);
  const [picks, setFiles] = kept ?? own;
  const files = picks ?? NONE;
  const add = useCallback(
    (chosen: readonly LocalFile[]) => {
      const added = chosen.map((file): PickedFile => {
        picked += 1;
        return {
          key: `${picked}-${file.name}`,
          file,
          ...(isImageType(file.type) ? { preview: file.uri } : {}),
        };
      });
      if (added.length) setFiles((all) => [...(all ?? NONE), ...added]);
    },
    [setFiles],
  );
  const remove = (key: string) => {
    const gone = files.find((each) => each.key === key);
    if (gone) removeTemporary(gone.file.uri);
    setFiles((all) => {
      const left = (all ?? NONE).filter((each) => each.key !== key);
      return left.length ? left : null;
    });
  };
  /** Empties the list; the previews go on with whoever takes the files. */
  const take = useCallback(() => setFiles(null), [setFiles]);
  return { files, add, remove, take, sources: useFileSources(add) };
}

/** Where a file comes from on a phone, as a menu; a button that adds files opens it. */
export function FileSourcesMenu({
  open,
  onClose,
  sources,
}: {
  open: boolean;
  onClose: () => void;
  sources: FileSources;
}) {
  const { t } = useTranslation();
  return (
    <Menu
      open={open}
      onClose={onClose}
      title={t("phone.files.from")}
      actions={[
        {
          label: t("phone.files.library"),
          icon: ImagePlus,
          onPress: () => void sources.library(),
        },
        { label: t("phone.files.camera"), icon: Camera, onPress: () => void sources.camera() },
        {
          label: t("phone.files.documents"),
          icon: FileUp,
          onPress: () => void sources.documents(),
        },
        {
          label: t("phone.files.paste"),
          icon: ClipboardPaste,
          onPress: () => void sources.pastePicture(),
        },
      ]}
    />
  );
}

/**
 * Picked files in a row, as a chat's composer draws them, each with a way to remove it. One on its
 * way says how far it is, and one that did not arrive goes again when pressed.
 */
export function PickedFiles({
  files,
  onRemove,
  onRetry,
}: {
  files: readonly PickedFile[];
  onRemove: (key: string) => void;
  onRetry?: (key: string) => void;
}) {
  const { t } = useTranslation();
  if (files.length === 0) return null;
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      style={{ flexGrow: 0 }}
      contentContainerStyle={{ gap: 8, paddingTop: 10, paddingEnd: 10 }}
    >
      {files.map(({ key, file, preview, transfer }) => (
        <View key={key} testID={`picked-${file.name}`}>
          {preview ? (
            <Image
              source={{ uri: preview }}
              accessibilityLabel={file.name}
              className="size-16 rounded-xl"
            />
          ) : (
            <FileCard file={file} />
          )}
          {transfer?.failed ? (
            <Pressable
              testID="picked-retry"
              accessibilityRole="button"
              accessibilityLabel={t("files.uploads.retry", { name: file.name })}
              onPress={() => onRetry?.(key)}
              className="absolute inset-0 items-center justify-center rounded-xl bg-scrim"
            >
              <View className="size-9 items-center justify-center rounded-full bg-elevated">
                <Icon icon={RotateCw} tone="danger" />
              </View>
            </Pressable>
          ) : transfer && transfer.share < 1 ? (
            <View
              accessible
              accessibilityRole="progressbar"
              accessibilityLabel={file.name}
              accessibilityValue={{ min: 0, max: 100, now: Math.round(transfer.share * 100) }}
              className="absolute inset-x-1 bottom-1 items-center rounded-full bg-elevated px-1"
            >
              <Text size="tab">
                {t("phone.files.sending", { percent: Math.round(transfer.share * 100) })}
              </Text>
            </View>
          ) : null}
          <Pressable
            testID="picked-remove"
            accessibilityRole="button"
            accessibilityLabel={t("files.sent.remove", { name: file.name })}
            hitSlop={11}
            onPress={() => onRemove(key)}
            className="absolute -end-1.5 -top-1.5 size-5.5 items-center justify-center rounded-full bg-accent"
          >
            <Icon icon={X} size={12} tone="accent-ink" />
          </Pressable>
        </View>
      ))}
    </ScrollView>
  );
}
