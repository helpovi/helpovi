import type { PasswordItem } from "@helpovi/api/schemas/passwords";
import { LOGIN_FILE_BYTES, type LoginItem } from "@helpovi/core";
import { type LoginFileProblem, useLoginFile, usePasswordDetails } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui/components/button";
import { FileUp } from "lucide-react";
import { useRef } from "react";

import { ListGroup } from "@/components/settings/list";
import { Notice } from "@/components/states";

/** The rows of a table file as cells, or why it cannot be read. */
async function rowsOf(file: File): Promise<string[][] | LoginFileProblem> {
  if (file.size > LOGIN_FILE_BYTES) return "tooLarge";
  try {
    const [text, { default: Papa }] = await Promise.all([file.text(), import("papaparse")]);
    const { data, errors } = Papa.parse<string[]>(text);
    // Past a quote out of place every later cell may be another one's.
    return errors.some(({ type }) => type === "Quotes") ? "unreadable" : data;
  } catch {
    return "unreadable";
  }
}

/**
 * Logins from the file a browser or password manager exports: choose it, pick what the Bot gets,
 * and see what was saved. The file is read here and never sent.
 */
export function LoginFile({
  botId,
  name,
  items,
  onClose,
}: {
  botId: string;
  name: string;
  items: readonly PasswordItem[];
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const input = useRef<HTMLInputElement>(null);
  const file = useLoginFile({ botId, items });
  const { step, picked } = file;

  return (
    <section className="animate-rise space-y-4" data-login-file={step.at}>
      <h2 className="font-heading text-title">{t("passwords.file.title", { name })}</h2>

      {step.at === "choose" ? (
        <>
          <p className="text-ink-2">{t("passwords.file.intro", { name })}</p>
          {file.problem ? <Notice tone="danger">{file.problem}</Notice> : null}
          <div className="flex flex-wrap gap-2">
            <Button
              variant="primary"
              data-action="choose-login-file"
              icon={<FileUp aria-hidden />}
              onClick={() => input.current?.click()}
            >
              {t("passwords.file.choose")}
            </Button>
            <Button onClick={onClose}>{t("passwords.form.cancel")}</Button>
          </div>
          <input
            ref={input}
            type="file"
            accept=".csv,text/csv"
            hidden
            data-login-file-input
            onChange={(event) => {
              const chosen = event.target.files?.[0];
              // Cleared, so choosing the same file again still reads it.
              event.target.value = "";
              if (chosen) void rowsOf(chosen).then(file.take);
            }}
          />
        </>
      ) : null}

      {step.at === "pick" ? (
        <>
          {step.logins.length > 0 ? (
            <ListGroup
              title={t("passwords.file.pick", { name })}
              aside={
                <Button size="sm" data-action="pick-all" onClick={file.toggleAll}>
                  {t(file.all ? "passwords.file.pickNone" : "passwords.file.pickAll")}
                </Button>
              }
              footer={[
                t("passwords.file.pickNote", { name }),
                step.logins.some(({ item }) => item.codeKey)
                  ? t("passwords.file.codeNote", { name })
                  : null,
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {step.logins.map(({ row, item }) => (
                <li key={row} className="not-first:separator-t">
                  <label className="flex min-h-13 cursor-pointer items-center gap-3 px-4 py-2.5">
                    <input
                      type="checkbox"
                      checked={picked.has(row)}
                      onChange={() => file.toggle(row)}
                      className="size-5 shrink-0 accent-[var(--ng-accent)]"
                    />
                    <LoginWords item={item} />
                  </label>
                </li>
              ))}
            </ListGroup>
          ) : (
            <Notice>{t("passwords.file.nothingNew")}</Notice>
          )}
          {step.leftOut.length > 0 ? (
            <ListGroup title={t("passwords.file.leftOut", { count: step.leftOut.length })}>
              {step.leftOut.map(({ row, label, reason }) => (
                <LeftOutRow
                  key={row}
                  label={label || t("passwords.file.row", { row })}
                  why={t(`passwords.file.reason.${reason}`)}
                />
              ))}
            </ListGroup>
          ) : null}
          <div className="flex flex-wrap gap-2">
            {step.logins.length > 0 ? (
              <Button
                variant="primary"
                data-action="save-logins"
                disabled={picked.size === 0}
                onClick={file.save}
              >
                {t("passwords.file.save", { count: picked.size })}
              </Button>
            ) : null}
            <Button onClick={onClose}>{t("passwords.form.cancel")}</Button>
          </div>
        </>
      ) : null}

      {step.at === "saving" ? (
        <p role="status" className="text-ink-2 tabular-nums">
          {t("passwords.file.saving", { at: step.done + 1, count: step.count })}
        </p>
      ) : null}

      {step.at === "done" ? (
        <>
          <Notice tone={step.saved > 0 ? "info" : "danger"}>
            <p role="status">{t("passwords.file.saved", { count: step.saved, name })}</p>
            <p className="mt-0.5 text-ink-2">{t("passwords.file.deleteFile")}</p>
          </Notice>
          {step.notSaved.length > 0 ? (
            <ListGroup title={t("passwords.file.notSaved", { count: step.notSaved.length })}>
              {step.notSaved.map(({ row, label, reason }) => (
                <LeftOutRow key={row} label={label} why={t(`passwords.failure.${reason}`)} />
              ))}
            </ListGroup>
          ) : null}
          <Button variant="primary" data-action="close-login-file" onClick={onClose}>
            {t("passwords.file.done")}
          </Button>
        </>
      ) : null}
    </section>
  );
}

/** A login of the file; its details wrap, so that what the Bot gets is never cut off. */
function LoginWords({ item }: { item: LoginItem }) {
  const details = usePasswordDetails({
    site: item.site ?? null,
    identifier: item.identifier,
    hasCode: Boolean(item.codeKey),
  });
  return (
    <span className="min-w-0 flex-1">
      <span className="block truncate text-subhead">{item.label}</span>
      <span className="block text-footnote wrap-anywhere text-ink-2">{details}</span>
    </span>
  );
}

function LeftOutRow({ label, why }: { label: string; why: string }) {
  return (
    <li className="px-4 py-2.5 not-first:separator-t">
      <span className="block truncate text-subhead">{label}</span>
      <span className="block text-footnote text-ink-2">{why}</span>
    </li>
  );
}
