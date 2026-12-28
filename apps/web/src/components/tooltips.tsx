import { useEffect, useState } from "react";

import { deferred } from "@/lib/deferred";

const module = deferred(() =>
  import("@helpovi/ui/components/tooltip").then((loaded) => loaded.default),
);

/** Long enough that a pointer on its way elsewhere opens nothing. */
const WAIT_MS = 350;

/** The element under the event that carries a `title`; a frame's title names it and is no tooltip. */
function titled(target: EventTarget | null): HTMLElement | null {
  const found = target instanceof Element ? target.closest("[title]") : null;
  return found instanceof HTMLElement && found.title && !(found instanceof HTMLIFrameElement)
    ? found
    : null;
}

/** Whether something other than the title names the element for assistive technology. */
const named = (element: HTMLElement) =>
  element.hasAttribute("aria-label") ||
  element.hasAttribute("aria-labelledby") ||
  Boolean(element.textContent?.trim());

/**
 * Takes the title off, so the browser shows no tooltip of its own beside this one, and says it to
 * assistive technology in another way meanwhile. Returns the way back.
 */
function takeTitle(element: HTMLElement, text: string): () => void {
  const stand = !named(element)
    ? "aria-label"
    : element.ariaLabel === text || element.hasAttribute("aria-description")
      ? null
      : "aria-description";
  if (stand) element.setAttribute(stand, text);
  element.removeAttribute("title");
  return () => {
    if (stand) element.removeAttribute(stand);
    // One that React wrote meanwhile is newer.
    if (!element.hasAttribute("title")) element.setAttribute("title", text);
  };
}

/**
 * The app's tooltip, for every element with a `title`: it opens beside the element for a mouse that
 * rests on it and for keyboard focus, where the browser's own shows late and never for a keyboard.
 * Leaving, a press, a scroll that moves the element and Escape close it. A touch opens none.
 */
export function Tooltips() {
  const [shown, setShown] = useState<{
    anchor: HTMLElement;
    text: string;
    close: () => void;
  } | null>(null);
  const TooltipAt = module.useLoaded();

  useEffect(() => {
    let current: HTMLElement | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let giveBack: (() => void) | null = null;

    const close = () => {
      clearTimeout(timer);
      giveBack?.();
      giveBack = null;
      current = null;
      setShown(null);
    };
    const wait = (element: HTMLElement) => {
      close();
      current = element;
      module.preload();
      timer = setTimeout(() => {
        const text = element.title;
        if (!text || !element.isConnected) return close();
        giveBack = takeTitle(element, text);
        setShown({ anchor: element, text, close });
      }, WAIT_MS);
    };
    const onOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (current && event.target instanceof Node && current.contains(event.target)) return;
      // The pointer may go onto the tooltip to read it.
      if (event.target instanceof Element && event.target.closest("[data-tooltip]")) return;
      const next = titled(event.target);
      if (next) wait(next);
      else if (current) close();
    };
    const onFocus = (event: FocusEvent) => {
      const next = titled(event.target);
      if (next && next === event.target && next.matches(":focus-visible")) wait(next);
    };
    const onBlur = (event: FocusEvent) => {
      if (event.target === current) close();
    };
    // A chat scrolls by itself while a reply is written, which moves nothing outside it.
    const onScroll = (event: Event) => {
      if (current && event.target instanceof Node && event.target.contains(current)) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const onLeave = () => close();

    document.addEventListener("pointerover", onOver);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", onBlur);
    document.addEventListener("pointerdown", onLeave, true);
    document.addEventListener("scroll", onScroll, true);
    document.addEventListener("keydown", onKey, true);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      close();
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("focusout", onBlur);
      document.removeEventListener("pointerdown", onLeave, true);
      document.removeEventListener("scroll", onScroll, true);
      document.removeEventListener("keydown", onKey, true);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return TooltipAt && shown ? (
    <TooltipAt anchor={shown.anchor} text={shown.text} onClose={shown.close} />
  ) : null;
}
