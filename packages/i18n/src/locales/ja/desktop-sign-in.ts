import type { Translated } from "../../translation";

export const desktopSignIn: Translated = {
  withBrowser: "ブラウザでログイン",
  withBrowserHint: "ブラウザではパスキーを使えます。",
  starting: "ブラウザを開いています…",
  waitingTitle: "ブラウザで続けてください",
  waitingBody:
    "ブラウザでログインして、このコードを承認してください。このウィンドウは自動でログインします。",
  code: "コード",
  openAgain: "もう一度ブラウザを開く",
  cancel: "キャンセル",
  denied: "ブラウザでログインが却下されました。",
  expired: "承認される前にコードの有効期限が切れました。",
  failed: "ログインを開始できませんでした。接続を確認して、もう一度お試しください。",
  tryAgain: "再試行",
  approval: {
    title: "アプリにログイン",
    signInFirst:
      "先にここでログインしてください。そのあと、アプリに表示されているコードを承認します。",
    body: "Novogentアプリが{{name}}としてログインしようとしています。今アプリに同じコードが表示されている場合だけ、承認してください。",
    approve: "承認",
    deny: "却下",
    working: "保存中…",
    approved: "アプリにログインしました。このページは閉じてかまいません。",
    denied: "却下しました。アプリはログアウトしたままです。",
    invalid: "このコードは使えません。アプリで最初からやり直してください。",
    expired: "このコードは有効期限が切れています。アプリで最初からやり直してください。",
    used: "このコードはすでに使われています。必要なら、アプリで最初からやり直してください。",
    enterCode: "アプリのコード",
    continue: "続ける",
    loadFailed: "コードを確認できませんでした。もう一度お試しください。",
  },
};
