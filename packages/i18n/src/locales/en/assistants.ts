export const assistants = {
  title: "AI assistants",
  intro:
    "An AI assistant you use elsewhere, such as ChatGPT or Claude, can work in Helpovi for you. It can do everything you can do here.",
  loadFailed: "Couldn’t load the assistants.",
  address: {
    title: "Address for assistants",
    row: "This Helpovi’s address",
    copy: "Copy the address",
    copied: "Copied",
    footer:
      "Give it to an assistant you use yourself. The assistant asks you here before it can do anything.",
    localOnly:
      "This address works only for an assistant app on this computer. ChatGPT and other assistants on the internet need an https address that reaches this Helpovi from outside.",
    setUp: "Set up remote access",
    askOwner: "An owner sets that up in Settings, Remote access.",
  },
  steps: {
    title: "How to connect",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "In ChatGPT’s settings, add a custom connector, also called an MCP server. Paste the address above and choose OAuth as the sign-in. ChatGPT then opens this Helpovi, where you sign in and choose Allow.",
    othersTitle: "Claude, Cursor, Codex and others",
    others:
      "Add a remote MCP server with the address above. The assistant opens this Helpovi and asks you the same way.",
  },
  connected: {
    title: "Connected assistants",
    empty: "None yet. An assistant appears here once you allow it.",
    lastUsed: "Used {{time}}",
    neverUsed: "Not used yet",
    where: "{{host}} · {{used}}",
    disconnect: "Disconnect",
    disconnectFailed: "Couldn’t disconnect it. Try again.",
    footer: "A disconnected assistant stops at once. It can ask you again.",
  },
  consent: {
    title: "Connect an assistant",
    signInFirst: "Sign in first. Then decide whether the assistant may work here as you.",
    body: "{{assistant}} asks to work in Helpovi as {{name}}.",
    unnamed: "An assistant",
    can: "It will be able to do everything you can do here: talk to your Bots, give and follow tasks, read files and change settings.",
    returns:
      "After you choose, you go back to {{host}}. Allow it only if you started this there yourself.",
    returnsToApp:
      "After you choose, you go back to an app on this computer. Allow it only if you started this in that app yourself.",
    undo: "You can disconnect it at any time in Settings, AI assistants.",
    allow: "Allow",
    deny: "Decline",
    working: "Connecting…",
    left: "Done. You can go back to your assistant.",
    nothing:
      "There is nothing to approve here. Start in your assistant. It opens this page when it needs you.",
    stale: "This request no longer works. Start again in your assistant.",
    failed: "Couldn’t reach the server. Try again.",
  },
};
