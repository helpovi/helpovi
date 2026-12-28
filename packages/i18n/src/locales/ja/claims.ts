import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "確認済み",
  script: "スクリプトで実行、サービス側は未確認",
  unconfirmed: "未確認",
  title: {
    proven: "記録で実行を確認できます",
    script: "サービス側では確認されていません",
    unconfirmed: "記録では確認できません",
  },
  explain: {
    proven: "{{name}}がこれらの呼び出しを行い、すべて成功しました。",
    script:
      "{{name}}はスクリプトかWebページを使いました。実行はされましたが、サービス側から完了の確認は返っていません。",
    unconfirmed: "{{name}}は完了したと言っていますが、裏づけになる成功した呼び出しがありません。",
  },
  said: "{{name}}の発言",
  open: "{{site}}で開く",
  number: "番号: {{number}}",
  check: "確認する",
  ask: "これが本当に実行されたかをサービス側で直接調べて、結果を教えて。分かるまで、もう一度実行しないで:\n\n{{words}}",
  nobodyChecked: "誰も確認していません。",
};
