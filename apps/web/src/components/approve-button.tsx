import { Button } from "@helpovi/ui/components/button";
import { useEffect, useState } from "react";

/** How long the window is in front before the button takes a press. */
const APPROVE_REST_MS = 1000;

/**
 * The button that gives something a sign-in of the person's, which takes no press in the first
 * moment this window is in front: a click another page asked for just before it opened or uncovered
 * this one would otherwise land here. A window under another one still counts as visible, so only
 * its focus tells.
 */
export function ApproveButton({
  label,
  busyLabel,
  busy,
  onApprove,
}: {
  label: string;
  busyLabel: string;
  busy: boolean;
  onApprove: () => void;
}) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const rest = () => {
      clearTimeout(timer);
      setReady(false);
      if (!document.hidden && document.hasFocus())
        timer = setTimeout(() => setReady(true), APPROVE_REST_MS);
    };
    rest();
    document.addEventListener("visibilitychange", rest);
    window.addEventListener("focus", rest);
    window.addEventListener("blur", rest);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", rest);
      window.removeEventListener("focus", rest);
      window.removeEventListener("blur", rest);
    };
  }, []);
  return (
    <Button
      variant="primary"
      size="lg"
      name="approve"
      disabled={!ready}
      busy={busy}
      onClick={onApprove}
    >
      {busy ? busyLabel : label}
    </Button>
  );
}
