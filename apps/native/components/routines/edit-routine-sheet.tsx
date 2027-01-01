import type { Routine } from "@helpovi/api/schemas/routines";
import { looksAtApp } from "@helpovi/core";
import { useEditRoutine } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui-native/components/button";
import { Field } from "@helpovi/ui-native/components/field";
import { Sheet } from "@helpovi/ui-native/components/sheet";
import { View } from "react-native";

import { KeptWords } from "@/components/kept-words";

import { CheckField, FooterNote } from "./controls";
import { WhenFields } from "./when-fields";

/** Changes a routine's name, instructions, schedule or extra channels. */
export function EditRoutineSheet({
  routine,
  botName,
  open,
  onOpenChange,
}: {
  routine: Routine;
  botName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useTranslation();
  const form = useEditRoutine({ routine, botName, open, onSaved: () => onOpenChange(false) });
  const { draft, setDraft, problem } = form;
  return (
    <Sheet
      open={open}
      onClose={() => onOpenChange(false)}
      title={t("routines.detail.editTitle")}
      footer={
        <View>
          <FooterNote failure={form.failure} note={form.footnote} />
          <Button
            testID="save-routine"
            variant="primary"
            size="lg"
            disabled={Boolean(problem)}
            busy={form.pending}
            onPress={form.submit}
          >
            {form.pending ? t("routines.form.saving") : t("routines.form.save")}
          </Button>
        </View>
      }
    >
      <View className="gap-6 px-5">
        {form.found || form.clash ? (
          <KeptWords clash={form.clash} onDiscard={form.discard} />
        ) : null}
        <Field
          testID="routine-name"
          label={t("routines.form.name")}
          value={form.name}
          onChangeText={form.setName}
          maxLength={80}
          autoComplete="off"
        />
        <Field
          testID="routine-what"
          label={t("routines.form.what", { name: botName })}
          value={draft.instruction}
          onChangeText={(instruction) => setDraft({ ...draft, instruction })}
          maxLength={8000}
          multiline
        />
        <WhenFields
          draft={draft}
          onChange={setDraft}
          routine={routine}
          kinds={form.kinds}
          keepText={form.keepText}
          botId={routine.botId}
          botName={botName}
          owner={form.owner}
          channels={form.channels}
          groups={form.groups}
          review={form.review}
          problem={problem}
        />
        {form.owner && !looksAtApp(draft) ? (
          <CheckField
            value={draft.check}
            onChange={(check) => setDraft({ ...draft, check })}
            botName={botName}
            changed={routine.check?.changed}
          />
        ) : null}
      </View>
    </Sheet>
  );
}
