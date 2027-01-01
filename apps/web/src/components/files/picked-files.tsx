import { isImageType } from "@helpovi/core";
import type { useUnsaved } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { usePageHold } from "@/lib/page-hold";

import { FileCard } from "./file-card";

/** A file picked on this device and not sent yet. */
export interface PickedFile {
  key: string;
  file: File;
  /** An address of the picture on this device, let go when the file is removed. */
  preview?: string;
}

/** Where a form keeps its files past its own closing, as `useUnsaved` returns it. */
type KeptFiles = ReturnType<typeof useUnsaved<PickedFile[]>>;

const NONE: PickedFile[] = [];
// Kept files outlive their form, so their keys never start again.
let counter = 0;

/**
 * The files a form holds until it is sent, or in `kept` until it lets go of them; the desktop app
 * keeps the page while there are any.
 */
export function usePickedFiles(kept?: KeptFiles) {
  const own = useState<PickedFile[] | null>(null);
  const [picks, setFiles] = kept ?? own;
  const files = picks ?? NONE;
  const stays = kept !== undefined;
  const held = useRef(files);
  held.current = files;
  usePageHold(files.length > 0);
  useEffect(
    () => () => {
      if (stays) return;
      for (const { preview } of held.current) if (preview) URL.revokeObjectURL(preview);
    },
    [stays],
  );
  const add = useCallback(
    (picked: readonly File[]) => {
      const added = picked.map((file): PickedFile => {
        counter += 1;
        return {
          key: `${counter}-${file.name}`,
          file,
          ...(isImageType(file.type) ? { preview: URL.createObjectURL(file) } : {}),
        };
      });
      if (added.length) setFiles((all) => [...(all ?? NONE), ...added]);
    },
    [setFiles],
  );
  const remove = useCallback(
    (key: string) => {
      const gone = held.current.find((each) => each.key === key);
      if (gone?.preview) URL.revokeObjectURL(gone.preview);
      setFiles((all) => {
        const left = (all ?? NONE).filter((each) => each.key !== key);
        return left.length ? left : null;
      });
    },
    [setFiles],
  );
  /** Empties the list; the previews go on with whoever takes the files. */
  const take = useCallback(() => {
    held.current = [];
    setFiles(null);
  }, [setFiles]);
  return { files, add, remove, take };
}

/** Picked files in a row, as a chat's composer draws them, each with a way to remove it. */
export function PickedFiles({
  files,
  onRemove,
  className,
}: {
  files: readonly PickedFile[];
  onRemove: (key: string) => void;
  className?: string;
}) {
  const { t } = useTranslation();
  if (files.length === 0) return null;
  return (
    <ul className={`flex gap-2 overflow-x-auto pt-2.5 pe-2.5 ${className ?? ""}`}>
      {files.map(({ key, file, preview }) => (
        <li key={key} data-picked={file.name} className="relative shrink-0 animate-pop">
          {preview ? (
            <img src={preview} alt={file.name} className="size-16 rounded-xl object-cover" />
          ) : (
            <FileCard file={file} />
          )}
          <button
            type="button"
            onClick={() => onRemove(key)}
            aria-label={t("files.sent.remove", { name: file.name })}
            title={t("files.sent.remove", { name: file.name })}
            className="absolute -top-1.5 -end-1.5 grid size-5.5 place-items-center rounded-full bg-ink text-bg ring-2 ring-elevated after:absolute after:-inset-2.5"
          >
            <X aria-hidden className="size-3" />
          </button>
        </li>
      ))}
    </ul>
  );
}
