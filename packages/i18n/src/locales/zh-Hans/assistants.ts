import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "AI 助手",
  intro:
    "你在别处使用的 AI 助手（例如 ChatGPT 或 Claude）可以替你在 Helpovi 中做事。你在这里能做的，它都能做。",
  loadFailed: "助手加载失败。",
  address: {
    title: "给助手的地址",
    row: "这个 Helpovi 的地址",
    copy: "复制地址",
    copied: "已复制",
    footer: "只交给你自己使用的助手。助手做任何事之前，都会先在这里征求你同意。",
    localOnly:
      "这个地址只适用于本机上的助手应用。ChatGPT 和其他互联网上的助手需要一个能从外部访问这个 Helpovi 的 https 地址。",
    setUp: "设置远程访问",
    askOwner: "由所有者在“设置 > 远程访问”中设置。",
  },
  steps: {
    title: "连接方法",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "在 ChatGPT 的设置中添加自定义连接器（也叫 MCP 服务器）。粘贴上面的地址，登录方式选择 OAuth。随后 ChatGPT 会打开这个 Helpovi，你在这里登录并选择“允许”。",
    othersTitle: "Claude、Cursor、Codex 等",
    others: "用上面的地址添加远程 MCP 服务器。助手会打开这个 Helpovi，以同样的方式征求你同意。",
  },
  connected: {
    title: "已连接的助手",
    empty: "暂无。允许某个助手后，它会显示在这里。",
    lastUsed: "上次使用：{{time}}",
    neverUsed: "尚未使用",
    where: "{{host}} · {{used}}",
    disconnect: "断开连接",
    disconnectFailed: "断开失败，请重试。",
    footer: "断开连接的助手会立即停止。它可以再次征求你同意。",
  },
  consent: {
    title: "连接助手",
    signInFirst: "请先登录，然后决定是否让这个助手以你的身份在这里做事。",
    body: "{{assistant}} 请求以 {{name}} 的身份在 Helpovi 中做事。",
    unnamed: "某个助手",
    can: "你在这里能做的，它都能做：和你的 Bot 对话、布置并跟进任务、读取文件、更改设置。",
    returns: "选择后会返回 {{host}}。只有当这次操作是你自己在那里发起的，才允许。",
    returnsToApp:
      "选择后会返回本机上的一个应用。只有当这次操作是你自己在那个应用中发起的，才允许。",
    undo: "可以随时在“设置 > AI 助手”中断开连接。",
    allow: "允许",
    deny: "不允许",
    working: "正在连接…",
    left: "完成。可以返回你的助手了。",
    nothing: "这里没有需要批准的内容。请从你的助手开始，需要时它会打开这个页面。",
    stale: "这个请求已失效，请在你的助手中重新发起。",
    failed: "无法连接到服务器，请重试。",
  },
};
