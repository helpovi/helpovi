import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "{{company}}의 메모",
  notice:
    "안녕하세요, 저는 {{company}}의 AI 어시스턴트이며 저에게 요청한 분을 위해 이 통화의 메모를 작성해요. Google의 자막을 읽을 뿐 음성이나 영상은 녹화하지 않아요. 메모를 원하지 않으면 저를 통화에서 내보내 주세요.",
  title: "회의 메모",
  untitled: "Google Meet 통화",
  intro:
    "내가 시작했거나 초대받은 Google Meet 통화에 {{name}} 봇을 보내세요. 끝나면 여기에 요약, 결정, 작업이 생겨요.",
  loadError: "회의를 불러오지 못했어요.",
  setUp: {
    title: "{{name}}의 통화 준비",
    body: "{{name}} 봇에게는 Hermes Agent용 Google Meet 추가 기능과 전용 브라우저가 필요해요. 다운로드에 몇 분 걸리고 비용은 없어요.",
    action: "설정",
    working: "통화 준비 중이에요. 몇 분 걸리며 이 페이지를 떠나도 돼요.",
    failed: "설정이 끝나지 않았어요. 서버의 연결과 여유 공간을 확인하고 다시 시도해 주세요.",
    failedStart: "설정을 시작하지 못했어요.",
    owner: "먼저 소유자가 설정해야 해요. 이 페이지에서 한 번 누르면 돼요.",
  },
  unfit: {
    title: "{{name}} 봇은 여기에서 통화에 참여할 수 없어요",
    body: "이 봇의 컴퓨터나 거기의 Google Meet 추가 기능 버전이 지원하지 않아요. Novogent 업데이트로 다시 가능해질 수 있어요.",
  },
  away: "{{name}}의 컴퓨터가 지금 응답하지 않아 통화에 참여할 수 없어요.",
  noRight:
    "여기에서 내 메모를 읽을 수 있어요. {{name}}에게 통화를 맡기려면 일을 맡길 권한이 필요해요.",
  start: {
    title: "통화 메모 작성",
    link: "Google Meet 링크",
    linkHint: "한 번에 하나의 통화만. 예: meet.google.com/abc-defg-hij",
    language: "통화에서 쓰는 언어",
    action: "메모 작성",
    failed: "{{name}} 봇을 통화에 보내지 못했어요. 다시 시도해 주세요.",
    refused: {
      link: "Google Meet 통화의 링크가 아니에요. 초대장이나 통화에서 복사하세요.",
      busy: "이미 여기의 누군가를 위해 봇이 통화에 들어가 있어요. 메모는 한 번에 한 통화만 작성해요.",
      held: "{{name}} 봇이 일시 중지됐거나 이번 달 예산을 다 썼어요.",
      notReady:
        "{{name}} 봇이 아직 통화 준비가 되지 않았어요. 잠시 후 이 페이지를 다시 확인하세요.",
    },
  },
  upcoming: {
    title: "내 캘린더에서",
    footer: "앞으로 24시간 안의 통화예요. 하나를 고르고 “메모 작성”을 누르세요.",
    none: "앞으로 24시간 안에 Google Meet 통화가 없어요.",
    failed: "캘린더를 읽지 못했어요.",
    connect: "Google 캘린더 연결",
    connectNote: "그러면 링크를 붙여넣지 않고 여기에서 통화를 고를 수 있어요.",
  },
  facts: {
    title: "시작하기 전에",
    notice:
      "{{name}} 봇은 먼저 통화 채팅에 메모를 작성한다고 적어요. 적을 수 없으면 나가고 메모를 작성하지 않아요.",
    enters:
      "메모를 작성한다고 알리는 이름으로 참여하며 통화의 누군가가 입장을 허용해야 해요. {{minutes}}분 동안 대기하면 나가요.",
    server: "Google Meet에서 데이터 센터의 서버를 거절할 수 있어요. 그러면 여기에 표시돼요.",
    source:
      "메모는 Google의 자막에서 가져오므로 이름이나 숫자가 틀릴 수 있어요. 음성과 영상은 녹화하지 않아요.",
    kept: "통화의 말은 {{days}}일 동안 나만 볼 수 있게 보관한 뒤 삭제해요. {{name}}의 AI 서비스가 메모를 쓰기 위해 한 번 읽어요.",
  },
  list: {
    title: "내 통화",
    footer: "나만 볼 수 있어요. 메모는 직접 삭제하거나 봇을 완전히 삭제할 때까지 남아요.",
    empty: "아직 통화가 없어요.",
  },
  stage: {
    starting: "통화에 참여하는 중",
    waiting: "입장 허용을 기다리는 중",
    joined: "통화 참석자에게 알리는 중",
    noting: "메모 작성 중",
    notingFor_other: "{{count}}분째 메모 작성 중",
    writing: "메모를 쓰는 중",
    done: "메모 준비됨",
    failed: "메모를 쓰지 못함",
    empty: "아무도 말하지 않아 메모가 없어요",
    ended: "종료됨",
  },
  hint: {
    waiting: "통화에서 입장을 허용하세요. 이름에 메모를 작성한다고 표시돼요.",
    captions: "Google 자막이 켜지지 않아 아직 아무것도 적히지 않았어요.",
    language: "Google 자막이 선택한 것과 다른 언어로 유지돼요.",
  },
  reason: {
    nobody: "{{minutes}}분 안에 아무도 {{name}}의 입장을 허용하지 않아 나갔어요.",
    refused:
      "Google Meet 또는 진행자가 {{name}}의 입장을 거절했어요. 컴퓨터가 데이터 센터의 서버이면 이럴 수 있어요.",
    notice: "{{name}} 봇이 통화 채팅에 글을 쓸 수 없어 나갔고 메모를 작성하지 않았어요.",
    over: "모두가 통화를 떠났어요.",
    left: "통화가 끝나기 전에 {{name}} 봇이 나갔어요.",
    removed: "누군가 {{name}} 봇을 통화에서 내보냈어요.",
    long: "{{name}} 봇이 통화에 머무는 최대 시간인 {{hours}}시간이 지나 나갔어요.",
    unfit:
      "Google Meet 추가 기능이 바뀌어 {{name}} 봇이 스스로를 알릴 수 없어요. 참여하지 않았어요.",
    failed: "통화 연결이 끊겼어요.",
  },
  trouble: {
    held: "{{name}} 봇이 일시 중지됐거나 이번 달 예산을 다 썼어요. 말은 보관했으니 다시 시도할 수 있어요.",
    signedOut:
      "{{name}}의 AI 서비스에 이 작업용 로그인이 없어요. 말은 보관했으니 다시 시도할 수 있어요.",
    model: "{{name}}의 AI 서비스가 쓸 수 있는 답을 주지 않았어요. 다시 시도해 주세요.",
    interrupted: "{{name}}의 컴퓨터가 응답하지 않았어요. 다시 시도해 주세요.",
  },
  leave: "지금 나가기",
  leaveFailed: "{{name}}에게 전달되지 않았어요. 계속 남아 있으면 통화에서 직접 내보내세요.",
  open: "메모 열기",
  close: "닫기",
  again: "메모 쓰기",
  againFailed: "쓰기를 시작하지 못했어요. 다시 시도해 주세요.",
  loadOne: "이 통화를 불러오지 못했어요.",
  gone: "이 통화는 이제 없어요.",
  summary: "요약",
  decisions: "결정",
  tasks: {
    title: "작업",
    footer: "보드의 카드는 거기에서 일하는 모두가 볼 수 있어요. 누가 작업을 맡았는지 표시돼요.",
    nobody: "지목된 사람 없음",
    outside: "{{who}}, 이 워크스페이스에 없음",
    add: "카드 추가",
    added: "보드에 있음",
    all_other: "카드 {{count}}개 추가",
    failed: "카드를 추가하지 못했어요. 다시 시도해 주세요.",
  },
  card: {
    who: "담당: {{name}}",
    when: "일시: {{when}}",
    from: "통화 메모에서: {{title}}",
  },
  words: {
    title: "나눈 말",
    footer: "{{date}}까지 나만 볼 수 있게 보관해요. 그전에 만든 백업에는 남아 있어요.",
    forget: "말 삭제",
    ask: "나눈 말을 삭제할까요?",
    body: "메모는 남아요. 삭제한 뒤에는 메모를 다시 쓸 수 없어요.",
    failed: "말을 삭제하지 못했어요.",
  },
  delete: {
    action: "이 통화 삭제",
    ask: "이 통화를 삭제할까요?",
    body: "메모와 말이 완전히 삭제돼요. 추가한 카드는 남아요.",
    failed: "통화를 삭제하지 못했어요.",
    done: "통화를 삭제함",
  },
};
