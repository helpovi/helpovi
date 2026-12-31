import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "再試行",
  copyFailed: "コピーできませんでした。選択して自分でコピーしてください。",
  loadFailed: "このページの一部を読み込めませんでした。",
  refreshFailed: "更新できませんでした。表示内容が古い可能性があります。",
  ownerOnly: "これはオーナーだけが開けます。必要な場合はオーナーに依頼してください。",
  loading: "読み込み中…",
  refreshing: "ページを再読み込み中…",
  back: "戻る",
  previousPicture: "前の画像",
  nextPicture: "次の画像",
  pictureOf: "{{at}}/{{count}}",
  close: "閉じる",
  fullScreen: "全画面表示",
  print: "印刷またはPDFとして保存",
  search: "検索",
  noMatch: "「{{query}}」に一致するものはありません",
  serverDays: "ここでの日付は、サーバーのタイムゾーン（{{zone}}）に基づいています。",
  colour: {
    system: "カラーピッカーを開く",
    label: "カスタムカラー（hexまたはrgb）",
    placeholder: "カスタム（例: #0ea5e9）",
    invalid: "#0ea5e9やrgb(14, 165, 233)のような形式で入力してください。",
  },
  time: {
    hour: "時",
    minute: "分",
    half: "午前または午後",
  },
  date: {
    previousMonth: "前の月",
    nextMonth: "次の月",
  },
};
