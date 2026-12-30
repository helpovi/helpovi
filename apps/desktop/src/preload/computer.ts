/**
 * The preload of the app's own window about Bots on this computer, and of nothing else. The main
 * process takes these messages from that window's page alone (`main/device/window.ts`).
 */
import { contextBridge, ipcRenderer } from "electron";

import { COMPUTER_CHANNELS } from "../shared/computer.ts";

contextBridge.exposeInMainWorld(
  "helpoviComputer",
  Object.freeze({
    state: () => ipcRenderer.invoke(COMPUTER_CHANNELS.state),
    access: (workspace: string, bot: string, access: string) =>
      ipcRenderer.send(COMPUTER_CHANNELS.access, { workspace, bot, access }),
    stop: () => ipcRenderer.send(COMPUTER_CHANNELS.stop),
    onChanged: (next: () => void) => {
      ipcRenderer.on(COMPUTER_CHANNELS.changed, () => next());
    },
  }),
);
