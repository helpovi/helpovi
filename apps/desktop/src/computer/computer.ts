/**
 * The app's own page about Bots on this computer (ADR-031): the Bots the person answered about with
 * their switch, what ran since the app started, and the one press that ends all of it.
 */
import { directionOf } from "@helpovi/i18n/languages";

import type { Access, ComputerRun, ComputerState, ComputerWorkspace } from "../shared/computer.ts";
import { element, keepingFocus, make } from "../shared/page.ts";

interface ComputerBridge {
  state(): Promise<ComputerState | null>;
  access(workspace: string, bot: string, access: Access): void;
  stop(): void;
  onChanged(next: () => void): void;
}

declare global {
  interface Window {
    helpoviComputer?: ComputerBridge;
  }
}

/** How often "5 minutes ago" is written anew. */
const TIMES_MS = 30_000;

/** How long ago, in the person's language and without a clock, so no time zone can be wrong. */
function ago(at: number, language: string): string {
  const format = new Intl.RelativeTimeFormat(language, { numeric: "auto" });
  const seconds = Math.min(0, Math.round((at - Date.now()) / 1000));
  if (seconds > -60) return format.format(0, "second");
  if (seconds > -3600) return format.format(Math.round(seconds / 60), "minute");
  if (seconds > -86_400) return format.format(Math.round(seconds / 3600), "hour");
  return format.format(Math.round(seconds / 86_400), "day");
}

const ROW = "flex min-h-12 w-full items-center gap-3 ps-4 pe-3.5 py-2 text-start";
const ITEM = "not-first:separator-t";

/** The switch of `packages/ui`, drawn without React. */
function switchOf(label: string, on: boolean, change: () => void): HTMLButtonElement {
  const thumb = make(
    "span",
    "absolute top-0.5 left-0.5 size-6.75 rounded-full bg-elevated shadow-float transition-transform duration-200 ease-out group-aria-checked/switch:translate-x-5 rtl:right-0.5 rtl:left-auto rtl:group-aria-checked/switch:-translate-x-5 compact:size-4 compact:group-aria-checked/switch:translate-x-3.5 compact:rtl:group-aria-checked/switch:-translate-x-3.5",
  );
  const track = make(
    "span",
    "relative h-7.75 w-12.75 rounded-full bg-fill-3 transition-colors duration-200 group-aria-checked/switch:bg-accent compact:h-5 compact:w-8.5",
    thumb,
  );
  track.setAttribute("aria-hidden", "true");
  const button = make(
    "button",
    "group/switch grid h-11 w-13 shrink-0 place-items-center rounded-full compact:h-8 compact:w-10",
    track,
  );
  button.type = "button";
  button.setAttribute("role", "switch");
  button.setAttribute("aria-checked", String(on));
  button.setAttribute("aria-label", label);
  button.addEventListener("click", change);
  return button;
}

const CHOICES: readonly Access[] = ["off", "limited", "full"];
/** The words of each choice and of what it lets a Bot do, by their keys in `desktop.work`. */
const CHOICE = { off: "choiceOff", limited: "choiceLimited", full: "choiceFull" } as const;
const MEANS = { off: "meansOff", limited: "meansLimited", full: "meansFull" } as const;
let groups = 0;

/** The round track of `packages/ui` for a value the person picks, drawn without React. */
function choiceOf(
  legend: string,
  value: Access,
  label: (choice: Access) => string,
  usable: (choice: Access) => boolean,
  change: (choice: Access) => void,
): HTMLFieldSetElement {
  const name = `access-${(groups += 1)}`;
  const pill = make(
    "span",
    "absolute inset-y-0 start-0 w-[calc(100%/var(--count))] translate-x-[calc(var(--index)*100%*var(--dir))] rounded-full bg-accent transition-transform duration-280 ease-sheet",
  );
  pill.setAttribute("aria-hidden", "true");
  const track = make(
    "div",
    "relative grid auto-cols-fr grid-flow-col rounded-full bg-fill-1 [--dir:1] rtl:[--dir:-1]",
    pill,
  );
  track.style.setProperty("--count", String(CHOICES.length));
  track.style.setProperty("--index", String(CHOICES.indexOf(value)));
  for (const choice of CHOICES) {
    const input = make("input", "sr-only");
    input.type = "radio";
    input.name = name;
    input.value = choice;
    input.checked = choice === value;
    input.disabled = !usable(choice);
    input.dataset.key = `${legend}:${choice}`;
    input.addEventListener("change", () => change(choice));
    const words = make("span", "truncate px-3", label(choice));
    track.append(
      make(
        "label",
        "relative flex h-11 min-w-0 cursor-pointer items-center justify-center rounded-full text-footnote font-medium text-ink-2 transition-colors duration-150 select-none has-checked:text-accent-ink has-disabled:cursor-default has-disabled:opacity-50 has-focus-visible:outline-2 hover:not-has-checked:text-ink compact:h-9",
        input,
        words,
      ),
    );
  }
  const words = make("legend", "sr-only", legend);
  return make("fieldset", "min-w-0", words, track);
}

