import { markedPieces } from "@helpovi/core";
import { useSettingsSearch, type SettingsMatch } from "@helpovi/core/queries";
import { useTranslation } from "@helpovi/i18n";
import { Button } from "@helpovi/ui/components/button";
import { SearchField } from "@helpovi/ui/components/search-field";
import { Link, useNavigate } from "@tanstack/react-router";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { MarkedWords } from "@/components/marked-words";
import { openPalette } from "@/components/palette/state";

const RESULT = "[data-settings-result]";

/**
 * The search over Settings, above its sections. While it holds words, the matches stand in the
 * sections' place; one opens its page on the setting's own row (`SettingArrival`). The arrow keys
 * move between the field and the matches, Enter opens the first and Escape brings the sections back.
 */
export function SettingsSearch({ wide, children }: { wide: boolean; children: ReactNode }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const field = useRef<HTMLInputElement>(null);
  const matches = useSettingsSearch(query, { wide });
  const searching = query.trim() !== "";
  const first = matches[0];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    const links = [...event.currentTarget.querySelectorAll<HTMLElement>(RESULT)];
    const at = links.findIndex((link) => link === document.activeElement);
    if (event.key === "Escape" && at >= 0) {
      setQuery("");
      field.current?.focus();
    } else if (step !== 0 && links.length > 0) {
      event.preventDefault();
      // Up from the first match goes back to the field.
      (at + step < 0 ? field.current : (links[at + step] ?? links.at(-1)))?.focus();
    }
  };

  return (
    <div className="flex flex-col gap-4 compact:gap-3" onKeyDown={onKeyDown}>
      <SearchField
        id="settings-search"
        label={t("settings.search.label")}
        value={query}
        onChange={setQuery}
        inputRef={field}
        onSubmit={() => {
          if (first) void navigate({ to: first.to, ...(first.mark ? { hash: first.mark } : {}) });
        }}
      />
      <p role="status" className="sr-only">
        {searching ? t("settings.search.found", { count: matches.length }) : ""}
      </p>
      {!searching ? (
        children
      ) : matches.length > 0 ? (
        <ul id="settings-results" aria-label={t("settings.search.results")} className="card p-2">
          {matches.map((match) => (
            <li key={match.id}>
              <Result match={match} />
            </li>
          ))}
        </ul>
      ) : (
        <div id="settings-no-result" className="space-y-3 card p-4 text-center">
          <p className="text-subhead text-pretty">{t("settings.search.none")}</p>
          <Button size="sm" onClick={openPalette}>
            {t("settings.search.everywhere")}
          </Button>
        </div>
      )}
    </div>
  );
}

function Result({ match }: { match: SettingsMatch }) {
  return (
    <Link
      to={match.to}
      hash={match.mark}
      data-settings-result={match.id}
      className="pressable flex min-h-11 flex-col justify-center rounded-lg px-3 py-1.5 text-start select-none hover:bg-fill-2 focus-visible:-outline-offset-2"
    >
      <span className="text-subhead text-pretty">
        <MarkedWords parts={markedPieces(match.title, match.marks)} />
      </span>
      {match.detail ? <span className="text-footnote text-ink-2">{match.detail}</span> : null}
    </Link>
  );
}
