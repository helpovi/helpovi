import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui/components/button";

import { Notice } from "@/components/states";

/**
 * Says that a form opened on what was filled in earlier and not sent, with the way to drop it.
 * `clash` says that somebody else changed the same part meanwhile.
 */
export function KeptWords({
  onDiscard,
  clash = false,
}: {
  onDiscard: () => void;
  clash?: boolean;
}) {
  const { t } = useTranslation();
  return (
    <Notice
      role="status"
      tone={clash ? "warning" : undefined}
      data-kept
      action={
        <Button size="sm" variant="accent" data-action="discard-kept" onClick={onDiscard}>
          {t("board.kept.discard")}
        </Button>
      }
    >
      {t(clash ? "board.kept.clash" : "board.kept.line")}
    </Notice>
  );
}
