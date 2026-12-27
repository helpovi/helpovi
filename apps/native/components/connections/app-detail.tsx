import type { HostedAccount, HostedApp } from "@novogent/api/schemas/hosted-apps";
import { START_APPS } from "@novogent/api/schemas/routine-starts";
import {
  useHostedApp,
  useHostedTools,
  useLearningOffer,
  useOwnMailboxes,
} from "@novogent/core/queries";
import { useTranslation } from "@novogent/i18n";
import { Button } from "@novogent/ui-native/components/button";
import { Card, ListGroup, Row } from "@novogent/ui-native/components/list";
import { ListSkeleton, LoadError, Notice } from "@novogent/ui-native/components/states";
import { Text } from "@novogent/ui-native/components/text";
import { Info, Lock, TriangleAlert, Wrench } from "lucide-react-native";
import { type ReactNode, useState } from "react";
import { View } from "react-native";

import { go } from "@/lib/go";

import { ConnectionMark } from "./connection-mark";
import { TextField } from "./fields";
import { OwnMailbox, type OwnMailboxWish } from "./own-mailbox";
import { type AccountRemoval, RemoveAccount } from "./remove-account";
import { useSignInEnds, useSignInWindow } from "./sign-in-window";

/** One everyday app: who holds its data, its sign-in, its accounts and what a Bot can do with it. */
export function AppDetail({
  botId,
  name,
  app,
  accounts,
  canChange,
  direct,
}: {
  botId: string;
  name: string;
  app: HostedApp;
  accounts: HostedAccount[];
  /** Whether the person connects services; without it they connect their own mailbox alone. */
  canChange: boolean;
  /** Whether Novogent also connects this service straight to its maker, for one Bot. */
  direct: boolean;
}) {
  const { t } = useTranslation();
  const home = `/bots/${botId}/connections` as const;
  const page = useHostedApp({
    botId,
    app,
    accounts,
    openWindow: useSignInWindow(`${home}?app=${encodeURIComponent(app.slug)}`),
  });
  // The service ends on Hermes's own page, so the browser is taken away once the end is read here.
  useSignInEnds(page.attempt?.phase === "waiting");
  const connected = accounts.some((account) => account.state !== "waiting");
  const mail = app.slug === START_APPS.mail;
  const own = useOwnMailboxes(mail && !canChange);
  const [wish, setWish] = useState<OwnMailboxWish | null>(null);
  const removalOf = (account: HostedAccount): AccountRemoval | null =>
    canChange ? page : own.has(account) ? own : null;

  return (
    <>
      <View className="flex-row items-center gap-4 px-1">
        <ConnectionMark name={app.name} size={64} />
        <View className="flex-1 gap-0.5">
          <Text size="title" accessibilityRole="header">
            {app.name}
          </Text>
          <Text size="subhead" tone="ink-2">
            {app.description}
          </Text>
        </View>
      </View>

      <Notice icon={Info}>{t("connections.apps.partner", { app: app.name })}</Notice>

      <SignInState app={app} page={page} />

      {accounts.length > 0 ? (
        <ListGroup
          title={t("connections.apps.accounts")}
          footer={t("connections.apps.sharing", { bots: page.sharing })}
        >
          {accounts.map((account) => (
            <Account
              key={account.id}
              account={account}
              page={page}
              canChange={canChange}
              removal={removalOf(account)}
              onSignInAgain={() =>
                canChange ? page.signInAgain(account) : setWish({ again: account })
              }
            />
          ))}
        </ListGroup>
      ) : null}

      <LearnOffer botId={botId} enabled={mail && connected} />

      {!canChange ? (
        mail ? (
          <OwnMailbox name={name} page={page} wish={wish} onWish={setWish} />
        ) : (
          <Notice icon={Lock}>{t("botPage.notGiven.change")}</Notice>
        )
      ) : page.busy ? null : connected ? (
        <Another page={page} />
      ) : (
        <Button testID="app-sign-in" variant="primary" size="lg" onPress={page.signIn}>
          {page.signInLabel}
        </Button>
      )}

      {canChange ? <Tools botId={botId} app={app} known={connected} /> : null}

      {canChange && direct ? (
        <View className="items-start gap-2 px-1">
          <Text size="footnote" tone="ink-2">
            {t("connections.apps.direct", { app: app.name, name })}
          </Text>
          <Button
            size="sm"
            onPress={() => go(`${home}?connection=${encodeURIComponent(app.slug)}`)}
          >
            {t("connections.apps.directOpen")}
          </Button>
        </View>
      ) : null}
    </>
  );
}

