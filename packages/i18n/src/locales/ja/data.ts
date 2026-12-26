import type { Translated } from "../../translation";

export const data: Translated = {
  title: "データ",
  intro:
    "ボットが扱う一覧や記録です。それぞれ正しく保つ担当のボットがいて、古くなりすぎると、そのボットに仕事が自動で依頼されます。",
  rowDetail: "ボットが扱うものと、正しく保つ担当",
  count_other: "{{count}}件のデータ",
  countStale_other: "{{count}}件が古くなっています",
  loadError:
    "現在、データを読み込めません。サーバーが起動しているか確認して、もう一度お試しください。",
  empty: "まだデータはありません",
  emptyDetail:
    "仕入先の価格や在庫など、正しく保ってほしい一覧をボットに伝えてください。ボットが一覧を作成して内容を埋め、ここに追加します。",
  stale: "期限切れ",
  fresh: "最新",
  staleFooter: "担当のボット、またはその上のボットに仕事を依頼しました。",
  line: "{{bot}} · {{when}}",
  asked: "対応中",
  missing: "まだ何もありません",
  sheet: {
    place: "場所",
    file: "「ファイル」の{{file}}",
    app: "アプリ{{app}}のデータ",
    outside: "Novogentの外",
    source: "情報の出どころ",
    freshAt: "最後に正しかった日時",
    keeper: "担当",
    valid: "期限切れになるまで",
    validHint: "期限が過ぎると、ボットが出どころから読み直します。",
    never: "なし",
    hours_other: "{{count}}時間",
    days_other: "{{count}}日間",
    wakes: "新しい項目をボットに知らせる",
    wakesHint: "誰かが追加や変更をすると、ボットが数分以内に確認します。",
    save: "保存",
    remove: "一覧から外す",
    readOnly: "{{bot}}に仕事を依頼できる人が変更できます。",
  },
  saved: "保存しました",
  removed: "一覧から外しました。データそのものは残っています。",
  gone: "その間に変更されました。閉じて開き直してください。",
  failed: "保存できませんでした。もう一度お試しください。",
};
