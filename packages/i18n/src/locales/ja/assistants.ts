import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "AIアシスタント",
  intro:
    "ChatGPTやClaudeなど、ほかの場所で使っているAIアシスタントに、Helpoviでの作業を代わりにしてもらえます。ここで自分にできることは、すべてできます。",
  loadFailed: "アシスタントを読み込めませんでした。",
  address: {
    title: "アシスタント用のアドレス",
    row: "このHelpoviのアドレス",
    copy: "アドレスをコピー",
    copied: "コピーしました",
    footer:
      "自分で使うアシスタントにだけ渡してください。アシスタントは何かをする前に、ここで許可を求めます。",
    localOnly:
      "このアドレスは、このコンピューター上のアシスタントアプリでしか使えません。ChatGPTなどインターネット上のアシスタントには、外部からこのHelpoviに接続できるhttpsアドレスが必要です。",
    setUp: "リモートアクセスをセットアップ",
    askOwner: "設定はオーナーが「設定 > リモートアクセス」で行います。",
  },
  steps: {
    title: "接続方法",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "ChatGPTの設定で、カスタムコネクタ（MCPサーバーとも呼ばれます）を追加します。上のアドレスを貼り付け、認証方式にOAuthを選びます。ChatGPTがこのHelpoviを開くので、ログインして「許可」を選びます。",
    othersTitle: "Claude、Cursor、Codexなど",
    others:
      "上のアドレスでリモートMCPサーバーを追加します。アシスタントがこのHelpoviを開き、同じように許可を求めます。",
  },
  connected: {
    title: "接続中のアシスタント",
    empty: "まだありません。許可したアシスタントがここに表示されます。",
    lastUsed: "最終使用: {{time}}",
    neverUsed: "未使用",
    where: "{{host}} · {{used}}",
    disconnect: "接続を解除",
    disconnectFailed: "接続を解除できませんでした。もう一度お試しください。",
    footer:
      "接続を解除したアシスタントは、すぐに使えなくなります。あらためて許可を求めることはできます。",
  },
  consent: {
    title: "アシスタントを接続",
    signInFirst:
      "先にログインしてください。そのあと、アシスタントが自分に代わってここで作業してよいかを決めます。",
    body: "{{assistant}}が、{{name}}としてHelpoviで作業する許可を求めています。",
    unnamed: "アシスタント",
    can: "ここで自分にできることは、すべてできるようになります。ボットとの会話、タスクの依頼と進み具合の確認、ファイルの読み取り、設定の変更です。",
    returns: "選択すると{{host}}に戻ります。そこで自分で始めた場合にだけ許可してください。",
    returnsToApp:
      "選択すると、このコンピューターのアプリに戻ります。そのアプリで自分で始めた場合にだけ許可してください。",
    undo: "接続は「設定 > AIアシスタント」でいつでも解除できます。",
    allow: "許可",
    deny: "許可しない",
    working: "接続中…",
    left: "完了しました。アシスタントに戻れます。",
    nothing:
      "ここで承認するものはありません。アシスタントのほうから始めてください。必要なときに、アシスタントがこのページを開きます。",
    stale: "このリクエストは無効になりました。アシスタントでもう一度始めてください。",
    failed: "サーバーに接続できませんでした。もう一度お試しください。",
  },
};
