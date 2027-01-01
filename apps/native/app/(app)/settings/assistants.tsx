import type { ConnectedAssistant } from "@helpovi/api/schemas/assistants";
import { useAccessStatus, useAssistantLine, useAssistants } from "@helpovi/core/queries";
import { addressForAssistants } from "@helpovi/core/server-address";
import { useTranslation } from "@helpovi/i18n";
import { Button, IconButton } from "@helpovi/ui-native/components/button";
import { ListGroup, Row, Tile } from "@helpovi/ui-native/components/list";
import { Loaded, Notice } from "@helpovi/ui-native/components/states";
import { Text } from "@helpovi/ui-native/components/text";
import { Cable, Check, Copy, Globe, Link2 } from "lucide-react-native";
import { View } from "react-native";

import { useCopy } from "@/components/chat/use-copy";
import { useRosterWords } from "@/components/roster/words";
import { NoteRow } from "@/components/settings/server-parts";
import { SettingsPage } from "@/components/settings/settings-page";
import { go } from "@/lib/go";
import { useSession } from "@/lib/session";

/**
 * The outside assistants that work in Helpovi as this person: the address to give one, how to
 * connect it, and the connected ones, each ended with one press.
 */
export default function AssistantsScreen() {
  const { t } = useTranslation();
  const { list, disconnect } = useAssistants();
  return (
    <SettingsPage title={t("assistants.title")} intro={t("assistants.intro")}>
      <Loaded query={list} failed={t("assistants.loadFailed")}>
        {({ addresses, assistants }) => (
          <>
            <AddressSection addresses={addresses} />
            <ListGroup title={t("assistants.steps.title")}>
              <NoteRow title={t("assistants.steps.chatgptTitle")}>
                {t("assistants.steps.chatgpt")}
              </NoteRow>
              <NoteRow title={t("assistants.steps.othersTitle")}>
                {t("assistants.steps.others")}
              </NoteRow>
            </ListGroup>
            <ConnectedSection assistants={assistants} disconnect={disconnect} />
          </>
        )}
      </Loaded>
    </SettingsPage>
  );
}

/** The address to give an assistant: one the internet reaches, else this workspace's own. */
function AddressSection({ addresses }: { addresses: readonly string[] }) {
  const { t } = useTranslation();
  const { owner } = useAccessStatus();
  const { workspace } = useSession();
  const { copied, copy } = useCopy(t("common.copyFailed"));
  const { address, outside } = addressForAssistants(workspace.origin, addresses);
  return (
    <View className="gap-2">
      {address ? (
        <ListGroup title={t("assistants.address.title")} footer={t("assistants.address.footer")}>
          <Row
            testID="assistant-address"
            leading={<Tile icon={Link2} />}
            title={t("assistants.address.row")}
            subtitle={address}
            trailing={
              <IconButton
                testID="copy-assistant-address"
                icon={copied ? Check : Copy}
                label={t(copied ? "assistants.address.copied" : "assistants.address.copy")}
                onPress={() => void copy(address)}
              />
            }
          />
        </ListGroup>
      ) : null}
      {outside ? null : (
        <View testID="assistant-no-address">
          <Notice
            tone="warning"
            icon={Globe}
            action={
              owner ? (
                <Button size="sm" onPress={() => go("/settings/remote-access")}>
                  {t("assistants.address.setUp")}
                </Button>
              ) : undefined
            }
          >
            {owner
              ? t("assistants.address.localOnly")
              : `${t("assistants.address.localOnly")} ${t("assistants.address.askOwner")}`}
          </Notice>
        </View>
      )}
    </View>
  );
}

function ConnectedSection({
  assistants,
  disconnect,
}: {
  assistants: ConnectedAssistant[];
  disconnect: ReturnType<typeof useAssistants>["disconnect"];
}) {
  const { t } = useTranslation();
  const lineOf = useAssistantLine(useRosterWords().time);
  if (assistants.length === 0)
    return (
      <ListGroup title={t("assistants.connected.title")}>
        <Row testID="assistants-empty" title={t("assistants.connected.empty")} />
      </ListGroup>
    );
  return (
    <View className="gap-2">
      <ListGroup title={t("assistants.connected.title")} footer={t("assistants.connected.footer")}>
        {assistants.map((assistant) => (
          <Row
            key={assistant.clientId}
            leading={<Tile icon={Cable} />}
            title={assistant.name}
            subtitle={lineOf(assistant)}
            trailing={
              <Button
                testID="disconnect-assistant"
                size="sm"
                accessibilityLabel={`${t("assistants.connected.disconnect")} ${assistant.name}`}
                disabled={disconnect.isPending}
                onPress={() => disconnect.mutate({ clientId: assistant.clientId })}
              >
                {t("assistants.connected.disconnect")}
              </Button>
            }
          />
        ))}
      </ListGroup>
      {disconnect.isError ? (
        <Text size="footnote" tone="danger" accessibilityRole="alert" className="px-1">
          {t("assistants.connected.disconnectFailed")}
        </Text>
      ) : null}
    </View>
  );
}
