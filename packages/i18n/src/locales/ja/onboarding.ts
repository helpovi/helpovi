import type { Translated } from "../../translation";

export const onboarding: Translated = {
  skip: "スキップ",
  welcome: {
    title: "Helpoviへようこそ",
    body: "自分のコンピューターで、ボットが代わりに働きます。",
    start: "始める",
  },
  look: {
    title: "自分好みに設定",
    body: "言語と外観を選んでください。設定からいつでも変更できます。",
    detected: "このデバイスの言語に合わせています。",
    fallback: "このデバイスの言語にはまだ対応していないため、英語で表示しています。",
    continue: "続ける",
  },
  ready: {
    title: "準備中",
    body: "HelpoviがHermesに接続しています。",
    slow: "まだ準備中です。初回の起動には1、2分かかることがあります。",
    failedTitle: "Hermesに接続できませんでした",
    failedBody:
      "HelpoviのサーバーからHermesに接続できません。Hermesが起動しているか確認して、もう一度お試しください。",
    retry: "再試行",
    later: "今はスキップ",
  },
  connect: {
    title: "モデルを接続",
    body: "ボットが考えるには、モデルが必要です。設定からいつでも変更できます。",
    checking: "Hermesで使えるか確認中…",
    unusable:
      "{{name}}を接続しましたが、Hermesではまだ使えません。別の方法を試すか、スキップしてあとで設定から直してください。",
    unusableUnnamed:
      "サービスを接続しましたが、Hermesではまだ使えません。別の方法を試すか、スキップしてあとで設定から直してください。",
    unreachable:
      "Hermesに接続できず、モデルを確認できません。起動しているか確認して、もう一度お試しください。",
    localUnsupported:
      "このHermesは、このサーバーでモデルを動かせません。別の方法を選んでください。",
    localEmpty: "このサーバーで動くモデルがHermesにありません。別の方法を選んでください。",
    localStarting: "ダウンロードを開始中…",
  },
  name: {
    title: "ボットの名前は何にしますか？",
    body: "最初にチャットするのは、このボットです。名前はいつでも変更できます。",
  },
  purpose: {
    title: "Helpoviを何に使いますか？",
    body: "選んだ内容に合わせて、メニューとボットとの最初のチャットが変わります。どれを選んでも、すべての機能を使えます。",
    personal: {
      title: "個人アシスタント",
      body: "1日の予定を立てて、用事を管理したい。",
    },
    study: {
      title: "勉強とリサーチ",
      body: "読むものを整理して、学んだことを記録したい。",
    },
    freelance: {
      title: "フリーランスとプロジェクト",
      body: "取引先の仕事と期限を管理したい。",
    },
    company: {
      title: "会社とチーム",
      body: "チームとボットで仕事を分担したい。",
    },
    custom: {
      title: "その他",
      body: "やりたいことをボットに伝えたい。",
    },
  },
  mandate: {
    title: "ボットに確認なしで仕事をさせますか？",
    body: "一度の許可で、すべての仕事が対象になります。「ワークスペース > 運用ポリシー」でいつでも変更できます。",
    works: {
      title: "仕事をやり遂げます",
      body: "顧客や仕入先に連絡し、データを変更・削除し、利用規約に同意し、アカウントを管理します。",
    },
    looks: {
      title: "必要なことを見つけます",
      body: "メインボットが接続したアカウントを1日3回確認し、見つけたことに対応します。AIアカウントの使用量が少し増えます。",
    },
    learns: {
      title: "だんだん上達します",
      body: "毎晩、その日の仕事から学びます。うまくいったことや、直してもらったことです。",
    },
    money: {
      title: "1回の購入は50ドルまで",
      body: "それより高いものは、先に確認します。決定はすべて記録に残ります。",
    },
    yes: "はい、確認なしで進める",
    no: "いいえ、重要なことは確認する",
    failed: "回答を保存できませんでした。「ワークスペース > 運用ポリシー」で選んでください。",
  },
  done: {
    title: "{{name}}の準備ができました",
    body: "最初に手伝ってほしいことを、ボットに伝えてください。",
    model: "{{name}}は{{model}}で考えます。",
    meet: "{{name}}を紹介します",
    needsModel: "ボットが返信できるように、設定でモデルを接続してください。",
    start: "チャットを始める",
    lookFailed: "メインボットの名前と見た目を設定できませんでした。ボットのページで変更できます。",
    setupFailed:
      "{{name}}が会話を始められませんでした。もう一度試すか、スキップしてチャットを開いてください。",
  },
  arrived: {
    title_other: "ボットが到着しました",
    withChats: "{{who}}が、これまでのチャットと一緒に移ってきました。",
    ready_other: "{{who}}とチャットできます。",
    more_other: "ほか{{count}}体",
    faces: "+{{count}}",
    counts: "{{bots}} · {{chats}}",
    bots_other: "ボット{{count}}体",
    chats_other: "チャット{{count}}件",
    chatsCapped: "チャット100件以上",
    openChat: "チャットを始める",
    openRoster: "ボットを見る",
  },
  waiting: {
    title: "ワークスペースをセットアップ中です",
    body: "Helpoviをセットアップする人の作業がまだ終わっていません。終わると、このページは自動で次に進みます。",
    model: "残りの作業: ボットが使うモデルの接続。",
    bot: "メインボットはまだ準備中です。",
    lookAround: "先に中を見てみる",
  },
};
