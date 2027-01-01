import { useBotPasswords } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { Icon } from "@helpovi/ui-native/components/icon";
import { EmptyState, ListSkeleton, LoadError, Notice } from "@helpovi/ui-native/components/states";
import { Text } from "@helpovi/ui-native/components/text";
import { useNavigation } from "expo-router";
import { FileUp, Info, Plus, ShieldCheck, TriangleAlert } from "lucide-react-native";
import { View } from "react-native";

import { BotFace } from "@/components/bot-face";
import { BotSubpage, useBotOf } from "@/components/connections/bot-subpage";
import { useShell } from "@/components/shell/shell-context";
import { back, go, swap } from "@/lib/go";

import { AddPasswordForm } from "./add-form";
import { BotKeys } from "./keys";
import { LoginFile } from "./login-file";
import { PasswordList } from "./password-list";
import { BotSignIns } from "./sign-ins";
import { PasswordSources } from "./sources";

/** What a Bot signs in and pays with, the keys it holds, and with `add` the way to new ones. */
export function PasswordsScreen({ botId, add }: { botId: string; add: "one" | "file" | null }) {
  const { t } = useTranslation();
  const { name, others } = useBotOf(botId);
  const { roster } = useShell();
  const managed = new Set(roster.rows.filter((row) => row.can.manage).map((row) => row.id));
  const home = `/bots/${botId}/passwords` as const;
  const navigation = useNavigation();
  const passwords = useBotPasswords({
    botId,
    name,
    others,
    // The person may have left while it was being saved.
    onSaved: () => {
      if (navigation.isFocused()) back(home);
    },
  });
  const { overview, failure } = passwords;

  const body = () => {
    if (overview.isPending) return <ListSkeleton rows={3} />;
    if (overview.isError)
      return (
        <LoadError
          art={<BotFace botId={botId} size={48} state="offline" />}
          message={t("passwords.loadError")}
          onRetry={() => void overview.refetch()}
        />
      );
    if (!overview.data.available) return <Notice icon={Info}>{t("passwords.unavailable")}</Notice>;
    const { items, sources } = overview.data;

    if (add === "file")
      return <LoginFile botId={botId} name={name} items={items} onClose={() => back(home)} />;
    if (add === "one")
      return (
        <>
          <View className="items-start">
            <Button
              testID="logins-from-file"
              icon={FileUp}
              onPress={() => swap(`${home}?add=file`)}
            >
              {t("passwords.file.open")}
            </Button>
          </View>
          <AddPasswordForm
            name={name}
            others={others.filter((bot) => managed.has(bot.id))}
            saving={passwords.saving}
            onSave={passwords.save}
            onCancel={() => back(home)}
          />
          {failure ? (
            <Notice tone="danger" icon={TriangleAlert}>
              {failure}
            </Notice>
          ) : null}
        </>
      );

    return (
      <>
        <Button
          testID="password-add"
          variant="primary"
          size="lg"
          icon={Plus}
          onPress={() => go(`${home}?add=true`)}
        >
          {t("passwords.add")}
        </Button>
        {items.length === 0 ? (
          <EmptyState title={t("passwords.empty", { name })} />
        ) : (
          <PasswordList
            items={items}
            sourceNames={Object.fromEntries(sources.map((s) => [s.name, s.displayName]))}
            removing={passwords.removing}
            onRemove={passwords.remove}
          />
        )}
        <PasswordSources
          name={name}
          sources={roster.owner ? sources : []}
          busy={passwords.busySource}
          onEnable={passwords.enableSource}
          onLock={passwords.lockSource}
          onUnlock={passwords.unlockSource}
        />
      </>
    );
  };

  return (
    <BotSubpage
      botId={botId}
      title={
        add === "file"
          ? t("passwords.file.title", { name })
          : add
            ? t("passwords.form.title", { name })
            : t("passwords.title")
      }
      intro={add === "file" ? undefined : t("passwords.intro", { name })}
      home={add ? home : undefined}
    >
      <View accessible className="flex-row items-start gap-2 px-1">
        <Icon icon={ShieldCheck} size={16} tone="success" />
        <Text size="footnote" tone="ink-2" className="flex-1">
          {t("passwords.privacy", { name })}
        </Text>
      </View>
      {body()}
      {add ? null : (
        <>
          <BotSignIns botId={botId} name={name} />
          <BotKeys botId={botId} name={name} />
        </>
      )}
    </BotSubpage>
  );
}
