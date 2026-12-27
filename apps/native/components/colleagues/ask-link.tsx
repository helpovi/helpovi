import { useColleagues, useSentRequests } from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { ListGroup, Row, Tile } from "@novogent/ui-native/components/list";
import { HandHelping } from "lucide-react-native";

import { go } from "@/lib/go";

/** The way to asking colleagues; not there while nobody else has an account. */
export function AskLink() {
  const { t } = useTranslation();
  const people = useColleagues().data?.people.length ?? 0;
  const open = (useSentRequests().data?.requests ?? []).filter(
    ({ withdrawn, due }) => !withdrawn && due > Date.now(),
  ).length;
  if (people === 0) return null;
  return (
    <ListGroup>
      <Row
        testID="for-you-ask-colleagues"
        leading={<Tile icon={HandHelping} />}
        title={t("colleagues.title")}
        detail={open > 0 ? String(open) : undefined}
        opens
        onPress={() => go("/colleagues")}
      />
    </ListGroup>
  );
}
