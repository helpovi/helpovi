import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "확인됨",
  script: "스크립트로 처리, 서비스 확인 없음",
  unconfirmed: "확인 안 됨",
  title: {
    proven: "기록상 완료되었어요",
    script: "서비스가 확인해 주지 않았어요",
    unconfirmed: "기록에 나타나지 않아요",
  },
  explain: {
    proven: "{{name}} 봇이 이 호출들을 실행했고 모두 성공했어요.",
    script:
      "{{name}} 봇이 스크립트나 웹 페이지를 사용했어요. 실행은 되었지만 서비스에서 완료되었다고 알려 주지는 않았어요.",
    unconfirmed: "{{name}} 봇은 완료했다고 하지만 이를 뒷받침하는 성공한 호출이 없어요.",
  },
  said: "{{name}}의 말",
  open: "{{site}}에서 열기",
  number: "번호: {{number}}",
  check: "확인하기",
  ask: "이 일이 정말 처리되었는지 서비스에서 직접 확인하고 알아낸 것을 알려 줘. 확실히 알기 전에는 다시 하지 마:\n\n{{words}}",
  nobodyChecked: "아무도 확인하지 않았어요.",
};
