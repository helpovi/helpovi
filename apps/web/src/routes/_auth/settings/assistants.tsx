import type { ConnectedAssistant } from "@helpovi/api/schemas/assistants";
import { useAccessStatus } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button, buttonVariants, IconButton } from "@helpovi/ui/components/button";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Cable, Check, Copy, Globe, Link2 } from "lucide-react";

import { useCopy } from "@/components/chat/use-copy";
import { useRosterWords } from "@/components/roster/words";
import { ListGroup, NoteRow, Row, Tile } from "@/components/settings/list";
import { SettingsPage } from "@/components/settings/settings-page";
import { Loaded, Notice } from "@/components/states";
import { SERVER_URL } from "@/lib/server-url";
import { orpc } from "@/utils/orpc";

export const Route = createFileRoute("/_auth/settings/assistants")({
  component: AssistantsScreen,
});

const reachable = (address: string) => address.startsWith("https://");

/** The address to give an assistant: the one of the page being read, else one the internet reaches. */
const addressOf = (addresses: readonly string[]): string | null =>
  addresses.find((address) => reachable(address) && address.startsWith(`${SERVER_URL}/`)) ??
  addresses.find(reachable) ??
  addresses.find((address) => address.startsWith(`${SERVER_URL}/`)) ??
  addresses[0] ??
  null;

/**
 * The outside assistants that work in Helpovi as this person: the address to give one, how to
 * connect it, and the connected ones, each ended with one press.
 */
function AssistantsScreen() {
  const { t } = useTranslation();
  const list = useQuery(orpc.assistants.list.queryOptions());
  return (
    <SettingsPage title={t("assistants.title")} intro={t("assistants.intro")}>
      <Loaded query={list} failed={t("assistants.loadFailed")}>
        {({ addresses, assistants }) => (
          <>
            <AddressSection address={addressOf(addresses)} />
            <ListGroup title={t("assistants.steps.title")}>
              <NoteRow title={t("assistants.steps.chatgptTitle")}>
                {t("assistants.steps.chatgpt")}
              </NoteRow>
              <NoteRow title={t("assistants.steps.othersTitle")}>
                {t("assistants.steps.others")}
              </NoteRow>
            </ListGroup>
            <ConnectedSection assistants={assistants} />
          </>
        )}
      </Loaded>
    </SettingsPage>
  );
}

function AddressSection({ address }: { address: string | null }) {
  const { t } = useTranslation();
  const { owner } = useAccessStatus();
  const { copied, copy } = useCopy(t("common.copyFailed"));
  const outside = address !== null && reachable(address);
  return (
    <div className="space-y-2">
      {address ? (
        <ListGroup title={t("assistants.address.title")} footer={t("assistants.address.footer")}>
          <Row
            id="assistant-address"
            icon={
              <Tile>
                <Link2 />
              </Tile>
            }
            title={t("assistants.address.row")}
            wrap
            subtitle={
              <span data-address className="[overflow-wrap:anywhere] select-all">
                {address}
              </span>
            }
            trailing={
              <IconButton
                name="copy-address"
                label={copied ? t("assistants.address.copied") : t("assistants.address.copy")}
                size="md"
                onClick={() => void copy(address)}
              >
                {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
              </IconButton>
            }
          />
        </ListGroup>
      ) : null}
      {outside ? null : (
        <Notice
          id="assistant-no-address"
          tone="warning"
          icon={<Globe />}
          action={
            owner ? (
              <Link to="/settings/remote-access" className={buttonVariants({ size: "sm" })}>
                {t("assistants.address.setUp")}
              </Link>
            ) : null
          }
        >
          {t("assistants.address.localOnly")}
          {owner ? null : <> {t("assistants.address.askOwner")}</>}
        </Notice>
      )}
    </div>
  );
}

function ConnectedSection({ assistants }: { assistants: ConnectedAssistant[] }) {
  const { t } = useTranslation();
  const words = useRosterWords();
  const queryClient = useQueryClient();
  const disconnect = useMutation(
    orpc.assistants.disconnect.mutationOptions({
      onSettled: () => queryClient.invalidateQueries({ queryKey: orpc.assistants.list.key() }),
    }),
  );
  const now = Date.now();
  if (assistants.length === 0) {
    return (
      <ListGroup title={t("assistants.connected.title")}>
        <Row
          id="assistants-empty"
          title={<span className="text-ink-2">{t("assistants.connected.empty")}</span>}
          wrap
        />
      </ListGroup>
    );
  }
  return (
    <div className="space-y-2">
      <ListGroup title={t("assistants.connected.title")} footer={t("assistants.connected.footer")}>
        {assistants.map((assistant) => {
          const used =
            assistant.lastUsedAt === null
              ? t("assistants.connected.neverUsed")
              : t("assistants.connected.lastUsed", { time: words.time(assistant.lastUsedAt, now) });
          return (
            <Row
              key={assistant.clientId}
              icon={
                <Tile>
                  <Cable />
                </Tile>
              }
              title={assistant.name}
              subtitle={
                assistant.host
                  ? t("assistants.connected.where", { host: assistant.host, used })
                  : used
              }
              trailing={
                <Button
                  size="sm"
                  data-action="disconnect-assistant"
                  disabled={disconnect.isPending}
                  onClick={() => disconnect.mutate({ clientId: assistant.clientId })}
                >
                  {t("assistants.connected.disconnect")}
                  <span className="sr-only"> {assistant.name}</span>
                </Button>
              }
            />
          );
        })}
      </ListGroup>
      {disconnect.isError ? (
        <p role="alert" className="px-1 text-footnote text-danger">
          {t("assistants.connected.disconnectFailed")}
        </p>
      ) : null}
    </div>
  );
}
