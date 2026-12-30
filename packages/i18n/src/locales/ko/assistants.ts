import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "AI 어시스턴트",
  intro:
    "ChatGPT나 Claude처럼 다른 곳에서 쓰는 AI 어시스턴트가 Helpovi에서 나 대신 일할 수 있어요. 여기서 내가 할 수 있는 일은 모두 할 수 있어요.",
  loadFailed: "어시스턴트를 불러오지 못했어요.",
  address: {
    title: "어시스턴트용 주소",
    row: "이 Helpovi의 주소",
    copy: "주소 복사",
    copied: "복사됨",
    footer:
      "직접 사용하는 어시스턴트에만 알려 주세요. 어시스턴트는 무엇이든 하기 전에 여기서 허용을 요청해요.",
    localOnly:
      "이 주소는 이 컴퓨터에 있는 어시스턴트 앱에서만 쓸 수 있어요. ChatGPT처럼 인터넷에 있는 어시스턴트는 밖에서 이 Helpovi에 접속할 수 있는 https 주소가 필요해요.",
    setUp: "원격 접속 설정하기",
    askOwner: "소유자가 “설정 > 원격 접속”에서 설정해요.",
  },
  steps: {
    title: "연결 방법",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "ChatGPT 설정에서 맞춤 커넥터(MCP 서버라고도 해요)를 추가하세요. 위 주소를 붙여넣고 로그인 방식으로 OAuth를 고르세요. 그러면 ChatGPT가 이 Helpovi를 열어요. 여기서 로그인한 다음 “허용”을 누르세요.",
    othersTitle: "Claude, Cursor, Codex 등",
    others:
      "위 주소로 원격 MCP 서버를 추가하세요. 어시스턴트가 이 Helpovi를 열고 같은 방식으로 허용을 요청해요.",
  },
  connected: {
    title: "연결된 어시스턴트",
    empty: "아직 없어요. 허용한 어시스턴트가 여기에 표시돼요.",
    lastUsed: "마지막 사용: {{time}}",
    neverUsed: "아직 사용 안 함",
    where: "{{host}} · {{used}}",
    disconnect: "연결 해제",
    disconnectFailed: "연결을 해제하지 못했어요. 다시 시도해 주세요.",
    footer: "연결을 해제한 어시스턴트는 바로 멈춰요. 다시 허용을 요청할 수는 있어요.",
  },
  consent: {
    title: "어시스턴트 연결",
    signInFirst:
      "먼저 로그인하세요. 그런 다음 어시스턴트가 여기서 내 이름으로 일해도 되는지 정하세요.",
    body: "{{assistant}}에서 {{name}} 계정으로 Helpovi에서 일하겠다고 요청해요.",
    unnamed: "어시스턴트",
    can: "여기서 내가 할 수 있는 일을 모두 할 수 있게 돼요. 봇과 대화하고, 작업을 맡기고 진행을 확인하고, 파일을 읽고, 설정을 바꿀 수 있어요.",
    returns: "선택하고 나면 {{host}} 화면으로 돌아가요. 거기서 직접 시작한 경우에만 허용하세요.",
    returnsToApp:
      "선택하고 나면 이 컴퓨터에 있는 앱으로 돌아가요. 그 앱에서 직접 시작한 경우에만 허용하세요.",
    undo: "“설정 > AI 어시스턴트”에서 언제든지 연결을 해제할 수 있어요.",
    allow: "허용",
    deny: "허용 안 함",
    working: "연결 중…",
    left: "완료했어요. 어시스턴트로 돌아가도 돼요.",
    nothing:
      "여기서 승인할 것이 없어요. 어시스턴트에서 시작하세요. 필요할 때 어시스턴트가 이 페이지를 열어요.",
    stale: "이 요청은 더 이상 쓸 수 없어요. 어시스턴트에서 다시 시작해 주세요.",
    failed: "서버에 연결하지 못했어요. 다시 시도해 주세요.",
  },
};
