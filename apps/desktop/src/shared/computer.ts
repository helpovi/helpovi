/**
 * What the app's own window about Bots on this computer and the main process say to each other. Only
 * that window's preload knows these channels; no page of a workspace has them.
 */
export const COMPUTER_CHANNELS = {
  state: "helpovi-computer:state",
  changed: "helpovi-computer:changed",
  access: "helpovi-computer:access",
  stop: "helpovi-computer:stop",
} as const;

/**
 * Whether a workspace's Bots may be asked to work here: `closed` by its rule, `here` when they run
 * on this computer already, `plain` when its address does not prove which machine answers, `away`
 * while it says nothing or nobody is signed in there.
 */
export type Standing = "open" | "closed" | "here" | "plain" | "away";

/**
 * What the person chose for a Bot on this computer: nothing, commands while it answers a message
 * sent from this app, or full access, which only the app's own window gives.
 */
export type Access = "off" | "limited" | "full";

export interface ComputerWorkspace {
  id: string;
  host: string;
  standing: Standing;
  /** The Bots this person answered about. */
  bots: { id: string; name: string | null; access: Access }[];
}

export interface ComputerRun {
  id: number;
  at: number;
  /** The workspace's host when there are several, else null. */
  host: string | null;
  bot: string | null;
  command: string;
  /** What ran for it, word for word. */
  script: string;
  /** The exit code; null while it runs. */
  result: number | null;
  /** The end of what it wrote so far. */
  output: string;
}

export interface ComputerState {
  language: string;
  /** The `desktop.work` group in the person's language. */
  strings: Record<string, string>;
  /** Whether this computer has the shell a Bot's commands need. */
  shell: boolean;
  /** Whether a Bot with full access can keep a program running here. */
  keeps: boolean;
  /** Whether the program a Bot sees and uses the screen with is on this computer. */
  screen: boolean;
  workspaces: ComputerWorkspace[];
  running: number;
  /** Newest first. */
  runs: ComputerRun[];
}
