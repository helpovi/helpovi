/**
 * What the app's own page for "Show the screen" and the main process say to each other. Only that
 * page's preload knows these channels; no page of a workspace has them.
 */
export const SCREEN_CHANNELS = {
  state: "helpovi-screen:state",
  /** The page has drawn its picture, so its window may show. */
  ready: "helpovi-screen:ready",
  /** The person took an area on this screen, so the other screens are free again. */
  chosen: "helpovi-screen:chosen",
  windows: "helpovi-screen:windows",
  window: "helpovi-screen:window",
  use: "helpovi-screen:use",
  cancel: "helpovi-screen:cancel",
} as const;

/** A still picture as the system gives it: four bytes a pixel, blue, green, red and one unused. */
export interface ScreenPicture {
  width: number;
  height: number;
  pixels: Uint8Array;
}

export interface ScreenState {
  language: string;
  /** The `desktop.screen` group in the person's language. */
  strings: Record<string, string>;
  picture: ScreenPicture;
  /** The system's own chooser gave this picture, so the page offers no list of windows. */
  picked: boolean;
}

/** A window of another program with a small picture of it. */
export interface ScreenWindow {
  id: string;
  name: string;
  picture: ScreenPicture;
}
