import type { Bot } from "@helpovi/api/schemas/bots";
import {
  tomorrowMorning,
  useNewCard,
  useTakeFiles,
  useUnsaved,
  waitableCards,
} from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui/components/button";
import { Field, Input, Textarea } from "@helpovi/ui/components/field";
import { Select } from "@helpovi/ui/components/select";
import { Switch } from "@helpovi/ui/components/switch";
import { cn } from "@helpovi/ui/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { Paperclip, X } from "lucide-react";
import { useId, useRef, useState } from "react";

import { useBotOptions } from "@/components/bot-options";
import { Sheet } from "@/components/bot-page/sheet";
import { PickedFiles, usePickedFiles, type PickedFile } from "@/components/files/picked-files";
import { KeptWords } from "@/components/kept-words";
import { useWide } from "@/components/shell/browser";
import { orpc } from "@/utils/orpc";

import { CheckFields } from "./check";
import { AddWait, HandlingChoice, MomentFields, PriorityChoice } from "./plan-fields";

/**
 * A new task: what it is, what to do, its files, which Bot does it, how soon, after which tasks and
 * whether the Bot keeps going until it is done. A task for a Bot starts as soon as Hermes's
 * dispatcher hands it over; one with files waits until they are all there. The new task opens,
 * beside the board in the wide frame and as its own page on a phone. What was filled in, files
 * included, is there again at the next opening until the task is made or the person discards it.
 */
