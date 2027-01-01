import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { Notice } from "@helpovi/ui-native/components/states";
import { PencilLine, TriangleAlert } from "lucide-react-native";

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
      icon={clash ? TriangleAlert : PencilLine}
      {...(clash ? { tone: "warning" as const } : {})}
      action={
        <Button testID="discard-kept" size="sm" onPress={onDiscard}>
          {t("board.kept.discard")}
        </Button>
      }
    >
      {t(clash ? "board.kept.clash" : "board.kept.line")}
    </Notice>
  );
}
