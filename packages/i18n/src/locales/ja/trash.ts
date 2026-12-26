import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "削除済み",
  intro: "ボットとトピックは30日間ここに残り、そのあと完全に削除されます。",
  restoreNote:
    "ボットは、チャット、メモリ、スキル、使えた人とともに戻ります。ルーティンは一時停止の状態で戻ります。別のボットが引き継いだ仕事はそのままです。",
  empty: "過去30日間に削除したものはありません。",
  loadError: "削除したものを読み取れませんでした。",
  bots: "ボット",
  topics: "トピック",
  untitled: "名前のないトピック",
  deletedOn: "削除日: {{date}}",
  deletedBy: "{{name}}が削除: {{date}}",
  goesOn: "完全に削除される日: {{date}}",
  with: "{{name}}との会話",
  botFirst: "先に{{name}}を復元してください。そのあと、ここでトピックを復元できます。",
  botFirstUnnamed: "先にそのボットを復元してください。そのあと、ここでトピックを復元できます。",
  notYours: "このトピックを始めた人が復元できます。",
  failed: {
    unreachable:
      "コンピューターが応答しなかったため、完全に削除できませんでした。サーバーがもう一度試します。",
    busy: "ボットが使っているため、完全に削除できませんでした。サーバーがもう一度試します。",
    refused: "完全に削除できませんでした。サーバーがもう一度試します。",
  },
  restore: "復元",
  restoreNamed: "{{name}}を復元",
  undo: "元に戻す",
  botRestored: "{{name}}が戻りました。ルーティンは一時停止中です。",
  topicRestored: "{{name}}が戻りました。",
  restoreFailed: "{{name}}を復元できませんでした。引き続き「設定」の「削除済み」にあります。",
  purge: "今すぐ削除",
  options: "「{{name}}」のその他の操作",
  confirm: {
    title: "{{name}}を完全に削除しますか？",
    bot: "チャット、メモリ、スキル、設定、会議のメモが、全員に対して今すぐ削除されます。元に戻せません。",
    topic:
      "メッセージは、読む人全員に対して今すぐ削除されます。元に戻せません。ボットがここから覚えたことはメモリに残ります。",
    cancel: "残す",
    confirm: "完全に削除",
  },
  purged: "{{name}}を完全に削除しました。",
  purgeLater: "{{name}}はまだ完全に削除できませんでした。サーバーがもう一度試します。",
  purgeFailed: "{{name}}を完全に削除できませんでした。もう一度お試しください。",
};
