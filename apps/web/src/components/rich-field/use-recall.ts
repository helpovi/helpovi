import { recallSent, type Recalled } from "@helpovi/core";
import { useRef, type KeyboardEvent } from "react";

/**
 * Up and Down in a message box: an empty box goes back through the messages in `sent` (newest
 * first), and what they brought back is the person's to change and send. `onKey` answers whether it
 * took the key; `onCaret` hears where the caret stands.
 */
export function useRecall({
  sent,
  text,
  off = false,
  onRecall,
}: {
  sent: readonly string[] | undefined;
  text: string;
  off?: boolean;
  onRecall: (text: string) => void;
}) {
  const caret = useRef(0);
  const recalled = useRef<Recalled | null>(null);
  return {
    onCaret: (at: number) => {
      caret.current = at;
    },
    onKey: (event: KeyboardEvent<HTMLElement>): boolean => {
      if (off || !sent || (event.key !== "ArrowUp" && event.key !== "ArrowDown")) return false;
      if (event.shiftKey || event.altKey || event.metaKey || event.ctrlKey) return false;
      const next = recallSent(
        sent,
        { text, caret: caret.current, recalled: recalled.current },
        event.key === "ArrowUp" ? "older" : "newer",
      );
      if (!next) return false;
      event.preventDefault();
      recalled.current = next;
      caret.current = next.text.length;
      onRecall(next.text);
      return true;
    },
  };
}
