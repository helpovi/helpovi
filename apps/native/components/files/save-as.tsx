import type { SaveFormat } from "@novogent/api/schemas/documents";
import {
  type SavedText,
  useAccessStatus,
  useDocuments,
  useSaveDocument,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button, IconButton } from "@novogent/ui-native/components/button";
import { Menu, type MenuAction } from "@novogent/ui-native/components/select";
import { FileDown, FileText, Settings2 } from "lucide-react-native";
import { type ReactNode, useState } from "react";

import { DocumentsSetup } from "./documents-setup";
import { saveBlob, useShare } from "./shared";

const EXTENSION: Record<SaveFormat, string> = { docx: ".docx", pdf: ".pdf" };

/**
 * The menu rows that save a text as Word or PDF, and the set-up sheet one of them opens, to put
 * beside the menu. Null where there is nothing to offer: a format the server cannot
 * write shows only to an owner, as its set-up.
 */
export function useSaveAs(
  source: SavedText | null,
): { items: MenuAction[]; sheet: ReactNode; busy: boolean } | null {
  const { t } = useTranslation();
  const { owner } = useAccessStatus();
  const documents = useDocuments(source !== null);
  const share = useShare();
  const [format, setFormat] = useState<SaveFormat>("docx");
  const save = useSaveDocument((file) => {
    // An answer's file keeps its name only in some of the phone's forms.
    const name =
      file.name || `${source?.name.trim() || t("files.saveAs.label")}${EXTENSION[format]}`;
    share.mutate([{ name, save: saveBlob(async () => file) }]);
  });
  const [setup, setSetup] = useState(false);
  const state = documents.data;
  if (!source || !state) return null;
  const formats: SaveFormat[] = state.word ? (state.drawing ? ["docx", "pdf"] : ["docx"]) : [];
  const lacking = owner && formats.length < 2;
  if (formats.length === 0 && !lacking) return null;
  return {
    busy: save.isPending || share.isPending,
    items: [
      ...formats.map((each) => ({
        label: t(`files.saveAs.${each}`),
        icon: each === "docx" ? FileText : FileDown,
        disabled: save.isPending,
        onPress: () => {
          setFormat(each);
          save.mutate({ ...source, format: each });
        },
      })),
      ...(lacking
        ? [{ label: t("files.saveAs.setUp"), icon: Settings2, onPress: () => setSetup(true) }]
        : []),
    ],
    sheet: <DocumentsSetup open={setup} onOpenChange={setSetup} />,
  };
}

/** Saves a report, a result or a Markdown file as a Word or PDF file, through the share sheet. */
export function SaveAs({
  source,
  look = "button",
  size,
}: {
  /** Null for what is not a text, which offers nothing. */
  source: SavedText | null;
  look?: "button" | "icon";
  size?: "sm";
}) {
  const { t } = useTranslation();
  const saving = useSaveAs(source);
  const [open, setOpen] = useState(false);
  if (!saving) return null;
  const label = t("files.saveAs.label");
  return (
    <>
      {look === "icon" ? (
        <IconButton
          testID="save-as"
          icon={FileDown}
          label={label}
          disabled={saving.busy}
          onPress={() => setOpen(true)}
        />
      ) : (
        <Button
          testID="save-as"
          icon={FileDown}
          size={size}
          busy={saving.busy}
          onPress={() => setOpen(true)}
        >
          {label}
        </Button>
      )}
      <Menu open={open} onClose={() => setOpen(false)} title={label} actions={saving.items} />
      {saving.sheet}
    </>
  );
}
