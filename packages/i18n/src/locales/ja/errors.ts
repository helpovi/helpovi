import type { Translated } from "../../translation";

export const errors: Translated = {
  signUpClosed:
    "新しいアカウントを作成するには招待が必要です。Novogentをセットアップした人にリンクを依頼してください。",
  invitationInvalid:
    "この招待リンクは使えません。最後までコピーできているか確認するか、新しいリンクを依頼してください。",
  invitationExpired: "この招待は有効期限が切れています。新しいリンクを依頼してください。",
  invitationUsed: "この招待はすでに使われています。新しいリンクを依頼してください。",
  invitationRevoked: "この招待は取り消されました。新しいリンクを依頼してください。",
  ownerCodeInvalid:
    "セットアップコードが違います。インストールの最後に表示されたコードを使ってください。",
  invitationNotPending: "この招待はもう取り消せません。",
  accountClosed: "オーナーがこのアカウントを閉鎖しました。再開をオーナーに依頼してください。",
  wrongCredentials: "メールアドレスかパスワードが違います。",
  emailTaken: "このメールアドレスのアカウントはすでにあります。ログインしてください。",
  passwordTooShort: "パスワードが短すぎます。",
  passwordTooLong: "パスワードが長すぎます。",
  wrongPassword: "パスワードが違います。",
  passwordAlreadySet:
    "このアカウントにはすでにパスワードがあります。変更するには、ページを再読み込みしてください。",
  passkeyCancelled: "パスキーの画面が閉じられました。準備ができたら、もう一度お試しください。",
  passkeyWrongAddress:
    "パスキーは、このワークスペースのメインのアドレスで使えます。そのアドレスでNovogentを開くか、パスワードを使ってください。",
  passkeyExists: "このデバイスには、このアカウントのパスキーがすでにあります。",
  passkeyNotRecognized:
    "このパスキーはもう登録されていません。パスワードでログインして、新しいパスキーを追加してください。",
  passkeyUnsupported: "このデバイスにはパスキーを保存できません。パスワードを使ってください。",
  signUpExpired:
    "時間がかかりすぎたため、アカウント作成の有効期限が切れました。最初からやり直してください。",
  sessionNotFresh: "安全のため、変更する前にもう一度ログインしてください。",
  wrongCode: "コードが正しくありません。今アプリに表示されているコードを入力してください。",
  wrongBackupCode: "バックアップコードが正しくないか、すでに使われています。",
  codeExpired: "コードの入力に時間がかかりすぎました。もう一度ログインしてください。",
  codeTries: "間違ったコードが多すぎます。もう一度ログインしてください。",
  codeLocked: "間違ったコードが多すぎます。15分待ってから、もう一度お試しください。",
  tooMany: "試行回数が多すぎます。少し待ってから、もう一度お試しください。",
  forbidden: "このアカウントにはこの操作の権限がありません。オーナーに依頼してください。",
  unknown: "問題が発生しました。もう一度お試しください。",
  page: "このページを開けませんでした。",
  pageUpdated: "Novogentがアップデートされました。新しいバージョンを読み込み中…",
  pageRetry: "再読み込み",
  noPage: "このアドレスには何もありません。",
  noPageBody: "リンクが古いか、一部が欠けている可能性があります。",
  noPageAction: "ボットに戻る",
};
