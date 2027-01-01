import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

/** Opens a Bot's chat with `text` written in it, for the person to read and send. */
export function AskBot({
  id,
  botId,
  text,
  className,
  children,
}: {
  id: string;
  botId: string;
  text: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <Link id={id} to="/bots/$botId" params={{ botId }} search={{ text }} className={className}>
      {children}
    </Link>
  );
}