export function NewCardSheet({
  open,
  onOpenChange,
  bots,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  bots: Bot[];
}) {
  const { t } = useTranslation();
  const formId = useId();
  const navigate = useNavigate();
  const wide = useWide();
  const botOptions = useBotOptions(bots);
  const [dragging, setDragging] = useState(false);
  const picker = useRef<HTMLInputElement>(null);
  const keptFiles = useUnsaved<PickedFile[]>("new-card/files");
  const picked = usePickedFiles(keptFiles);
  const { form, change, found, missing, late, pending, submit, discard } = useNewCard({
    bots,
    picked,
    keptFiles: keptFiles[0] !== null,
    onCreated: (id) => {
      onOpenChange(false);
      void (wide
        ? navigate({ to: "/board", search: (prev) => ({ ...prev, card: id }) })
        : navigate({ to: "/board/$cardId", params: { cardId: id } }));
    },
  });
  const { title, body, botId, goalMode, check, priority, handling, moment, waits } = form;
  const takeFiles = useTakeFiles();
  const board = useQuery({ ...orpc.board.list.queryOptions(), meta: { ownErrorState: true } });
  const add = (files: File[]) => {
    const taken = takeFiles(files, picked.files.length);
    if (taken.length && !pending) picked.add(taken);
  };
  const except = new Set(waits.map(({ id }) => id));

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      title={t("board.newCard.title")}
      footer={
        <Button variant="primary" size="lg" type="submit" form={formId} busy={pending}>
          {t("board.newCard.create")}
        </Button>
      }
    >
      <form
        id={formId}
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
        className={cn("space-y-5 rounded-xl", dragging && "outline-2 outline-focus-ring")}
        noValidate
        onDragOver={(event) => {
          if (!event.dataTransfer.types.includes("Files")) return;
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
        }}
        onDrop={(event) => {
          if (!event.dataTransfer.types.includes("Files")) return;
          event.preventDefault();
          setDragging(false);
          add([...event.dataTransfer.files]);
        }}
      >
        {found ? <KeptWords onDiscard={discard} /> : null}
        <Field
          label={t("board.newCard.name")}
          error={missing ? t("board.newCard.nameRequired") : null}
        >
          {({ id, describedBy, invalid }) => (
            <Input
              id={id}
              name="title"
              value={title}
              maxLength={200}
              autoComplete="off"
              placeholder={t("board.newCard.namePlaceholder")}
              aria-describedby={describedBy}
              aria-invalid={invalid || undefined}
              onChange={(event) => change({ title: event.target.value })}
            />
          )}
        </Field>
        <div>
          <Field label={t("board.newCard.details")} hint={t("board.newCard.detailsHint")}>
            {({ id, describedBy }) => (
              <Textarea
                id={id}
                name="body"
                value={body}
                maxLength={10_000}
                rows={4}
                aria-describedby={describedBy}
                onChange={(event) => change({ body: event.target.value })}
              />
            )}
          </Field>
          <PickedFiles files={picked.files} onRemove={picked.remove} />
          <Button
            variant="quiet"
            data-action="add-files"
            disabled={pending}
            onClick={() => picker.current?.click()}
            icon={<Paperclip aria-hidden strokeWidth={1.8} />}
            className="mt-1.5"
          >
            {t(dragging ? "board.files.drop" : "board.files.add")}
          </Button>
          <input
            ref={picker}
            id="new-card-files"
            type="file"
            multiple
            hidden
            onChange={(event) => {
              add([...(event.target.files ?? [])]);
              event.target.value = "";
            }}
          />
        </div>
        <Field label={t("board.newCard.bot")}>
          {({ id, describedBy }) => (
            <Select
              id={id}
              name="bot"
              value={botId}
              aria-describedby={describedBy}
              options={[...botOptions, { value: "", label: t("board.newCard.nobody") }]}
              onValueChange={(next) => change({ botId: next })}
            />
          )}
        </Field>
        <div className="space-y-1.5">
          <p aria-hidden className="text-subhead font-medium">
            {t("board.handling.label")}
          </p>
          <HandlingChoice value={handling} onChange={(next) => change({ handling: next })} />
        </div>
        <CheckFields
          value={check}
          onChange={(next) => change({ check: next })}
          maker={botId}
          bots={bots}
        />
        <div className="space-y-1.5">
          <p aria-hidden className="text-subhead font-medium">
            {t("board.priority.label")}
          </p>
          <PriorityChoice value={priority} onChange={(next) => change({ priority: next })} />
        </div>
        <div className="space-y-1.5">
          <p className="text-subhead font-medium">{t("board.card.waitsOn")}</p>
          {waits.length > 0 ? (
            <ul className="rounded-xl bg-fill-1 p-1">
              {waits.map((card) => (
                <li key={card.id} className="flex min-h-11 items-center gap-2 ps-2.5">
                  <span className="min-w-0 flex-1 truncate text-footnote compact:text-subhead">
                    {card.title}
                  </span>
                  <button
                    type="button"
                    aria-label={t("board.waits.remove", { title: card.title })}
                    title={t("board.waits.remove", { title: card.title })}
                    onClick={() => change({ waits: waits.filter(({ id }) => id !== card.id) })}
                    className="grid size-11 flex-none place-items-center rounded-full text-ink-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-focus-ring"
                  >
                    <X aria-hidden className="size-4" strokeWidth={1.8} />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-footnote text-ink-2">{t("board.waits.none")}</p>
          )}
          <AddWait
            cards={waitableCards(board.data, except)}
            onAdd={(card) => change({ waits: [...waits, card] })}
            className="text-ink-2 hover:bg-fill-1 hover:text-ink"
          />
        </div>
        <div className="card px-4 py-2">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-subhead font-medium">{t("board.putOff.title")}</p>
              <p
                role={late ? "alert" : undefined}
                className={cn(
                  "mt-0.5 text-footnote text-pretty",
                  late ? "text-danger" : "text-ink-2",
                )}
              >
                {t(late ? "board.putOff.past" : "board.putOff.hint")}
              </p>
            </div>
            <Switch
              checked={moment !== null}
              onCheckedChange={(on) => change({ moment: on ? tomorrowMorning() : null })}
              label={t("board.putOff.title")}
            />
          </div>
          {moment ? (
            <div className="pt-2.5 pb-1.5">
              <MomentFields value={moment} onChange={(next) => change({ moment: next })} />
            </div>
          ) : null}
        </div>
        <div className="flex items-center justify-between gap-4 card px-4 py-2">
          <div className="min-w-0">
            <p className="text-subhead font-medium">{t("board.newCard.goal")}</p>
            <p className="mt-0.5 text-footnote text-pretty text-ink-2">
              {t("board.newCard.goalHint")}
            </p>
          </div>
          <Switch
            checked={goalMode}
            onCheckedChange={(on) => change({ goalMode: on })}
            label={t("board.newCard.goal")}
          />
        </div>
      </form>
    </Sheet>
  );
}