async function start(bridge: ComputerBridge): Promise<void> {
  const page = element("page", HTMLElement);
  const workspaces = element("workspaces", HTMLDivElement);
  const runs = element("runs", HTMLUListElement);
  const shell = element("shell", HTMLParagraphElement);
  const stop = element("stop", HTMLButtonElement);
  const said = element("said", HTMLParagraphElement);
  let state: ComputerState | null = null;
  /** The runs the person opened, which stay open when the list is drawn again. */
  const opened = new Set<number>();

  const t = (key: string, values: Record<string, string> = {}) =>
    (state?.strings[key] ?? key).replace(
      /\{\{(\w+)\}\}/g,
      (_match, name: string) => values[name] ?? "",
    );

  /** What the Bot's present choice lets it do, and what this computer cannot do for it. */
  const meaning = (access: Access): string[] => {
    if (access !== "full" || !state) return [t(MEANS[access])];
    if (!state.keeps) return [t(MEANS.full), t("meansNoKeeping")];
    return [t(MEANS.full), ...(state.screen ? [] : [t("meansNoScreen")])];
  };

  const botRow = (workspace: ComputerWorkspace, bot: ComputerWorkspace["bots"][number]) => {
    const name = bot.name ?? t("unnamed");
    const words = make("bdi", "min-w-0 flex-1 text-subhead break-words", name);
    const open = workspace.standing === "open";
    // Every other Bot is asked about or not; full access is given to one Bot by name.
    if (bot.id === "*") {
      const on = bot.access !== "off";
      const button = switchOf(t("allowed", { name }), on, () => {
        said.textContent = "";
        bridge.access(workspace.id, bot.id, on ? "off" : "limited");
      });
      button.dataset.key = `${workspace.id}:${bot.id}`;
      button.disabled = !on && !open;
      button.classList.toggle("opacity-50", button.disabled);
      return make("li", ITEM, make("div", ROW, words, button));
    }
    const rank = (access: Access) => CHOICES.indexOf(access);
    const choice = choiceOf(
      t("access", { name }),
      bot.access,
      (each) => t(CHOICE[each]),
      // Without the workspace nobody can give more for this sign-in; taking it back always works.
      (each) => open || rank(each) <= rank(bot.access),
      (each) => {
        said.textContent = "";
        bridge.access(workspace.id, bot.id, each);
      },
    );
    const notes = meaning(bot.access).map((line) =>
      make("p", "text-footnote text-pretty text-ink-2", line),
    );
    return make(
      "li",
      `${ITEM} space-y-2 px-4 py-3`,
      words,
      choice,
      make("div", "space-y-1", ...notes),
    );
  };

  const section = (workspace: ComputerWorkspace) => {
    const title = make("h2", "px-1 text-footnote font-medium text-ink-2", workspace.host);
    const why = {
      open: "none",
      closed: "closed",
      here: "here",
      plain: "plain",
      away: "away",
    } as const;
    const note = t(why[workspace.standing], { host: workspace.host });
    const list = make("ul", "card overflow-hidden py-1");
    list.append(...workspace.bots.map((bot) => botRow(workspace, bot)));
    if (workspace.bots.length === 0)
      list.append(make("li", "px-4 py-3 text-subhead text-pretty text-ink-2", note));
    const made = make("section", "space-y-1.5", title, list);
    if (workspace.bots.length > 0 && workspace.standing !== "open")
      made.append(make("p", "px-1 text-footnote text-pretty text-ink-2", note));
    return made;
  };

  const runRow = (run: ComputerRun, language: string) => {
    const result =
      run.result === null
        ? t("running")
        : run.result === 0
          ? t("done")
          : t("ended", { code: String(run.result) });
    const about = [run.host, ago(run.at, language), result].filter(Boolean).join(" \u00b7 ");
    // Opens to what ran word for word, since the line above it is the workspace's own account.
    const command = make(
      "details",
      "font-mono text-footnote break-all",
      make("summary", "min-h-6 cursor-pointer", make("code", "select-text", run.command)),
      make("code", "mt-1.5 block whitespace-pre-wrap text-ink-2 select-text", run.script),
      ...(run.output
        ? [make("code", "mt-1.5 block whitespace-pre-wrap select-text", run.output)]
        : []),
    );
    // What a command writes is in view while it runs, without a press.
    if (run.result === null && run.output) opened.add(run.id);
    if (command.firstElementChild instanceof HTMLElement)
      command.firstElementChild.dataset.key = `run:${run.id}`;
    command.open = opened.has(run.id);
    command.addEventListener("toggle", () => {
      if (command.open) opened.add(run.id);
      else opened.delete(run.id);
    });
    return make(
      "li",
      `${ITEM} px-4 py-2.5`,
      make("bdi", "block text-subhead break-words", run.bot ?? t("unnamed")),
      command,
      make("span", "block text-footnote text-ink-2", about),
    );
  };

  const paint = (state: ComputerState) => {
    const { language } = state;
    document.documentElement.lang = language;
    document.documentElement.dir = directionOf(language);
    document.title = t("title");
    element("title", HTMLHeadingElement).textContent = t("title");
    element("intro", HTMLParagraphElement).textContent = t("intro");
    element("ran", HTMLHeadingElement).textContent = t("ran");
    shell.textContent = t("shell");
    shell.hidden = state.shell;
    stop.textContent = t("stop");
    workspaces.replaceChildren(...state.workspaces.map(section));
    runs.replaceChildren(
      ...(state.runs.length > 0
        ? state.runs.map((run) => runRow(run, language))
        : [make("li", "px-4 py-3 text-subhead text-ink-2", t("nothing"))]),
    );
    page.hidden = false;
  };
  const draw = () => {
    const shown = state;
    if (shown) keepingFocus(page, () => paint(shown));
  };

  const refresh = async () => {
    state = await bridge.state();
    draw();
  };
  stop.addEventListener("click", () => {
    bridge.stop();
    said.textContent = t("stopped");
  });
  bridge.onChanged(() => void refresh());
  setInterval(draw, TIMES_MS);
  await refresh();
}

if (window.helpoviComputer) void start(window.helpoviComputer);
