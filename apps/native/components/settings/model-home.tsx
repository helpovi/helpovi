import { installationChoiceSchema } from "@helpovi/api/schemas/enrollment";
import type { ModelScope } from "@helpovi/core/queries";
import { useToast } from "@helpovi/ui-native/components/toast";
import { createContext, type ReactNode, useContext, useEffect, useMemo, useRef } from "react";

import { HomeChoice, homeOf, useHomeChoice } from "@/components/roster/home-choice";
import { ShellContext, useShell } from "@/components/shell/shell-context";

/** An absent target opens the primary. An invalid target must never send a write there. */
export function modelSearch(search: { home?: unknown }): { home?: string } {
  return search.home === undefined ? {} : { home: installationChoiceSchema.parse(search.home) };
}

/** The primary needs no search parameter on a single-computer installation. */
export function homeSearch(home: string): { home?: string } {
  return home === "primary" ? {} : { home };
}

/** The search of the models page for a Bot. The setup shows its models before the app's shell exists. */
export function useBotModelSearch(botId: string) {
  const shell = useContext(ShellContext);
  if (!shell) return homeSearch("primary");
  const bot = shell.roster.rows.find((row) => row.id === botId)?.bot;
  return bot ? homeSearch(homeOf(bot)) : null;
}

const Target = createContext("primary");

/** The computer whose accounts the screen shows. Onboarding and company memory name none. */
export function useModelHome(): ModelScope {
  const home = useContext(Target);
  const tell = useToast();
  const here = useRef(false);
  useEffect(() => {
    here.current = true;
    return () => {
      here.current = false;
    };
  }, []);
  return useMemo(() => {
    // What a computer the person has left still answers says nothing on the next one's page.
    const say = (text: string) => {
      if (here.current) tell({ text });
    };
    return {
      home,
      toast: {
        success: (message, options) =>
          say([message, options?.description].filter(Boolean).join(" ")),
        error: say,
      },
    };
  }, [home, tell]);
}

export function useModelBot() {
  const { home } = useModelHome();
  const { roster } = useShell();
  return roster.rows.find(
    ({ bot }) =>
      homeOf(bot) === home &&
      bot.profileName === "default" &&
      (home !== "primary" || bot.isDefault),
  )?.bot;
}

/** What stands in it works on this computer's accounts; another computer mounts it anew. */
export function SelectedHome({ home, children }: { home: string; children: ReactNode }) {
  return (
    <Target key={home} value={home}>
      {children}
    </Target>
  );
}

export function ModelHome({
  home = "primary",
  onChange,
  children,
}: {
  home: string | undefined;
  onChange: (home: string) => void;
  children: ReactNode;
}) {
  const choice = useHomeChoice(home);
  return (
    <>
      <HomeChoice id="model-home" choice={choice} onChange={onChange} />
      {choice.available ? (
        // One mounted computer owns its forms, sign-in, downloads and the notices they raise.
        <SelectedHome home={home}>{children}</SelectedHome>
      ) : null}
    </>
  );
}