/** Asks once, beside the reader's own mailbox, whether Bots may learn from it how they answer. */
function LearnOffer({ botId, enabled }: { botId: string; enabled: boolean }) {
  const { t } = useTranslation();
  const offer = useLearningOffer(botId, enabled);
  if (!offer) return null;
  return (
    <Card className="gap-3 p-4">
      <View className="gap-1">
        <Text strong accessibilityRole="header">
          {t("readyJobs.style.offer.title")}
        </Text>
        <Text size="subhead" tone="ink-2">
          {t("readyJobs.style.offer.text")}
        </Text>
      </View>
      <View className="flex-row flex-wrap gap-2">
        <Button testID="learn-offer" variant="primary" onPress={() => go("/settings/writing")}>
          {t("readyJobs.style.offer.open")}
        </Button>
        <Button variant="quiet" busy={offer.declining} onPress={offer.decline}>
          {t("readyJobs.style.offer.notNow")}
        </Button>
      </View>
    </Card>
  );
}

type AppPage = ReturnType<typeof useHostedApp>;

/** How the sign-in started here goes, announced as it changes. */
function SignInState({ app, page }: { app: HostedApp; page: AppPage }) {
  const { t } = useTranslation();
  const { attempt } = page;
  const box = (words: string, actions?: ReactNode) => (
    <View className="gap-3 rounded-xl bg-accent-soft p-4">
      <Text size="subhead" accessibilityLiveRegion="polite">
        {words}
      </Text>
      {actions ? <View className="flex-row flex-wrap gap-2">{actions}</View> : null}
    </View>
  );
  const cancel = <Button onPress={page.cancel}>{t("connections.detail.cancel")}</Button>;
  switch (attempt?.phase) {
    case undefined:
      return null;
    case "starting":
      return box(t("connections.apps.asking"));
    case "waiting":
      return attempt.url
        ? box(
            t("connections.apps.waiting"),
            <>
              <Button testID="sign-in-open" variant="primary" onPress={page.reopen}>
                {t("connections.detail.openAgain")}
              </Button>
              {cancel}
            </>,
          )
        : box(t("connections.apps.asking"), cancel);
    case "blocked":
      return box(
        t("connections.detail.blocked"),
        <>
          <Button testID="sign-in-open" variant="primary" onPress={page.reopen}>
            {t("connections.detail.openSignIn")}
          </Button>
          {cancel}
        </>,
      );
    case "unknown":
      return box(
        t("connections.apps.unknown"),
        <>
          <Button variant="primary" busy={attempt.checking} onPress={page.checkAgain}>
            {t("connections.apps.checkAgain")}
          </Button>
          <Button onPress={page.clear}>{t("connections.apps.close")}</Button>
        </>,
      );
    case "connected":
      return box(t("connections.apps.done", { app: app.name }));
    case "cancelled":
      return box(t("connections.apps.cancelled"));
    case "failed":
      return (
        <Notice tone="danger" icon={TriangleAlert}>
          {t("connections.apps.failed")}
        </Notice>
      );
    case "refused":
      return (
        <Notice tone="danger" icon={TriangleAlert}>
          {page.refused(attempt.reason)}
        </Notice>
      );
  }
}

