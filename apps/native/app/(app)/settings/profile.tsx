import { PERSON_NAME_MAX, useProfileName, useProfilePicture } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Landing } from "@helpovi/ui-native/components/arrival";
import { Button } from "@helpovi/ui-native/components/button";
import { Field } from "@helpovi/ui-native/components/field";
import { Card, ListGroup, Row, Tile } from "@helpovi/ui-native/components/list";
import { Switch } from "@helpovi/ui-native/components/switch";
import { ListFilter, LogOut } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";

import { PersonMark } from "@/components/marks";
import { askAs } from "@/components/security/queries";
import { LanguageChoice, ThemeChoice } from "@/components/settings/look";
import { PictureChoice } from "@/components/settings/picture-choice";
import { SettingsPage } from "@/components/settings/settings-page";
import { TimeZoneChoice } from "@/components/settings/time-zone";
import { MenuEditor } from "@/components/shell/menu-editor";
import { useShell } from "@/components/shell/shell-context";
import { SpeechLanguageChoice } from "@/components/voice/speech-language";
import { SpeechWordsRow } from "@/components/voice/speech-words";
import { go } from "@/lib/go";
import { useSession } from "@/lib/session";

/**
 * The signed-in person's account: their picture and name as everyone in the company sees them, how
 * Helpovi looks to them, and signing out.
 */
export default function ProfileScreen() {
  const { t } = useTranslation();
  const { person } = useSession();
  const [arranging, setArranging] = useState(false);
  return (
    <SettingsPage title={t("settings.account.title")} intro={t("settings.account.intro")}>
      <ProfilePicture />
      {/* Keyed, so the field starts from a name saved elsewhere. */}
      <Landing key={person.name} mark="settings-name" card>
        <ProfileName name={person.name} />
      </Landing>
      <ListGroup>
        <Row title={t("settings.profile.email")} detail={person.email} />
      </ListGroup>
      <ListGroup title={t("settings.appearance.title")} footer={t("settings.appearance.note")}>
        <Row
          testID="settings-theme"
          title={t("settings.appearance.theme")}
          trailing={<ThemeChoice />}
        />
        <Row
          testID="settings-text-size"
          title={t("settings.appearance.textSize")}
          subtitle={t("phone.settings.textSize")}
        />
        <Landing mark="settings-language">
          <LanguageChoice />
        </Landing>
        <Landing mark="settings-time-zone">
          <TimeZoneChoice />
        </Landing>
        <Row
          testID="edit-menu"
          leading={<Tile icon={ListFilter} />}
          title={t("menuEditor.title")}
          opens
          onPress={() => setArranging(true)}
        />
      </ListGroup>
      <ChatChoices />
      <ListGroup title={t("voice.title")} footer={t("voice.language.note")}>
        <Landing mark="settings-speech-language">
          <SpeechLanguageChoice />
        </Landing>
        <SpeechWordsRow />
      </ListGroup>
      <ListGroup>
        <Row
          testID="settings-writing"
          title={t("readyJobs.style.title")}
          subtitle={t("readyJobs.style.row")}
          opens
          onPress={() => go("/settings/writing")}
        />
        <Row
          testID="settings-mail"
          title={t("mail.my.title")}
          subtitle={t("mail.my.row")}
          opens
          onPress={() => go("/settings/mail")}
        />
      </ListGroup>
      <SignOut />
      {arranging ? <MenuEditor onClose={() => setArranging(false)} /> : null}
    </SettingsPage>
  );
}

/** How a chat shows a Bot's work: its steps while it works, the lookout's notes and suggestions. */
function ChatChoices() {
  const { t } = useTranslation();
  const { appearance, update } = useShell().appearance;
  return (
    <ListGroup title={t("settings.chat.title")}>
      <Row
        title={t("settings.chat.steps")}
        subtitle={t("settings.chat.stepsNote")}
        trailing={
          <Switch
            testID="settings-steps-open"
            checked={appearance.stepsOpen}
            label={t("settings.chat.steps")}
            onCheckedChange={(stepsOpen) => update({ stepsOpen })}
          />
        }
      />
      <Row
        title={t("settings.chat.lookout")}
        subtitle={t("settings.chat.lookoutNote")}
        trailing={
          <Switch
            testID="settings-lookout"
            checked={appearance.lookout}
            label={t("settings.chat.lookout")}
            onCheckedChange={(lookout) => update({ lookout })}
          />
        }
      />
      <Row
        title={t("settings.chat.suggest")}
        subtitle={t("settings.chat.suggestNote")}
        trailing={
          <Switch
            testID="settings-suggest-next"
            checked={appearance.suggestNext}
            label={t("settings.chat.suggest")}
            onCheckedChange={(suggestNext) => update({ suggestNext })}
          />
        }
      />
    </ListGroup>
  );
}

function SignOut() {
  const { t } = useTranslation();
  const { signOut } = useSession();
  const [busy, setBusy] = useState(false);
  return (
    <ListGroup>
      <Row
        testID="settings-sign-out"
        leading={<Tile icon={LogOut} />}
        title={busy ? t("settings.signingOut") : t("settings.signOut")}
        danger
        disabled={busy}
        onPress={() => {
          setBusy(true);
          void signOut();
        }}
      />
    </ListGroup>
  );
}

function ProfilePicture() {
  const { t } = useTranslation();
  const { person, picture, reread } = useSession();
  // The session reads the person again on its own; nothing here waits for it.
  const { shown, saving, failed, pick } = useProfilePicture(picture, async () => reread());
  return (
    <PictureChoice
      label={t("settings.profile.picture")}
      action="profile-picture"
      fit="cover"
      chosen={shown !== null}
      saving={saving}
      failed={failed}
      note={t("settings.profile.pictureNote")}
      onPick={pick}
      mark={<PersonMark name={person.name || person.email} picture={shown} size={64} />}
    />
  );
}

function ProfileName({ name }: { name: string }) {
  const { t } = useTranslation();
  const { workspace, reread } = useSession();
  const form = useProfileName(name, async (next) => {
    await askAs(workspace, "/update-user", { name: next });
    reread();
  });
  return (
    <Card>
      <View className="gap-3 p-3">
        <Field
          testID="profile-name"
          label={t("settings.profile.name")}
          hint={t("settings.profile.nameHint")}
          error={form.error ?? undefined}
          autoComplete="name"
          textContentType="name"
          maxLength={PERSON_NAME_MAX}
          value={form.draft}
          onChangeText={form.setDraft}
          onSubmitEditing={form.submit}
          returnKeyType="done"
        />
        <Button
          testID="profile-save"
          variant="primary"
          size="lg"
          disabled={!form.ready}
          busy={form.busy}
          onPress={form.submit}
        >
          {t("settings.profile.save")}
        </Button>
      </View>
    </Card>
  );
}
