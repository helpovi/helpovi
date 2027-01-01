import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "設定",
  loadError: "現在、サーバーに接続できません。起動しているか確認して、もう一度お試しください。",
  hermesOffline: "現在、Hermesに接続できません。起動しているか確認して、もう一度お試しください。",
  repair: {
    intro:
      "修復では、Hermesを探し直し、ゲートウェイサービスをアップデートして、接続を確認します。ワークスペースのデータは変わりません。",
    start: "接続を修復",
    running: "修復中…",
    reason: "Hermesからのメッセージ",
    done: "修復しました。HelpoviからHermesに再び接続できます。",
    restarting: "修復しました。反映するため、Helpoviを再起動中…",
    notDone: "HelpoviからまだHermesに接続できません。原因は、上の最後の手順に表示されています。",
    failed: "修復が途中で止まりました。もう一度お試しください。",
    notInstalled: "このサーバーは、Helpoviが修復できる方法でインストールされていません。",
  },
  readOnly: "変更できるのはオーナーだけです。",
  mainBot: {
    fallback: "メインボット",
  },
  sections: {
    label: "設定の項目",
    setup: "セットアップ",
    account: "アカウント",
    company: "ワークスペース",
    models: "モデル",
    notifications: "通知",
    security: "セキュリティ",
    assistants: "AIアシスタント",
    remoteAccess: "リモートアクセス",
    backups: "バックアップ",
    memory: "メモリ",
    server: "サーバー",
    changes: "変更履歴",
    deleted: "削除済み",
    about: "Helpoviについて",
  },
  groups: {
    you: "自分",
    workspace: "ワークスペースとボット",
    server: "サーバーとアクセス",
  },
  search: {
    label: "設定を検索",
    results: "見つかった設定",
    found_other: "{{count}}件の設定が見つかりました",
    none: "一致する設定はありません。別の言葉でお試しください。",
    everywhere: "Helpovi全体を検索",
  },
  frame: {
    person: "{{name}}、{{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_other: "{{count}}件のサービス",
    quiet: "サイレント時間: {{start}}〜{{end}}",
    devices_other: "{{count}}台のデバイス",
    version: "バージョン{{version}}",
    serverHealthy: "正常",
    serverDegraded: "要確認",
    serverUnreachable: "Hermesに接続できません",
  },
  account: {
    title: "アカウント",
    intro: "名前と画像は、このワークスペースのメンバーに表示されます。",
  },
  company: {
    title: "ワークスペース",
    intro: "名前、色、ロゴは、このワークスペースの全員に同じものが表示されます。",
    name: "名前",
    nameHint: "ワークスペースのアイコンの横、メニュー、「ワークスペース」ページに表示されます。",
    nameFailed: "名前を保存できませんでした。もう一度お試しください。",
    saveName: "名前を保存",
    timeZone: "タイムゾーン",
    timeZoneNote:
      "新しいルーティンと週間レポートに、このタイムゾーンを使います。すでにあるルーティンのタイムゾーンは変わりません。",
    timeZoneFailed: "タイムゾーンを保存できませんでした。もう一度お試しください。",
    contents: "このワークスペースの内容",
    teams: "チーム",
    budget: "予算",
    monthlyLimit: "月の上限",
    noLimit: "なし",
    spent: "今月の支出",
    spentShare: "{{spent}} · {{share}}%",
  },
  rows: {
    models: "モデル",
    modelsNone: "まだありません",
    bots: "ボット",
    people: "メンバー",
    transfer: "移行と引き継ぎ",
    backupsOn: "オン",
    backupsOff: "オフ",
  },
  chat: {
    title: "チャット",
    steps: "作業中の手順を表示",
    stepsNote: "オフにすると、最新の手順だけが表示されます。タップするとすべて見られます。",
    lookout: "作業中のひとことメモ",
    lookoutNote:
      "ボットが長めの作業を終えると、チャットを軽く見直して、見落とすと困ることを1つだけ知らせる場合があります。見直しには、そのボットのモデルを使います。",
    suggest: "次のメッセージを提案",
    suggestNote:
      "返信のあと、空のメッセージ欄に次に聞きそうなことが表示されます。送信するまで何も送られません。提案のたびにボットのモデルへ短いリクエストが1回増え、少し費用がかかります。",
  },
  appearance: {
    title: "外観",
    theme: "テーマ",
    system: "システム",
    light: "ライト",
    dark: "ダーク",
    sample: "あ",
    textSize: "文字サイズ",
    small: "小さい文字",
    default: "標準の文字サイズ",
    large: "大きい文字",
    larger: "さらに大きい文字",
    largest: "最大の文字",
    note: "アカウントに保存されるため、ログインしたどのデバイスでも同じ外観になります。",
    columnsNote: "ページだけが画面に残ります。{{keys}}で戻せます",
    companyColour: "ワークスペースの色",
    companyColourNote:
      "メニューの一番上のアイコンが、全員にこの色で表示されます。ほかのワークスペースと見分けやすい色を選んでください。",
    companyColourFailed: "色を変更できませんでした。もう一度お試しください。",
    companyLogo: "ワークスペースのロゴ",
    companyLogoNote:
      "大きい画面の左側、ブラウザのタブ、デスクトップアプリのワークスペース一覧で、全員に表示されます。",
    companyLogoFailed: "ロゴを変更できませんでした。もう一度お試しください。",
  },
  picture: {
    choose: "画像を選択",
    change: "変更",
    remove: "削除",
    unreadable:
      "このファイルは画像として読み込めません。PNG、JPEG、WebP、SVGのいずれかを選んでください。",
  },
  profile: {
    title: "プロフィール",
    picture: "プロフィール画像",
    pictureNote: "名前の横に、このワークスペースの全員に表示されます。",
    pictureFailed: "画像を変更できませんでした。もう一度お試しください。",
    name: "名前",
    nameHint: "このワークスペースのメンバーに表示される名前です。",
    nameEmpty: "名前を入力してください。",
    nameFailed: "名前を変更できませんでした。もう一度お試しください。",
    save: "保存",
    email: "メールアドレス",
  },
  language: {
    title: "言語",
    beta: "{{name}}（ベータ版）",
  },
  timeZone: {
    title: "タイムゾーン",
    note: "時刻の表示と設定に、このタイムゾーンを使います。",
    device: "自動（{{zone}}）",
    server: "サーバーのタイムゾーン",
    company: "ワークスペースのタイムゾーン",
  },
  signOut: "ログアウト",
  signingOut: "ログアウト中…",
  signOutFailed: "ログアウトできませんでした。接続を確認して、もう一度お試しください。",
  backups: {
    title: "バックアップ",
    intro:
      "スケジュールに沿って、ワークスペースのデータ、アカウント、作業フォルダ、メモリをバックアップします。接続中の各コンピューターのボット、会話、ルーティンも含まれます。",
    unavailable:
      "このサーバーはインストールフォルダなしで動いているため、バックアップを作成しません。Helpoviを停止して、データフォルダを自分でコピーしてください。",
    unavailableRestore:
      "以前の状態に戻すには、Helpoviを停止し、自分でコピーしたデータフォルダを戻してから、起動し直してください。",
    off: {
      title: "ワークスペースを定期的にバックアップ",
      body: "バックアップは、自分だけが持つ復旧キーで暗号化されます。キーがなければ、Helpoviを含め誰もバックアップを開けません。",
      start: "バックアップをオンにする",
      bodyKept:
        "バックアップには、以前保存した復旧キーが引き続き使われます。もう手元にない場合は、新しいキーを作成してください。",
      resume: "保存したキーでオンにする",
    },
    key: {
      title: "復旧キー",
      body: "パスワードマネージャーに保存するか、印刷して安全な場所に保管してください。これから作成するバックアップは、すべてこのキーで開けます。Helpoviはキーを保存しないため、もう一度表示することはできません。",
      replacing:
        "これまでのバックアップは、古いキーでしか開けません。残っている間は、古いキーも保管してください。",
      copy: "コピー",
      copied: "コピーしました",
      save: "ファイルに保存",
      fileName: "helpovi-recovery-key.txt",
      fileText:
        "# Helpoviの復旧キー\n# このキーで作成したバックアップを開けます: helpovi restore --key-file <このファイル>、または age -d -i <このファイル>\n{{key}}\n",
      saved: "復旧キーを保存しました",
      turnOn: "バックアップをオンにする",
      useNew: "新しいキーを使用",
      cancel: "キャンセル",
      failed: "キーを作成できませんでした。もう一度お試しください。",
      gone: "このあとに別の復旧キーが作成されたため、このキーはバックアップに使われていません。新しいキーを作成して保存してください。",
    },
    status: {
      title: "状態",
      last: "前回のバックアップ",
      never: "まだありません",
      next: "次回のバックアップ",
      soon: "数分以内",
      running: "バックアップ中",
      now: "今すぐバックアップ",
      failed: "前回のバックアップに失敗しました",
    },
    steps: {
      hermes: "ボットをバックアップ中",
      database: "Helpoviのデータをバックアップ中",
      memory: "メモリをバックアップ中",
      archive: "バックアップを暗号化中",
      folder: "フォルダにコピー中",
      s3: "ストレージにアップロード中",
    },
    problems: {
      off: "バックアップの復旧キーがまだありません。",
      notInstalled: "このサーバーはバックアップを作成しません。",
      busy: "別のバックアップまたは復元が進行中です。終わってから、もう一度お試しください。",
      changed:
        "バックアップの作成中にボットが作業していたため、保存していません。作業が終わってから、もう一度お試しください。",
      hermes:
        "Hermesをバックアップできませんでした。起動しているか確認して、もう一度お試しください。",
      database: "Helpoviのデータを読み込めませんでした。",
      archive:
        "バックアップを書き込めませんでした。サーバーのディスクの空き容量を確認してください。",
    },
    missingMachines:
      "前回のバックアップには、ペアリング済みのコンピューターのデータが一部含まれていません。ワークスペースを復元する前に、コンピューターを接続し直して、もう一度バックアップしてください。",
    missingMemory:
      "メモリのサービスが動いていなかったため、前回のバックアップにメモリのデータベースが含まれていません。状態は「設定 > メモリ」で確認できます。",
    missingHermesFiles:
      "前回のバックアップには、Hermesの一部のファイルが含まれていません。それ以外は保存されています。",
    missingMemoryElsewhere:
      "メモリは独立したサービスとして動いていて、Helpoviはここからバックアップできないため、そのデータベースは含まれません。動いている場所でバックアップしてください。復元してもそのままです。",
    sameVolume:
      "Helpoviはコンテナで動いていて、これらのバックアップはワークスペースと同じボリュームにあります。そのボリュームが失われると、バックアップも失われます。下の「S3ストレージにコピー」を設定するか、ダウンロードして別の場所に保管してください。",
    leftOut: {
      title: "バックアップに含まれないもの",
      signIns: "ボットがブラウザでログインしているサイト。復元後にもう一度ログインさせてください。",
      downloads:
        "ローカルモデル、プログラム、キャッシュなど、ボットのツールが再ダウンロードできるもの。復元後の最初の使用は時間がかかります。",
      memory: "Helpoviが自分で動かしていないメモリサービスのデータベース。",
    },
    folderFailed: "前回のバックアップをフォルダにコピーできませんでした。",
    s3Failed: "前回のバックアップをストレージにアップロードできませんでした。",
    kept: {
      title: "サーバー上",
      footer:
        "サーバーの{{location}}にあります。保存先ごとに、新しいものから{{count}}件が残ります。",
      incomplete: "不完全なバックアップ",
      memory: "メモリを含む",
      beforeRestore: "復元前に作成",
      download: "バックアップをダウンロード（{{date}}）",
      none: "最初のバックアップが完了すると、ここに表示されます。",
    },
    schedule: {
      title: "スケジュール",
      shortcuts: "ショートカット",
      nightly: "毎晩4:00",
      sixHours: "6時間ごと",
      hourly: "1時間ごと",
      weekly: "毎週日曜日 4:00",
      custom: "カスタム",
      clock: "サーバーのタイムゾーン（{{zone}}）の時刻です。",
      label: "cron式",
      hint: "分、時、日、月、曜日の順に指定します。時刻はサーバーのタイムゾーン（{{zone}}）に従います。",
      next: "次回: {{runs}}。",
      invalid:
        "このスケジュールは実行できません。5つの項目を入力してください。例: 毎晩4:00は 0 4 * * *",
      save: "保存",
      footer:
        "サーバーの停止中に実行できなかったバックアップは、起動後すぐに作成されます。「今すぐバックアップ」なら、いつでも作成できます。",
    },
    keep: {
      title: "保存数",
      label: "保存先ごとに残すバックアップの数",
      roomLabel: "保存先ごとの容量の上限（GB）",
      roomHint:
        "上限を設けない場合は空欄にしてください。古いものから削除されます。最新のバックアップは、上限を超えていても残ります。",
      roomInvalid: "GB単位の整数を入力するか、空欄にしてください。",
      hint: "新しいバックアップを作成すると、一番古いものが削除されます。",
      invalid: "1から{{max}}までの整数を入力してください。",
      save: "保存",
    },
    folder: {
      title: "フォルダにコピー",
      footer:
        "別のディスクや、同期アプリがアップロードするフォルダなど、サーバーのコンピューターにあるフォルダを指定します。バックアップのたびに、そこにもコピーされます。",
      label: "フォルダ",
      hint: "既存のフォルダのフルパス。例: /mnt/backup/helpovi",
      none: "なし",
      save: "保存",
      remove: "コピーを停止",
      unwritable:
        "このフォルダに書き込めません。フォルダが存在し、サーバーに書き込み権限があるか確認してください。",
    },
    s3: {
      title: "S3ストレージにコピー",
      footer:
        "Amazon S3、Cloudflare R2、Backblaze B2など、S3 APIに対応したストレージを使えます。バックアップのたびに、暗号化してそこにもアップロードします。",
      endpoint: "エンドポイント",
      endpointHint:
        "例: https://<account>.r2.cloudflarestorage.com、https://s3.eu-central-1.amazonaws.com",
      region: "リージョン",
      regionHint: "Cloudflare R2の場合はauto",
      bucket: "バケット",
      prefix: "バケット内のフォルダ",
      prefixHint: "任意。末尾に/を付けます。例: helpovi/",
      accessKeyId: "アクセスキーID",
      secretAccessKey: "シークレットアクセスキー",
      secretKept: "保存済みのキーを使う場合は空欄にします",
      save: "確認して保存",
      remove: "アップロードを停止",
      refused:
        "ストレージがキーを受け付けませんでした（{{code}}）。バケットとキーの権限を確認してください。",
      unreachable: "ストレージに接続できませんでした。エンドポイントを確認してください。",
      needsSecret: "シークレットアクセスキーを入力してください。",
    },
    recovery: {
      title: "復旧キー",
      newKey: "新しい復旧キーを作成",
      newKeyHint: "今のキーをほかの人に見られた可能性があるとき",
    },
    turnOff: "バックアップをオフにする",
    turnedOff: "バックアップをオフにしました",
    undo: "元に戻す",
    saved: "バックアップの設定を保存しました",
    row: {
      failed: "前回のバックアップに失敗",
      copyFailed: "前回のコピーに失敗",
    },
    tell: {
      title: "バックアップできていません",
      copyTitle: "バックアップをコピーできていません",
      body: "{{why}}次の予定時刻にもう一度試します。必要な対応は[設定 > バックアップ](/settings/backups)で確認できます。",
    },
    restore: {
      title: "復元",
      footer:
        "復元を元に戻せるように、まずこのサーバーをバックアップします。復元すると、ワークスペースのデータが置き換わり、全員がログアウトされます。バックアップのあとにメンバーから取り消したボットのアクセス権は、復元しても戻りません。新しいコンピューターでは、最初はオーナーだけが自分のボットを使えます。「組織図」の「組織図の最近の変更」で元に戻すと、全員のボットが一度に戻ります。",
      pairing:
        "ペアリング済みの各コンピューターで、Helpoviデスクトップアプリを開いてください。復元したバックアップに含まれるそのコンピューターのアーカイブと、ワークスペースで発行した新しいペアリングコードを使います。",
      start: "バックアップを復元",
      startHint: "サーバー、フォルダ、ストレージ、またはこのデバイスのファイルから",
      container:
        "Helpoviはコンテナで動いています。復元するとコンテナが停止し、再び起動するときにバックアップを反映します。再起動ポリシーがオフでなければ、DockerとCoolifyは自動で起動します。オフの場合は自分で起動してください。",
      noService: {
        title: "このサーバーは自動で再起動できません",
        body: "バックアップを復元するときはHelpoviが停止しますが、この環境には再起動するサービスがありません。サーバーのコンピューターで、バックアップファイルを指定してhelpovi restoreを実行してください。",
      },
      last: "前回の復元",
      stages: {
        fetching: "ストレージからバックアップをダウンロード中",
        opening: "バックアップを開いています",
        undoPoint: "元に戻せるように、現在の状態をバックアップ中",
        stopping: "Helpoviとボットを停止中",
        hermes: "ボットを復元中",
        database: "Helpoviのデータを復元中",
        workspace: "作業フォルダを復元中",
        memory: "メモリを復元中",
        starting: "Helpoviを再起動中",
      },
      restarting:
        "復元のため、Helpoviは停止しています。再び起動すると、このページは自動で先に進みます。",
      done: "このサーバーをバックアップから復元しました（{{date}}）。",
      undo: "元に戻すには、復元前に作成したバックアップ（{{backup}}）を同じ復旧キーで復元してください。",
      changedUndo:
        "バックアップの一部だけが復元されています。元の状態に戻すには、復元前に作成したバックアップ（{{backup}}）を同じ復旧キーで復元してください。",
      hermesNote: "Hermesの一部のファイルは復元されませんでした。",
      hermesSays: "Hermesからのメッセージ",
      workspaceAside: "元の作業フォルダは、サーバーの{{folder}}に移しました。",
      memoryFailed: "メモリを復元できませんでした。必要な対応は「設定 > メモリ」で確認できます。",
      signIn:
        "Helpoviがバックアップ時のアカウントで起動しました。復元の結果を見るには、当時のアカウントとパスワードでログインしてください。",
      signInAction: "ログイン",
      notBack:
        "Helpoviはまだ戻っていません。数分後にこのページを再読み込みしてください。それでも戻らない場合は、サーバーのコンピューターでHelpoviか、それが動くコンテナを起動してください。",
      problems: {
        notInstalled: "このサーバーには、復元できるインストールがありません。",
        noService:
          "復元後にこのサーバーを再起動するサービスがありません。サーバーのコンピューターでhelpovi restoreを実行してください。",
        busy: "バックアップまたは別の復元が進行中です。終わってから、もう一度お試しください。",
        updating: "Hermesをアップデート中です。終わってから復元してください。",
        noFile: "バックアップが元の場所にありません。もう一度選んでください。",
        fetch:
          "ストレージからバックアップをダウンロードできませんでした。「S3ストレージにコピー」の設定を確認して、もう一度お試しください。",
        wrongKey: "この復旧キーでは、バックアップを開けません。",
        notABackup:
          "このバックアップを確認できませんでした。別の完全なバックアップを選んでください。",
        otherVersion:
          "このバックアップは、より新しいバージョンのHelpoviまたはHermesで作成されたため、何も変更していません。先にここのHelpoviをアップデートしてから、復元してください。",
        otherAccess:
          "このバックアップ以降にアカウントか権限が変更されたか、別のワークスペースのものであるため、何も変更していません。誰かがアカウントを作成する前に、新しい空のHelpoviに復元してください。",
        undoPoint: "現在のデータを先にバックアップできなかったため、何も復元されていません。",
        hermesRefused:
          "Hermesがバックアップを受け付けなかったため、何も復元されていません。このHelpoviに変更はありません。",
        failed: "復元が途中で止まりました。",
        lost: "復元は終了しましたが、結果を確認できませんでした。",
      },
      sheet: {
        title: "バックアップを復元",
        description: "選んだバックアップで、このサーバーのワークスペースのデータが置き換わります。",
        backup: "バックアップ",
        choose: "バックアップを選択",
        loadFailed: "現在、バックアップの一覧を表示できません。",
        none: "まだバックアップはありません。このデバイスからアップロードしてください。",
        incomplete:
          "ワークスペースの復元には、完全なバックアップが必要です。別のバックアップを選ぶか、ファイルをアップロードしてください。",
        unverified: "未確認",
        checkOnOpen:
          "このファイルはまだ確認されていません。データを置き換える前に、復旧キーを使って確認します。",
        places: {
          here: "サーバー上",
          folder: "フォルダ内",
          s3: "ストレージ内",
        },
        unread: {
          folder:
            "コピー先のフォルダを読み込めなかったため、そこにあるバックアップは表示されていません。",
          s3: "ストレージに接続できなかったため、そこにあるバックアップは表示されていません。",
        },
        upload: "バックアップファイルをアップロード",
        uploading: "{{name}}をアップロード中: {{percent}}",
        uploaded: "このデバイスから: {{name}}",
        uploadFailed: "アップロードが止まりました。もう一度お試しください。",
        uploadNoRoom:
          "サーバーのディスクに、このバックアップを保存できる空き容量がありません。空き容量を増やして、もう一度お試しください。",
        cancelUpload: "アップロードをキャンセル",
        key: "復旧キー",
        keyHint:
          "バックアップをオンにしたときに保存したキーです。AGE-SECRET-KEY-PQ-1で始まります。",
        warning:
          "現在のデータをバックアップしてから置き換え、全員をログアウトします。再起動したら、バックアップに含まれるアカウントでログインしてください。",
        run: "復元",
      },
    },
    moving: {
      title: "別のコンピューターへの移行",
      steps:
        "完全なバックアップを作成して、古いサーバーをオフにし、ボットが1か所だけで動くようにします。新しいコンピューターに同じバージョンのHelpoviをインストールします。そこで誰かがアカウントを作成する前に、バックアップのファイルと復旧キーを指定してhelpovi restoreを実行します。",
    },
  },
  remoteAccess: {
    title: "リモートアクセス",
    intro:
      "自宅、職場、外出先のスマートフォンやほかのコンピューターから、このHelpoviに接続する方法です。",
    now: "現在",
    alsoAt: "次のアドレスでも開けます: {{addresses}}。",
    reach: {
      checking: "開けるか確認中",
      open: "開けます",
      silent: "開けません",
      silentWith: {
        cloudflare:
          "Helpoviがトンネルの再起動を試みました。このコンピューターのインターネット接続と、Cloudflareアカウントのドメインを確認してください。",
        cloudflareToken:
          "Cloudflareのダッシュボードで、トンネルが接続されていることと、Public Hostnameがこのコンピューターを指していることを確認してください。",
        tailscale: "このコンピューターでTailscaleが接続されているか確認してください。",
        proxy: "プロキシが動作中で、このアドレスをHelpoviに転送しているか確認してください。",
        local: "このコンピューターからしか開けません。",
        lan: "同じネットワークのデバイスからしか開けません。",
      },
      again: "もう一度確認",
    },
    choose: "変更先",
    kinds: {
      local: "このコンピューターのみ",
      lan: "ローカルネットワーク",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel（トークン使用）",
      tailscale: "Tailscale",
      proxy: "独自ドメインとリバースプロキシ",
    },
    hints: {
      local: "このコンピューターでのみ、{{address}}で開けます。",
      lan: "同じネットワークのデバイスから{{address}}で開けます。パスキーと通知にはHTTPSが必要なため、パスワードでログインしてください。",
      lanNone: "このコンピューターには、ローカルネットワークのアドレスがありません。",
      cloudflare:
        "どこからでも使うなら、この方法がおすすめです。ポートを開けずに、独自ドメインの固定のhttpsアドレスを使えます。そのドメインを登録したCloudflareアカウントが必要です。",
      cloudflareToken:
        "Cloudflareのダッシュボードで作成したトンネルを使います。トークンをここに貼り付けてください。",
      tailscaleReady: "Tailscaleがオンの間、tailnetのデバイスからhttps://{{name}}で開けます。",
      tailscaleStopped:
        "Tailscaleはこのコンピューターにインストールされていますが、接続されていません。",
      tailscaleMissing: "Tailscaleはこのコンピューターにインストールされていません。",
      proxy: "このコンピューターの手前で動かすCaddy、nginxなどのリバースプロキシを使います。",
    },
    hostname: "独自ドメインのアドレス",
    hostnameHint:
      "https://を付けずに入力します。例: helpovi.example.com。ドメインはCloudflareアカウントに登録されている必要があります。",
    signedIn: "このコンピューターはCloudflareにログイン済みです。",
    signInFirst:
      "最初にCloudflareへのログインが必要です。ここに表示されるリンクを開き、ドメインを選んで承認してください。",
    tokenSteps:
      "CloudflareのダッシュボードでZero Trust > Networks > Tunnelsを開き、トンネル（Cloudflared）を作成します。サービスがhttp://127.0.0.1:{{port}}のpublic hostnameを追加し、表示されるインストールコマンドからトークンをコピーしてください。--tokenのあとに続く長い文字列です。",
    tokenStepsSocket:
      "CloudflareのダッシュボードでZero Trust > Networks > Tunnelsを開き、トンネル（Cloudflared）を作成します。サービスがunix:{{socket}}のpublic hostnameを追加し、表示されるインストールコマンドからトークンをコピーしてください。--tokenのあとに続く長い文字列です。",
    token: "トンネルのトークン",
    tokenHint: "このコンピューターに保存され、読み取れるのはHelpoviだけです。",
    proxyUrl: "アクセス用のアドレス",
    proxyUrlHint: "例: https://helpovi.example.com",
    remoteProxy: "プロキシは別のコンピューターで動いている",
    remoteProxyHint:
      "オンにすると、Helpoviはこのコンピューターだけでなく、ネットワークからの接続も受け付けます。",
    proxyAddress: "プロキシのコンピューターのIPアドレス",
    proxyAddressHint:
      "例: 192.168.1.10。Helpoviはアクセス元ごとにログインの試行回数を制限します。アクセス元の情報は、このアドレスから届いたものだけを信頼します。",
    onlyThere:
      "変更するとこのデバイスの接続が切れるおそれがあるため、Helpoviが動いているコンピューターでのみ変更できます。",
    onlyThereHow:
      "そのコンピューターで{{address}}を開いてください。画面のないサーバーでは、helpovi connectを実行してください。",
    leaving:
      "変更後、スマートフォンやほかのコンピューターからは{{address}}を開けなくなります。代わりに{{next}}を開きます。",
    leavingAll:
      "変更後、スマートフォンやほかのコンピューターからは{{address}}を開けなくなります。Helpoviはこのコンピューターでのみ開けます。",
    passkeys:
      "パスキーは、作成したアドレスでしか使えません。新しいアドレスでは、一度パスワードでログインしてからパスキーを追加してください。",
    apply: "適用",
    applying: "適用中…",
    stop: "停止",
    stopped: "停止しました。何も変更されていません。",
    steps: {
      download: "cloudflaredをダウンロード中",
      signIn: "Cloudflareへのログインを待っています",
      tunnel: "トンネルをセットアップ中",
      route: "アドレスをトンネルに割り当て中",
      serve: "tailnetのアドレスをオンにしています",
    },
    starting: "開始中",
    signInTitle: "Cloudflareにログイン",
    signInBody:
      "ログインページを開き、ドメインを選んで承認してください。承認すると、このページは自動で先に進みます。リンクはどのデバイスでも開けます。",
    signInOpen: "Cloudflareのログインを開く",
    restarting: "保存しました。新しいアドレスでHelpoviを再起動中…",
    back: "リモートアクセスを変更しました。Helpoviは{{address}}で開けます。",
    later: "保存しました。次にHelpoviを起動したときに反映されます。",
    timeout: "Helpoviがまだ起動していません。少し待ってから、このページを再読み込みしてください。",
    proxySettings: "この設定をプロキシに追加してください。{{folder}}にも保存されています。",
    done: "完了",
    tryAgain: "再試行",
    replaceRecord: "ここに向ける",
    notInstalled:
      "このHelpoviは、コンテナなど、インストーラーを使わない環境で動いています。アドレスはその環境で設定します。",
    answersAt: "次のアドレスで開けます: {{addresses}}。",
    problems: {
      busy: "別の変更が進行中です。終わってから、もう一度お試しください。",
      notInstalled:
        "このHelpoviはインストーラーを使わずに動いているため、アドレスは実行環境で設定します。",
      hostname: "helpovi.example.comのように、https://を付けずに入力してください。",
      token: "トンネルのトークンではないようです。",
      proxyUrl: "https://helpovi.example.comのように、アドレス全体を入力してください。",
      proxyAddress: "192.168.1.10のように、IPアドレスを入力してください。",
      noLanAddress: "このコンピューターには、ローカルネットワークのアドレスがありません。",
      download:
        "cloudflaredをダウンロードできませんでした。このコンピューターのインターネット接続を確認して、もう一度お試しください。",
      signIn:
        "Cloudflareへのログインが完了しませんでした。もう一度試して、開いたページで承認してください。",
      tunnel:
        "Cloudflareでトンネルを作成できませんでした。少し待ってから、もう一度お試しください。",
      recordExists: "{{host}}は、すでに別の場所に向いています。このトンネルに向けますか？",
      route:
        "Cloudflareでアドレスを作成できませんでした。ログインしたCloudflareアカウントにドメインが登録されているか確認してください。",
      tailscaleMissing:
        "Tailscaleがこのコンピューターにインストールされていません。tailscale.comからインストールして接続し、もう一度お試しください。",
      tailscaleStopped:
        "Tailscaleはインストールされていますが、接続されていません。接続して、もう一度お試しください。",
      addressUsed:
        "このアドレスは別のワークスペースで使われています。別のホスト名を選んでください。",
      tailscaleServe:
        "Tailscaleでアドレスをオンにできませんでした。Tailscaleの管理コンソールで、tailnetのHTTPSをオンにする必要があるかもしれません。",
      failed: "リモートアクセスを変更できませんでした。もう一度お試しください。",
    },
  },
  keepAwake: {
    title: "このコンピューターをスリープさせない",
    off: "オフ",
    offHint: "ボットの作業中でも、コンピューターの設定どおりにスリープします。",
    working: "ボットの作業中",
    workingHint: "このコンピューターのボットが1体でも作業している間は、スリープしません。",
    always: "常に",
    alwaysHint: "Helpoviの起動中は、スリープしません。",
    holding: "現在、スリープを防いでいます。",
    resting: "現在、スリープを防いでいません。",
    lid: "ふたを閉じた場合は、この設定でもスリープします。",
    notHere:
      "Helpoviがコンテナで動いているため、ここからはスリープを防げません。コンテナを動かしているコンピューターで、スリープを設定してください。",
    failed: "変更できませんでした。もう一度お試しください。",
  },
  health: {
    title: "動作状況",
    logs: "ログ",
    logsLine: "Hermesとこのサーバーの動作の記録",
    hermesLogs: "このコンピューターでのHermesの記録",
    issues: "設定の問題",
    issuesNone: "このコンピューターのボットの設定に、問題は見つかっていません。",
    issuesCount_other: "{{count}}件の問題",
    issuesFailed: "設定の問題を読み込めませんでした。",
    codex:
      "OpenAIのモデルでは、HermesではなくCodexがこのボットの返信を作成しています。Helpoviはこの使い方に対応していないため、ボットはメモリやHelpoviのツールを使えません。",
    codexLeave: "Hermesを使用",
    codexLeaveFor: "{{name}}でHermesを使用",
    codexLeft: "次の返信から、{{name}}はHermesを使います",
    codexFailed: "変更できませんでした。もう一度お試しください。",
    error: "エラー",
    warning: "警告",
    audit: "セキュリティチェック",
    auditRun: "今すぐ確認",
    auditRunning: "Hermesが使うパッケージを確認中…",
    auditNever: "まだ確認していません",
    auditClean_other: "{{count}}個のパッケージに既知の脆弱性はありません",
    auditFound_other: "既知の脆弱性{{count}}件（{{components}}個のパッケージを確認）",
    auditAt: "最終確認: {{day}} {{time}}",
    auditFailed: "確認が完了しませんでした。Hermesからのメッセージ:",
    auditStartFailed: "確認を開始できませんでした。もう一度お試しください。",
    auditPrivacy:
      "このコンピューターで、Hermes、プラグイン、デフォルトのボットの連携が使うパッケージを確認します。公開の脆弱性データベースOSV.devに送信するのは、パッケージの名前とバージョンだけです。",
    fixedIn: "修正済みのバージョン: {{versions}}",
    noFix: "修正済みのバージョンはまだありません",
    severity: {
      critical: "緊急",
      high: "高",
      moderate: "中",
      low: "低",
      unknown: "未評価",
    },
  },
  problems: {
    what: {
      value: "設定「{{setting}}」にHermesが使えない値があります: {{now}}。",
      hidden: "設定「{{setting}}」にHermesが使えない値があります。",
      timezone:
        "このボットのタイムゾーン「{{now}}」は存在しないため、時刻とルーティンはサーバーの時刻を使います。",
      list: "設定「{{setting}}」はリストを文字列として持っているため、Hermesは無視します: {{now}}",
      misplaced: "設定「{{setting}}」がHermesが読まない場所にあります。",
      twice: "設定「{{setting}}」が2つあり、Hermesは片方しか読みません。",
      differs:
        "設定「{{setting}}」に異なる値が2つあります: このボットのモデルが使う{{next}}と、Hermesが読まない{{now}}。",
      servers: "このボットが使えるモデルサーバーの一覧に誤りがあります。",
      backup:
        "このボットの予備のモデルが正しく設定されていないため、メインのモデルが失敗しても代わらないことがあります。",
      unreadable: "このボットの設定を読み取れないため、回答しないことがあります。",
      other: "このボットの設定に問題があります。",
    },
    repair: {
      usual: "「修復」でHermesの元の値に戻します: {{next}}。",
      cleared: "「修復」でこの値を削除し、Hermesは値なしで動きます。",
      timezone: "「修復」で削除し、ボットはサーバーのタイムゾーンを使います。",
      list: "「修復」で文字列をその中身のリストに変換し、以後有効になります: {{next}}",
      twice: "「修復」でHermesが読まないほうを削除します。ほかは何も変わりません。",
    },
    fix: "修復",
    fixFor: "{{name}}のこの設定を修復",
    fixed: "{{name}}の設定を修復しました",
    stays: "Hermesは{{name}}の設定にまだこの問題を検出しています",
    fixFailed: "修復できませんでした。もう一度お試しください。",
    undoFailed: "以前の値に戻せませんでした。もう一度お試しください。",
    ask: "ボットに直してもらう",
    askFor: "{{name}}のこの設定をボットに直してもらう",
    mainOut:
      "現在、メインボット{{bot}}に依頼できません。サーバーのHermesへの接続を直してから、もう一度お試しください。",
    details: "詳細",
    message:
      "Hermesが{{name}}の設定に問題を検出しました。直して。まず設定を確認し、元に戻せるように設定の操作で変更して、そのあと問題がなくなったか確認して。変更する権限がない場合や、2つの値が異なりどちらが正しいかわからない場合は、何も変えずに、どうすればよいかをわかりやすく教えて。Hermesの内容は次のとおりです:",
  },
  logs: {
    title: "ログ",
    intro:
      "最近の記録です。一番下が最新です。ボットが読み書きした内容が含まれることがあるため、自分にだけ表示されます。",
    source: "ログ",
    bot: "ボット",
    level: "レベル",
    search: "検索",
    searchHint: "入力した言葉を含む行だけを表示します。",
    refresh: "更新",
    sources: {
      errors: "エラー",
      agent: "ボットの作業",
      gateway: "ゲートウェイ",
      mcp: "連携",
      update: "Hermesのアップデート",
      server: "Helpoviサーバー",
    },
    levels: {
      all: "すべて",
      info: "情報",
      warning: "警告",
      error: "エラー",
    },
    lines: "ログの行",
    empty: "一致する行はありません。",
    noServerLog:
      "このサーバーはサービスとしてインストールされていないため、ログはHelpoviを起動した場所にあります。",
    failed: "ログを読み込めませんでした。",
  },
  server: {
    title: "サーバー",
    intro: "このコンピューターでのHermesの動作状況です。",
    status: "状態",
    healthy: "正常",
    degraded: "要確認",
    hermes: "Hermes",
    plugin: "Helpoviプラグイン",
    pluginOff: "オフ",
    pluginStopped:
      "プラグインをオンにするまで、ワークスペースの機能は表示されません。チャットで{{name}}に、Hermesのhelpoviプラグインをオンにするよう頼んでください。",
    background: "メッセージアプリとルーティン",
    running: "動作中",
    stopped: "停止中",
    backgroundStopped:
      "再び動き出すまで、ルーティンとメッセージアプリは止まったままです。チャットで{{name}}に、起動するよう頼んでください。",
    storage: "ストレージ",
    storageOk: "正常",
    storageDegraded: "要確認",
    unknown: "不明",
    apps: "メッセージアプリ",
    appsCount: "{{configured}}個中{{connected}}個が接続中",
    memory: "RAM",
    disk: "ディスク",
    free: "{{total}}中{{free}}空き",
    memoryElevated: "RAMの空きが少なくなっています。ボットの動作が遅くなることがあります。",
    memoryCritical:
      "RAMの空きがほとんどありません。空きができるまで、Hermesが停止することがあります。",
    diskElevated: "ディスクの空き容量が少なくなっています。",
    diskCritical:
      "ディスクの空き容量がほとんどありません。空き容量を増やすまで、新しい作業を保存できないことがあります。",
    data: "Hermesのデータの保存場所",
    dataLine:
      "このコンピューターのチャット、メモリ、ルーティン、タスクのボードがここに保存されます。",
    update: "Hermesのアップデート",
    checking: "確認中…",
    upToDate: "最新の状態です",
    updateAvailable: "新しいHermesがあります",
    behind_other: "未反映の変更が{{count}}件",
    updateUnknown: "現在、アップデートを確認できません。",
  },
  workspaces: {
    title: "このサーバーのほかのワークスペース",
    refresh: "ワークスペースを更新",
    loadFailed: "ワークスペースの一覧を読み込めませんでした。一覧を更新してください。",
    empty: "このサーバーにあるワークスペースは、これだけです。",
    name: "新しいワークスペースの名前",
    hint: "アカウント、ボット、ファイルは、ワークスペースごとに分かれています。",
    invalid: "1〜80文字の名前を入力してください。",
    create: "ワークスペースを作成",
    making:
      "1分ほどかかることがあります。終わると自動で開きます。このページを離れても準備は続き、ワークスペースは設定から開けます。",
    steps: {
      hermes: "Hermes内の専用の場所",
      plugin: "HermesとHelpoviの接続",
      start: "データベースと最初の起動",
    },
    createFailed:
      "ワークスペースを作成できたか確認できませんでした。もう一度試す前に、一覧を確認してください。",
    open: "開く",
    openNamed: "{{name}}を開く",
    openFailed: "ワークスペースを開けませんでした。もう一度お試しください。",
    unavailable: "現在使えません。一覧を更新して、もう一度確認してください。",
  },
  machines: {
    title: "Hermesのコンピューター",
    primary: "このサーバー",
    unnamed: "コンピューター{{id}}",
    add: "別のコンピューターをペアリング",
    empty: "まだペアリング済みのコンピューターはありません。",
    refresh: "コンピューターを更新",
    loadFailed: "このワークスペースのコンピューターを読み込めませんでした。",
    state: {
      online: "オンライン",
      pending: "確認待ち",
      offline: "オフライン",
      paused: "一時停止中",
      unpaired: "ペアリングが必要",
    },
    pending:
      "ワークスペースのルール、予算、プラグイン、ファイルのアクセス権をHelpoviが確認するまで、仕事は保留されます。",
    paused: "再接続すると、このコンピューターからまたワークスペースにアクセスできます。",
    unpaired:
      "このコンピューターをもう一度接続するには、新しいペアリングコードを作成してください。",
    address: "コンピューターのアドレス",
    version: "Hermesのバージョン",
    identity: "HermesのインストールID",
    seen: "最終接続",
    never: "なし",
    capabilities: "使える機能",
    pluginFailed: "Helpoviプラグインを確認できませんでした。",
    noModules: "モジュールなし",
    roster: "ボットの一覧",
    busyInput: "ボットの作業中のメッセージ",
    none: "情報なし",
    name: "コンピューターの名前",
    invalid:
      "1〜64文字で入力してください。文字、数字、スペース、ピリオド、アンダースコア、ハイフン、かっこを使えます。",
    create: "ペアリングコードを取得",
    pairHelp:
      "もう一方のコンピューターで、コンパニオンアプリのインストーラーを開いてください。ワークスペースのHTTPSアドレスと、このワンタイムコードを入力します。",
    expires: "コードの有効期限: {{time}}。このウィンドウを閉じると、コードは表示されなくなります。",
    expired:
      "コードの有効期限が切れました。このウィンドウを閉じて、新しいコードを取得してください。",
    pairFailed:
      "コードを取得できませんでした。もう一度試す前に、コンピューターの一覧を確認してください。",
    rename: "名前を変更",
    save: "名前を保存",
    test: "接続をテスト",
    testing: "接続をテスト中…",
    testOk: "コンピューターから応答がありました。",
    testFailed:
      "応答がありません。コンパニオンアプリが起動しているか確認して、もう一度お試しください。",
    disconnect: "接続を一時停止",
    reconnect: "再接続",
    rotate: "ペアリングキーを交換",
    recoveryId: "バックアップからの復旧用コンピューターID",
    rotateWarning:
      "コードを作成すると、現在のキーはすぐに使えなくなります。このコンピューターを再接続するには、もう一度ペアリングが必要です。",
    revoke: "アクセス権を取り消す",
    revokeWarning:
      "このコンピューターは、ワークスペースに二度とアクセスできなくなります。この操作は取り消せません。コンピューター内のデータはそのまま残ります。",
    saving: "変更を保存中…",
    failed:
      "変更できたか確認できませんでした。もう一度試す前に、コンピューターの一覧を更新してください。",
  },
  maintenanceRisk:
    "メンテナンス中は、{{names}}の作業も中断されることがあります。オフラインのコンピューターを再接続し、Hermesを共有するコンピューターのアップデートや修復はタイミングを合わせて行ってください。",
  unknownMachine: "不明なコンピューター",
  updates: {
    title: "Helpoviのアップデート",
    notSetUp:
      "このバージョンでは自動アップデートがセットアップされていません。新しいバージョンの自動確認は行われません。",
    neverChecked: "まだ確認していません",
    checked: "最新の状態です。最終確認: {{time}}。",
    checkedWaiting: "最終確認: {{time}}",
    check: "今すぐ確認",
    checking: "確認中…",
    checkFailed: "確認できませんでした。もう一度お試しください。",
    loadFailed: "Helpoviのアップデート情報を読み込めませんでした。",
    problem: {
      unreachable:
        "前回の確認では応答がありませんでした。約1時間以内に、Helpoviがもう一度確認します。",
      refused:
        "前回の確認で、Helpoviの開発元の署名がないものが見つかりました。それは使わずに、現在のバージョンのまま動いています。",
      tooNew:
        "新しいバージョンがありますが、現在のバージョンでは読み込めません。サーバーでhelpovi updateを実行するか、最新のデスクトップアプリをインストールしてください。",
      older:
        "前回の確認で見つかったのは、すでに確認済みのものより古いバージョンでした。使用していません。",
    },
    quiet: {
      unreached:
        "Helpoviが2週間アップデートの配信元に接続できていないため、セキュリティアップデートを受け取れていない可能性があります。サーバーのインターネット接続を確認してください。",
      old: "数か月間、新しいアップデートが見つかっていません。新しいバージョンが出ているはずなら、このサーバーから配信元に接続できていない可能性があります。",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "緊急のセキュリティアップデート",
      security: "セキュリティアップデート",
      ordinary: "新しいバージョン",
    },
    when: "{{from}}以降、ボットの作業が終わりしだい、自動でインストールされます。遅くとも{{latest}}までにインストールされます。",
    whenQuiet:
      "{{from}}以降、誰もHelpoviを使っておらず、ボットの作業も終わっているときに、自動でインストールされます。遅くとも{{latest}}までにインストールされます。",
    postponed:
      "{{from}}まで延期しました。その後、遅くとも{{latest}}までに自動でインストールされます。",
    hold: {
      hermes:
        "Hermes {{hermes}}以降が必要です。先に、下の項目でHermesをアップデートしてください。Hermesのアップデートは元に戻せないため、Helpoviが自動で行うことはありません。",
      shared:
        "このコンピューターの別のHelpoviが同じHermesを使っているため、自動ではインストールされません。都合のよいときに、ここからインストールしてください。",
      off: "自動インストールがオフのため、手動でインストールしてください。",
      takenBack: "このバージョンから前のバージョンに戻されたため、自動ではインストールされません。",
      failed: "何度かインストールに失敗したため、自動での再試行は行いません。",
    },
    way: {
      container:
        "このHelpoviはDockerイメージから動いています。アップデートの前にバックアップを作成し、ダウンロードするかS3ストレージにコピーしてください。そのあと、実行している環境でイメージをアップデートしてください。",
      noService:
        "このサーバーにはバックグラウンドサービスがないため、自動で再起動できません。新しいバージョンを使うには、サーバーでhelpovi updateを実行してください。",
      development: "これは開発用のHelpoviです。新しいバージョンはコードと一緒に届きます。",
      workspace:
        "アップデートは、このサーバーの最初のワークスペースでまとめて管理しています。確認するには、そのワークスペースの設定を開いてください。",
    },
    backUpFirst: "バックアップへ移動",
    notes: "変更点",
    install: "今すぐインストール",
    postpone: "1日延期",
    installHint:
      "インストール中は、Helpoviを1〜2分ほど使えません。ボットの作業はそのまま続きます。",
    failedAction: "操作を完了できませんでした。ページには現在の状態が表示されています。",
    running: {
      starting: "Helpovi {{version}}をインストールします。準備中…",
      downloading: "Helpovi {{version}}をインストールします。ダウンロード中…",
      checking: "Helpovi {{version}}をインストールします。ダウンロードしたファイルを確認中…",
      installing: "Helpovi {{version}}をインストール中です。Helpoviを1〜2分ほど使えなくなります…",
    },
    lastDone: "Helpovi {{version}}をインストールしました（{{time}}）。",
    lastFailed: "Helpovi {{version}}をインストールできませんでした（{{time}}）。{{why}}",
    why: {
      busy: "バックアップまたは別の変更が進行中でした。Helpoviがもう一度試します。",
      download: "ダウンロードが完了しませんでした。",
      refused:
        "ダウンロードしたファイルが署名済みのバージョンではなかったため、使用しませんでした。",
      hermes: "Hermesのバージョンが古すぎます。",
      update: "前のバージョンのまま動いています。",
      interrupted: "途中で中断されたため、前のバージョンのまま動いています。",
    },
    automatic: "アップデートを自動でインストール",
    automaticHint:
      "新しいバージョンをバックグラウンドで準備し、誰も使っていないときに切り替えます。セキュリティアップデートの前後にはメッセージでお知らせします。",
    automaticFailed: "変更できませんでした。もう一度お試しください。",
    tell: {
      willTitle: "Helpovi {{version}}でセキュリティの問題が修正されます",
      willBody:
        "{{from}}以降、ボットの作業が終わりしだい、自動でインストールされます。遅くとも{{latest}}までにインストールされます。延期するには、「設定 > サーバー」を開いてください。\n\n{{notes}}",
      newTitle: "Helpovi {{version}}が公開されました",
      newBody: "都合のよいときに、「設定 > サーバー」でインストールしてください。\n\n{{notes}}",
      needsTitle: "セキュリティの問題を修正するHelpovi {{version}}には、対応が必要です",
      needs: {
        hermes:
          "Hermes {{hermes}}以降が必要です。Hermesのアップデートは元に戻せません。「設定 > サーバー」で先にHermesをアップデートしてから、Helpoviをインストールしてください。",
        shared:
          "このコンピューターの別のHelpoviが同じHermesを使っているため、自動ではインストールされません。都合のよいときに、「設定 > サーバー」でインストールしてください。",
        off: "自動インストールがオフになっています。「設定 > サーバー」でインストールしてください。",
        container:
          "このHelpoviはDockerイメージから動いています。まず「設定」の「バックアップ」でバックアップを作成してダウンロードしてください。そのあと、実行している環境でイメージをアップデートしてください。",
        noService: "インストールするには、サーバーでhelpovi updateを実行してください。",
      },
      doneTitle: "Helpovi {{version}}をインストールしました",
      doneBody: "バージョン{{from}}からアップデートしました。すべて元どおり動いています。",
      failedTitle: "Helpovi {{version}}をインストールできませんでした",
      failedBody:
        "バージョン{{from}}のまま動いています。自動での再試行は行いません。何が起きたかは「設定 > サーバー」で確認できます。",
      failedAgain:
        "バージョン{{from}}のまま動いています。Helpoviが自動でもう一度試します。何が起きたかは「設定 > サーバー」で確認できます。",
      quietTitle: "Helpoviのアップデートを受け取れていない可能性があります",
      quietBody:
        "このサーバーには、アップデートの新しい情報が長い間届いていません。原因は「設定 > サーバー」で確認できます。",
    },
  },
  hermesCheck: {
    works: "確認済み: メッセージとルーティンは動作します",
    chats: "確認済み: ルーティンは動作、メッセージは不可",
    routines: "確認済み: メッセージは動作、ルーティンは不可",
    chatsAndRoutines: "確認済み: メッセージもルーティンも不可",
    waiting: "まもなくメッセージとルーティンを試します",
    running: "メッセージとルーティンを試しています…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}、確認日時: {{when}}",
    messageSaid: "メッセージについてのHermesからのメッセージ: {{reason}}",
    routineSaid: "ルーティンについてのHermesからのメッセージ: {{reason}}",
    next: "これで止まる仕事は待機します。「自分宛て」でもう一度確認できます。",
    cost: "Hermesをアップデートするたびに、メインボットは短いメッセージを1件受け取り、何も送信しないルーティンを1回実行します。それぞれ小さな回答1回分かかります。",
  },
  hermesUpdate: {
    start: "アップデート",
    startUntested: "このままアップデート",
    untested: "Hermes {{version}}が公開されました（このHelpoviでは未検証）",
    untestedAny: "新しいHermesが公開されました（このHelpoviでは未検証）",
    untestedHint:
      "検証済みのバージョンは、Helpoviのアップデートで届きます。今Hermesをアップデートすると、Helpoviの一部が動かなくなる可能性があり、Helpoviから元のバージョンに戻すことはできません。",
    ahead: "Hermes {{version}}は、このHelpoviで検証済みのバージョンより新しいものです",
    aheadFine:
      "Helpoviが使う機能はすべてそろっています。ただし、Hermesの動作が変わっていても、ここには表示されません。",
    aheadUnknown: "Helpoviが使う機能がすべてそろっているか、確認できませんでした。",
    aheadAffected:
      "Helpoviをアップデートするまで、次の部分が動かない可能性があります: {{parts}}。必要な機能の一部が、Hermesで提供されなくなりました。",
    part: {
      connection: "Hermesへの接続",
      plugin: "HermesのHelpoviプラグイン",
      chat: "チャット",
      bots: "ボット",
      groups: "グループ",
      models: "モデルとアカウント",
      connections: "連携",
      passwords: "パスワードとキー",
      abilities: "できること",
      tasks: "タスク",
      routines: "ルーティン",
      memory: "メモリ",
      files: "ファイル",
      messaging: "メッセージアプリ",
      computer: "ボットのコンピューター",
      voice: "音声",
      apps: "アプリ",
      settings: "サーバーの設定",
    },
    starting: "アップデートを開始中…",
    waiting: "{{names}}の作業が終わるのを待っています。それまでHermesは何も変更しません。",
    waitingAnyone: "実行中の作業が終わるのを待っています。それまでHermesは何も変更しません。",
    waitLeft_other:
      "あと{{count}}分たっても作業が終わらない場合、アップデートは何も変更せずに停止します。",
    stopWork: "作業を止めて今すぐアップデート",
    cancel: "アップデートをキャンセル",
    cancelling: "アップデートをキャンセル中…",
    updating: "Hermesをアップデート中…",
    fitting: "Hermesをアップデートしました。Helpoviで使う準備をしています…",
    steps: "Hermesの手順",
    passed: "この操作はもう選べません。",
    restarting: "新しいHermesをインストールしました。Helpoviを再起動中…",
    restartingVersion: "Hermes {{version}}をインストールしました。Helpoviを再起動中…",
    done: "新しいHermesの準備ができました。ボットとまたやり取りできます。",
    doneVersion: "Hermes {{version}}の準備ができました。ボットとまたやり取りできます。",
    note: "Hermesについて、対応が必要なことが1つあります:",
    notReached:
      "Hermesはアップデートされましたが、Helpoviからまだ接続できません。接続を修復すると、また使えるようになります。",
    failed: "アップデートが完了しませんでした。ボットが返信しない場合は、接続を修復してください。",
    refused: "Hermesがアップデートを開始しませんでした。",
    lost: "アップデートの状況を確認できなくなりました。少し待ってからもう一度確認し、ボットが返信しない場合は接続を修復してください。",
    cancelled: "アップデートをキャンセルしました。何も変更されていません。",
    notInstalled:
      "このサーバーは、Helpoviがアップデートできる方法でインストールされていません。Hermesは、インストールした環境でアップデートしてください。",
    elsewhere:
      "このHermesは、ここからではなく、コンテナイメージなどの実行環境ごとアップデートします。",
    hermesSays: "Hermesからのメッセージ",
  },
  whatsNew: {
    title: "新機能",
    heading: "Helpovi {{version}}の新機能",
    intro: "Helpoviがアップデートされました。変わった点を紹介します。",
    row: "新機能",
    rowHint: "このバージョンのHelpoviで変わったこと",
    done: "OK",
    open: "開く",
    notes: {
      restingFaces: {
        title: "スマートフォンの負担が軽くなりました",
        body: "何も起きていないときはボットの顔が休むようになり、チャットを開いている間のアプリの処理が減りました。",
      },
      appLockTime: {
        title: "スマートフォンアプリがロックするまでの時間を選べます",
        body: "アプリのロックがオンのとき、ほかのアプリを少し見ただけでは本人確認を求められなくなりました。離れていられる時間は自分で選べます。",
      },
      accessAtHome: {
        title: "リモートアクセスをより安全に変更できます",
        body: "Helpoviが動いているコンピューターでのみ変更できるようになり、誤って自分のスマートフォンの接続を切ることがなくなりました。",
      },
      quietUpdates: {
        title: "アップデートを自動でインストール",
        body: "誰もHelpoviを使っておらず、ボットも作業していないときに、新しいバージョンがインストールされるようになりました。操作は不要です。オーナーはオフにできます。",
      },
      worksLocally: {
        title: "Helpoviのコンピューターでは途切れずに使えます",
        body: "Helpoviが動いているコンピューターのデスクトップアプリは、外部との接続が不要になりました。ブラウザでも、外部を通さずに同じページをワンクリックで開けます。",
      },
      everyDevice: {
        title: "すべてのデバイスに通知が届きます",
        body: "スマートフォン、ブラウザ、デスクトップアプリに同じ通知が同時に届くようになりました。届かなかった通知は再送されます。",
      },
      findSettings: {
        title: "どの設定もすぐに見つかります",
        body: "設定が3つのグループにまとまりました。上の検索から、探している設定の場所を直接開けます。",
      },
      keptForms: {
        title: "書きかけの内容が残ります",
        body: "新しいタスク、ルーティン、コメントを途中で閉じても、アプリを開いている間は、戻ったときに続きから書けます。",
      },
      openSource: {
        title: "Helpoviがオープンソースになりました",
        body: "ライセンスがApache 2.0になりました。仕事での利用も含めて、自由に使用、変更、共有できます。",
      },
      remoteBack: {
        title: "リモートアクセスが自動で復旧します",
        body: "外出先などからHelpoviを開くための接続が止まっても、自動で再開します。修復でも元に戻ります。",
      },
      assistantsDoAll: {
        title: "自分のAIアシスタントに、自分ができることをすべて任せられます",
        body: "接続したChatGPTやClaudeなどが、ここでの仕事の進め方を理解するようになりました。ファイルや設定も含めて、自分と同じことができます。",
      },
      loginsFile: {
        title: "ログイン情報をまとめて追加",
        body: "ブラウザからパスワードを書き出し、ボットの「パスワード」ページでそのファイルを選んでください。ボットに渡すログイン情報は自分で選べます。",
      },
      fasterChat: {
        title: "チャットがもっとすばやく",
        body: "ボットの質問には番号で回答できます。上矢印キーで以前のメッセージを呼び出し、「ストップ」と書けば返信を止められます。",
      },
      lastDay: {
        title: "ルーティンを自動で終了",
        body: "ルーティンに最終日を設定すると、その日を過ぎたあとは実行されません。",
      },
      safeReturn: {
        title: "古いバックアップも復元でき、前のバージョンにも安心して戻せます",
        body: "以前のバージョンのHelpoviで作成したバックアップも復元できるようになりました。前のバージョンに戻すときに、保存しておいたデータも元に戻せます。",
      },
      updateReady: {
        title: "アップデートをバックグラウンドで準備",
        body: "次回のアップデートから、Helpoviは新しいバージョンのダウンロードと確認をインストールの前に済ませます。そのぶん待ち時間が短くなります。",
      },
      ownModel: {
        title: "メインボットは選んだモデルのまま",
        body: "メインボットのモデルを選ぶと、ほかのボットのデフォルトを変更しても、そのモデルを使い続けます。",
      },
      saferConnections: {
        title: "セキュリティの問題を修正しました",
        body: "インターネット上の誰かが、Helpoviを停止させられる可能性がありました。このバージョンで修正したので、必要な操作はありません。",
      },
      oneYes: {
        title: "一度の許可ですべての仕事を",
        body: "ワークスペースにフルアクセスを与えると、ボットは確認を重ねずに、メッセージを送り、データを変更し、上限内で購入します。「運用ポリシー」で一度許可するだけです。",
      },
      findsAndSettles: {
        title: "メインボットが見つけたことに対応",
        body: "フルアクセスなら、接続したアカウントを1日3回確認し、必要なことを片づけて、チャットで知らせます。",
      },
      untilDone: {
        title: "ボットは終わるまで作業を続けます",
        body: "手順がいくつもある仕事では、すべて終わるまでボットが自分で進めます。「続けて」と書く必要はもうありません。",
      },
      wholeLists: {
        title: "長いリストも一度に",
        body: "ボットは長いリストのすべての行について、回答、変更、文章の作成ができます。同じ行を二度処理することはありません。",
      },
      outsideAssistants: {
        title: "ChatGPTやClaudeからHelpoviを使う",
        body: "ふだん使っているAIアシスタントを接続できます。自分と同じ権限でここで作業し、接続はいつでも解除できます。",
      },
      freshChat: {
        title: "チャットを新しく始める",
        body: "/newと入力すると、以前のメッセージを引き継がずに始められます。以前のメッセージは引き続き読め、ボットの記憶、ルール、スキルも残ります。",
      },
      workspaceComputers: {
        title: "ボットの作業はワークスペースのコンピューターだけ",
        body: "ボットはHelpoviが動くコンピューターを自由に使い、個人のスマートフォンやコンピューターでは一切作業しません。手元の端末は、書き込みと結果の確認に使います。",
      },
      mainBotEquips: {
        title: "メインボットがほかのボットに道具をそろえます",
        body: "仕事に必要なツールと権限を確認せずに渡し、あとで知らせます。自分で決めたい場合は、メインボットのページで判断の範囲を下げてください。",
      },
      botPlugins: {
        title: "ボットのプラグインを探す",
        body: "1つのページで新しいツールを探し、すべてのボットか、選んだボットだけに渡せます。",
      },
      routineSkill: {
        title: "ルーティンは書かれた手順に従います",
        body: "ボットは、繰り返す仕事の進め方と確認方法を書き残せます。毎回の実行はそれに従い、結果もそれに照らして確認されます。",
      },
      workAsApp: {
        title: "続いていく仕事のためのアプリ",
        body: "何週間も追う注文、商品、顧客について、ボットは履歴を残すアプリを作れます。最初は自分だけに表示されます。",
      },
      betterWay: {
        title: "堂々巡りにボットが気づきます",
        body: "長い作業の途中で、ボットは一度立ち止まり、もっと良い方法がないか考えます。",
      },
      shorterRules: {
        title: "ルールは短いまま",
        body: "メモリがオンの場合、メモリのボットが夜に共有ルールを短くまとめます。以前の文面はすべて変更履歴に残ります。",
      },
      newName: {
        title: "NovogentはHelpoviになりました",
        body: "変わったのは名前だけです。ボット、チャット、ファイル、設定はそのままです。スマートフォンではHelpoviアプリをインストールして、もう一度ログインしてください。",
      },
      botsAfterRestart: {
        title: "再起動後もボットが使えます",
        body: "コンピューターの再起動やシステムアップデートで、すべてのボットに接続できなくなることがありました。これからは接続が保たれます。",
      },
      nextStep: {
        title: "遅れている目標に次の一歩",
        body: "目標を担当するボットが、前に進める仕事を探すか、たずねます。いつでも目標を自分で引き取れます。",
      },
      secondLook: {
        title: "大事な仕事はもう一度確認",
        body: "判断に使う数値や社外に出るメールは、タスクが完了する前に別のボットが確認します。タスクごとに確認を外せます。",
      },
      leftToBot: {
        title: "同じ質問に何度も答えない",
        body: "同じ種類の質問に5回そのまま「はい」と答えると、「自分宛て」で90日間ボットに任せる提案が出ます。",
      },
      undoInChat: {
        title: "ファイルの変更をチャットで元に戻す",
        body: "ファイルやページを変更した返信の横に「元に戻す」が表示されます。",
      },
      asksLess: {
        title: "ボットからの質問が減ったか確認",
        body: "ボットが質問した数と、仕事が差し戻された割合を週ごとに確認できます。",
      },
      phoneCatchesUp: {
        title: "スマートフォンアプリでできることが増えました",
        body: "スマートフォンからカードの予定設定、イベントでのルーティン開始、メンバー、メール、メモリの管理、ファイルへのコメントができます。",
      },
      ownersRead: {
        title: "オーナーはすべてのチャットを読めます",
        body: "オーナーは、ボットやグループで書かれた内容を開いて読むことだけができます。メンバーに表示されるのは、引き続き自分のチャットと共有されたチャットだけです。",
      },
      quietTopics: {
        title: "静かなトピックは自動でしまわれます",
        body: "30日間誰も書き込んでいないトピックはアーカイブに移ります。ピン留めしたトピックと未完了の仕事があるものは残ります。アーカイブのトピックに書き込むと戻ります。",
      },
      botMail: {
        title: "ボットにメールを転送",
        body: "オーナーがボットのページでメールボックスを接続します。そのあと、対応してほしいメールを転送します。送信に使うアドレスは最初に1回確認してください。",
      },
      meetingNotes: {
        title: "通話の記録をボットに任せる",
        body: "ボットのページからGoogle Meetの通話に参加させます。あとで要約と決定を読み、タスクをボードに追加できます。",
      },
      fileVersions: {
        title: "以前のファイルに戻す",
        body: "ボットがファイルをもう一度渡しても、以前のバージョンは残ります。ファイルを開いて比較するか、戻せます。",
      },
      mailStyle: {
        title: "ボットが自分らしくメールを書けます",
        body: "送ったメールを選ぶと、ボットがあいさつ、返信、締めくくり方を学びます。何を残すかは自分で決めます。",
      },
      nameThings: {
        title: "@でトピック、タスク、ファイルを指定",
        body: "ボットのチャットで@を入力して選ぶと、ボットはまさにそれを読みます。",
      },
      decideAlone: {
        title: "ボットが自分で判断する範囲を選ぶ",
        body: "会社全体、チーム、ボットごとに「指導付き」「標準」「自律」を設定できます。「指導付き」のボットが外部の人に送るメッセージは、下書きとして待機します。",
      },
      sendsOutside: {
        title: "ボットが外部の人に送信するようになりました",
        body: "会社の誰かが仕事を後押ししていれば、ボットのメッセージは送信され、「決定」に記録されます。外部からのメッセージで始まった仕事は、引き続き下書きとして待機します。オーナーは「運用ポリシー」ですべてのメッセージを保留できます。",
      },
      peopleRights: {
        title: "必要な権限だけを渡す",
        body: "オーナーはすべてのボットを使えます。メンバーには、ボットの作成、作業フォルダの使用、予算の設定、招待をそれぞれ個別に許可できます。",
      },
      freshData: {
        title: "古いデータを見逃さない",
        body: "会社が頼っているデータ、それを保つボット、古くなってよい期間を登録します。期間を過ぎると、そのボットに更新のタスクが依頼されます。",
      },
      routineChecked: {
        title: "ルーティンの結果をボットが確認",
        body: "ルーティンのすべての結果を読んで修正を求めるボットを選べます。2回修正したら人が判断します。失敗したルーティンは上のボットに渡ります。",
      },
      signInCode: {
        title: "パスワードのあとにコード",
        body: "「ログインとセキュリティ」で認証アプリを追加します。パスワードでログインするとき、コードも求められます。",
      },
      ownLayout: {
        title: "チャットを好きな配置に",
        body: "両側のサイドバーを非表示にし、チャットを一覧の上にピン留めし、メッセージの幅を選べます。ほかのデバイスにも反映されます。",
      },
      menuBarPanel: {
        title: "Macのメニューバーにボット",
        body: "デスクトップアプリのメニューバーのアイコンから、ワークスペース、ボット、クイックチャットのパネルが開きます。",
      },
      makingBot: {
        title: "新しいボットの準備が見える",
        body: "Hermesが新しいボットをセットアップしている間、終わった手順がボットのページに順に表示されます。ページを離れても、作成は続きます。",
      },
      languageLook: {
        title: "最初から自分の言語と外観で",
        body: "新しいメンバーは、最初にそのデバイスで使う言語と外観を選びます。言語はデバイスの設定に合わせて始まり、対応していない場合は英語になります。",
      },
      securityUpdates: {
        title: "セキュリティアップデートを自動でインストール",
        body: "Helpoviのセキュリティアップデートが自動でインストールされ、オーナーに通知が届くようになりました。Dockerなど、自動でインストールできない環境では、必要な操作の案内がオーナーに表示されます。オーナーは「設定 > サーバー」でこの機能をオフにできます。",
      },
      botsCall: {
        title: "ボットからの通話を受けられる",
        body: "頼んでおいたときや重要な用件があるときに、ボットがHelpoviで通話をかけてきます。どのボットからの通話をいつ受けるかは、自分で選べます。",
      },
      setupInChat: {
        title: "ボットと話しながらセットアップ",
        body: "メインボットがチャットでオーナーにセットアップを案内します。オーナーが同意すると、作業のほとんどをボットが自分で進めます。",
      },
      designedCards: {
        title: "ボットのカードがもっときれいに",
        body: "ボットが返信に描く内容が、余白のあるカードに専用のフォントとアイコンで表示されます。ボットは15種類の完成したデザインをもとに作り、文字が読みにくいときやカードからはみ出したときは、そのことがボットに伝わります。",
      },
      cardsEverywhere: {
        title: "カードがすぐに表示される",
        body: "ボットが描くカードは、ほかのサイトのフォントやスタイルを待たずに表示されます。https以外のアドレスでHelpoviを開いたときも表示されます。",
      },
      repliesStay: {
        title: "返信が消えない",
        body: "ボットが続けて次の返信を始めても、前の返信や、そこから全画面で開いたページが閉じたり、一瞬消えたりしなくなりました。",
      },
      onAMac: {
        title: "Macで動作を確認",
        body: "Appleシリコン搭載のMacで、デスクトップアプリ、バックグラウンドのサーバー、そのアップデート、Cloudflare Tunnelの動作を確認しました。",
      },
      pullToRefresh: {
        title: "スマートフォンで引っ張って更新",
        body: "ホーム画面に追加したアプリでは、ページの一番上から下に引っ張ると、最新バージョンで読み込み直せます。",
      },
      pagesAfterUpdate: {
        title: "アップデート後もページが開く",
        body: "アップデート前から開いていたページは、エラーで止まらずに、自動で新しいバージョンを読み込みます。",
      },
      memoryCap: {
        title: "メモリがより多くのモデルに対応",
        body: "メモリが、モデルごとに合った形で回答を求めるようになりました。DeepSeekなどのモデルでも、覚えておくべきことを会話から取り出せます。",
      },
      notePlaces: {
        title: "通知から目的の場所へ",
        body: "ボットの返信の通知を開くと、チャットのその返信が表示されます。ホーム画面に追加したアプリでも同じです。コンピューターの操作を代わる依頼の通知からは、その依頼が開きます。",
      },
      memoryFormat: {
        title: "より多くのモデルでメモリが学習",
        body: "メモリが求める回答形式に対応していないモデルも、その形式なしで回答するようになりました。会話から学んだことが、メモリに残ります。",
      },
      liveChat: {
        title: "返信をリアルタイムで表示",
        body: "スマートフォンでも、ボットが書いている途中の返信が表示されます。編集したメッセージはすぐに反映され、ボットの手順の文字もコピーできます。",
      },
      pauseAll: {
        title: "すべて一時停止",
        body: "1つのスイッチで、すべてのボットを止められます。誰かが再開するまで、ルーティンと新しい作業は始まりません。実行中の作業は最後まで続きます。",
      },
      forYou: {
        title: "「自分宛て」がリストに",
        body: "対応待ちのものが、新しい順に1つのリストに並びます。選ぶと横に開き、その場で回答できます。回答は元に戻せます。",
      },
      views: {
        title: "ボットのデータを見せるビュー",
        body: "ボットは、保存したビューを使って返信に結果を表示できます。ワークスペースのビューは「ビュー」で確認、削除できます。",
      },
      calls: {
        title: "話しながら伝わる通話",
        body: "通話では、話している途中から声を聞き取り、話した言語で答えます。音声がすべてできあがる前に話し始めます。",
      },
      planBudget: {
        title: "プランの残りがわかる",
        body: "プランを使うボットは、そのプランの残りが「予算」ページに表示されます。",
      },
      restoreBackup: {
        title: "アプリでバックアップを復元",
        body: "自分で操作しても、ボットに頼んでも、「バックアップ」ページからワークスペースを復元できます。",
      },
      usageHistory: {
        title: "利用履歴",
        body: "ボットの費用と使ったトークンを、サービス、モデル、ボットごとに、7日間、30日間、90日間で確認できます。",
      },
      pageLinks: {
        title: "目的のページへのリンク",
        body: "ボットが設定を案内すると、リンクからアプリ内のそのページを開けます。リンクだけの場合は、カードで表示されます。",
      },
      reviews: {
        title: "ボットの案を1つずつレビュー",
        body: "ボットがレビューを依頼した案ごとに、承認、メモ付きの修正、スキップを選び、最後にまとめて送信できます。",
      },
      tasksLine: {
        title: "残りのタスクをチャットの上に表示",
        body: "メッセージの入力欄の上に、ボットの残りのタスクが並びます。そこから各タスクを開けます。",
      },
      learning: {
        title: "ボットの学び方を選ぶ",
        body: "ボットのメモリのページで、自動で学ぶかどうかを切り替えられます。覚える前に確認させることもできます。",
      },
      filePanel: {
        title: "ファイルをチャットの横で開く",
        body: "ボットが渡したファイルはサイドパネルで開くため、会話を離れずに読めます。",
      },
    },
  },
  about: {
    title: "Helpoviについて",
    versionRow: "バージョン",
    hermes: "Hermes",
    connection: "接続",
    connected: "接続済み",
    notConnected: "未接続",
    chats: "チャットの保存場所",
    chatsLine: "このサーバーのHermesに保存されます。",
    license: "ライセンス",
    licenseLine: "Apache License 2.0。Helpoviは無料のオープンソースで、企業でも無料で使えます。",
    diagnostics: "診断ファイルをダウンロード",
    diagnosticsPreparing: "準備中…",
    diagnosticsFooter:
      "サポート用に、バージョンと設定をまとめたファイルです。キーは設定の有無だけが記載され、メッセージ、メモリ、ファイルは含まれません。どこにも送信されません。",
    diagnosticsFailed: "診断ファイルを準備できませんでした。もう一度お試しください。",
  },
};
