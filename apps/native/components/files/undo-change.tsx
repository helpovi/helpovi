import type { HeldVersions } from "@novogent/api/schemas/file-versions";
import { useUndoChange } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Undo2 } from "lucide-react-native";

import { VersionNote } from "./version-line";

/** One press back from what a Bot changed in a file or page, beside where a reply shows it. */
export function UndoChange({
  held,
  rowId,
  name,
}: {
  held: HeldVersions | undefined;
  /** The reply it stands under; left out where every drawing shows the file as it is now. */
  rowId?: number | null;
  name: string;
}) {
  const { t } = useTranslation();
  const change = useUndoChange(held, rowId);
  if (!change) return null;
  return (
    <Button
      testID="undo-change"
      variant="quiet"
      size="sm"
      icon={Undo2}
      accessibilityLabel={t("files.versions.undoNamed", { name })}
      busy={change.undoing}
      onPress={change.undo}
    >
      {t("files.undo")}
    </Button>
  );
}

/** Over an open file: that its Bot changed it, and one press to undo that. */
export function ChangedLine({ versions, rowId }: { versions: HeldVersions; rowId: number | null }) {
  const { t } = useTranslation();
  const change = useUndoChange(versions, rowId);
  if (!change) return null;
  return (
    <VersionNote
      kind="changed"
      actions={
        <Button testID="undo-change" size="sm" busy={change.undoing} onPress={change.undo}>
          {t("files.undo")}
        </Button>
      }
    >
      {t("files.versions.changed")}
    </VersionNote>
  );
}