/** One account with its rename for an owner, and its new sign-in and removal for whose it is too. */
function Account({
  account,
  page,
  canChange,
  removal,
  onSignInAgain,
}: {
  account: HostedAccount;
  page: AppPage;
  canChange: boolean;
  /** Null for an account the person has no say in. */
  removal: AccountRemoval | null;
  onSignInAgain: () => void;
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState<"rename" | "remove" | null>(null);
  const [text, setText] = useState("");
  const shown = page.nameOf(account);
  const about = page.aboutOf(account);
  const close = () => {
    setOpen(null);
    page.clearRename();
  };
  const save = async () => {
    if (await page.rename(account, text)) close();
  };

  return (
    <View className="gap-2 px-4 py-3">
      <Text strong selectable>
        {shown}
      </Text>
      {about ? (
        <Text size="footnote" tone={account.state === "active" ? "ink-2" : "warning"}>
          {about}
        </Text>
      ) : null}
      {!removal ? null : open === "rename" ? (
        <View className="gap-3 pt-1">
          <TextField
            id={`rename-${account.id}`}
            label={t("connections.apps.name")}
            hint={t("connections.apps.nameHint")}
            error={page.renameProblem}
            value={text}
            onChange={setText}
            maxLength={32}
            autoComplete="off"
            autoFocus
            onSubmitEditing={() => void save()}
          />
          <View className="flex-row flex-wrap gap-2">
            <Button variant="primary" busy={page.renaming} onPress={() => void save()}>
              {t("connections.apps.save")}
            </Button>
            <Button onPress={close}>{t("connections.detail.cancel")}</Button>
          </View>
        </View>
      ) : open === "remove" ? (
        <RemoveAccount account={account} removal={removal} close={close} />
      ) : (
        <View className="flex-row flex-wrap gap-2">
          {account.state === "ended" ? (
            <Button size="sm" disabled={page.busy} onPress={onSignInAgain}>
              {t("connections.detail.signInAgain")}
            </Button>
          ) : null}
          {canChange && account.state === "active" ? (
            <Button
              size="sm"
              accessibilityLabel={t("connections.apps.renameAccount", { account: shown })}
              onPress={() => {
                setText(account.name ?? "");
                setOpen("rename");
              }}
            >
              {t("connections.apps.rename")}
            </Button>
          ) : null}
          <Button
            size="sm"
            variant="quietDanger"
            accessibilityLabel={t("connections.apps.removeAccount", { account: shown })}
            onPress={() => setOpen("remove")}
          >
            {t("connections.apps.remove")}
          </Button>
        </View>
      )}
    </View>
  );
}

/** One more account of the app, under a name, because the Bots tell the accounts apart by it. */
function Another({ page }: { page: AppPage }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [problem, setProblem] = useState<string | null>(null);
  if (!open)
    return (
      <View className="items-start">
        <Button testID="app-another" onPress={() => setOpen(true)}>
          {t("connections.apps.another")}
        </Button>
      </View>
    );
  const signIn = () => setProblem(page.signInAs(text));
  return (
    <Card className="gap-3 p-4">
      <TextField
        id="app-account-name"
        label={t("connections.apps.name")}
        hint={t("connections.apps.nameHint")}
        error={problem}
        value={text}
        onChange={setText}
        maxLength={32}
        autoComplete="off"
        autoFocus
        onSubmitEditing={signIn}
      />
      <Button variant="primary" size="lg" onPress={signIn}>
        {page.signInLabel}
      </Button>
    </Card>
  );
}

/** What a Bot can do with the app, read at once when it is connected and else on a press. */
function Tools({ botId, app, known }: { botId: string; app: HostedApp; known: boolean }) {
  const { t } = useTranslation();
  const [asked, setAsked] = useState(false);
  const tools = useHostedTools(botId, app.slug, known || asked);
  const title = t("connections.apps.can");

  if (!known && !asked)
    return (
      <ListGroup title={title}>
        <Row
          testID="app-tools"
          title={t("connections.apps.showCan")}
          onPress={() => setAsked(true)}
        />
      </ListGroup>
    );
  if (tools.loading)
    return (
      <View className="gap-1.5">
        <Text size="footnote" tone="ink-2" accessibilityLiveRegion="polite" className="px-1">
          {t("connections.apps.asksCan", { app: app.name })}
        </Text>
        <ListSkeleton rows={4} />
      </View>
    );
  if (tools.failed || !tools.groups)
    return (
      <LoadError
        message={t("connections.apps.canFailed", { app: app.name })}
        onRetry={tools.retry}
      />
    );
  if (tools.groups.length === 0)
    return <Notice icon={Wrench}>{t("connections.apps.canNothing", { app: app.name })}</Notice>;
  return (
    <View className="gap-4">
      <Text strong accessibilityRole="header" className="px-1">
        {title}
      </Text>
      {tools.groups.map((group) => (
        <ListGroup
          key={group.does}
          title={t(`connections.apps.does.${group.does}`)}
          aside={String(group.tools.length)}
        >
          {group.tools.map((tool) => (
            <Row key={tool.name} title={tool.name} subtitle={tool.description || undefined} />
          ))}
        </ListGroup>
      ))}
    </View>
  );
}
