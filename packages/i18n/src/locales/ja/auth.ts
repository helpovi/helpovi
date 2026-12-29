import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "ログイン",
  signOut: "ログアウト",
  welcomeBack: "おかえりなさい",
  signInHint: "初めての場合は、Helpoviをセットアップした人に招待リンクを送ってもらってください。",
  ownerTitle: "Helpoviをセットアップ",
  ownerIntro: "最初のメンバーとして、このワークスペースの管理や、ほかの人の招待ができます。",
  dataMissing:
    "このHelpoviにすでに会社があった場合は、ここで中止してください。そのデータはこのサーバーに接続されていません。",
  dataMissingCheck:
    "その場合は、ここでアカウントを作成しないでください。会社のデータがあったボリュームまたはフォルダをもう一度/opt/dataに接続して、Helpoviを再起動してください。会社は元の状態で戻ります。新しいHelpoviの場合は、下に進んでください。",
  dataLost:
    "このサーバーはデータを保持しません。サーバーをアップデートまたは入れ替えると、中のデータはすべて失われます。アカウントを作成する前に、名前付きボリュームまたはフォルダを/opt/dataに接続してください。",
  ownerCode: "セットアップコード",
  ownerCodeHint:
    "インストールの最後に表示されたコードです。コンテナの場合はHELPOVI_OWNER_CODEの値です。",
  ownerCodeMissing: "セットアップコードを入力してください",
  invitedTitle: "招待が届いています",
  invitedIntro:
    "アカウントを作成すると、このワークスペースのボットと一緒に仕事ができます。ボットとのやり取りは、オーナーが読めます。",
  createAccount: "アカウントを作成",
  toSignIn: "ログイン画面へ",
  unreachable: "現在、Helpoviに接続できません。",
  name: "名前",
  email: "メールアドレス",
  password: "パスワード",
  submitting: "処理中…",
  invalidEmail: "有効なメールアドレスを入力してください",
  shortName: "2文字以上で入力してください",
  shortPassword: "8文字以上で入力してください",
  signInWithPasskey: "パスキーでログイン",
  signInWithPassword: "パスワードでログイン",
  orPassword: "またはメールアドレスとパスワードでログイン",
  passkeyWaiting: "パスキーを待っています…",
  createAccountWithPasskey: "パスキーでアカウントを作成",
  createAccountWithPassword: "パスワードでアカウントを作成",
  usePasswordInstead: "パスワードを使う",
  usePasskeyInstead: "パスキーを使う",
  code: {
    title: "コードを入力",
    body: "認証アプリを開き、このワークスペースに表示される6桁の数字を入力してください。",
    label: "6桁のコード",
    backupTitle: "バックアップコードを入力",
    backupBody:
      "アプリを有効にしたときに保存したコードを1つ使ってください。各コードは1回だけ使えます。",
    backupLabel: "バックアップコード",
    useBackup: "バックアップコードを使う",
    useApp: "認証アプリを使う",
    trust: "このデバイスでは30日間コードを求めない",
    submit: "続ける",
    checking: "確認中…",
  },
  passkeyNotHere:
    "このアドレスではパスキーを使えないため、このアカウントではパスワードを使います。",
};
