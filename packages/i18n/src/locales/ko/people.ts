import type { Translated } from "../../translation";

export const people: Translated = {
  title: "사람",
  intro: "누가 계정이 있고, 어떤 봇을 쓰며, 무엇을 더 할 수 있는지 보여 줘요.",
  introInviter: "내가 만든 초대 링크예요. 링크 하나로 한 사람이 계정을 만들 수 있어요.",
  forbidden: "소유자 또는 소유자가 초대를 허용한 사람만 열 수 있어요.",
  loadError: "사람 목록을 불러오지 못했어요.",
  list: "계정",
  closed: "닫힌 계정",
  closedSince: "{{date}}에 닫힘",
  you: "{{name}} (나)",
  everything: "소유자 · 모든 봇과 모든 권한",
  role: {
    label: "역할",
    owner: "소유자",
    member: "멤버",
    ownerHint:
      "워크스페이스의 모든 것을 하고 모든 봇과 일해요. 다른 사람의 비공개 채팅은 볼 수 없어요.",
    memberHint: "내가 준 봇을 쓰고 아래에서 켠 일을 할 수 있어요.",
    last: "워크스페이스에는 소유자가 1명 필요해요. 먼저 다른 사람을 소유자로 만드세요.",
    made: "{{name}}님은 이제 소유자예요.",
    removed: "{{name}}님은 이제 멤버예요.",
    failed: "바꾸지 못했어요. 다시 시도해 주세요.",
  },
  permissions: {
    title: "워크스페이스에서",
    makeBots: "봇 만들기",
    files: "작업 폴더",
    budget: "예산",
    invite: "사람 초대",
  },
  hints: {
    makeBots:
      "이 사람의 봇은 컨테이너에서 명령어를 실행하지만 브라우저 단계는 서버에서 실행돼요. 서버를 믿고 맡길 수 있는 사람에게만 켜세요.",
    files: "봇이 다루는 모든 파일을 열고 변경하고 삭제해요.",
    budget: "비용을 보고, 워크스페이스와 쓰는 봇의 예산을 바꿔요.",
    invite: "새 사람에게 자기가 가진 것보다 많이 줄 수 없어요.",
  },
  switch: {
    makeBots: "{{name}}님이 봇을 만들 수 있음",
    files: "{{name}}님이 작업 폴더를 쓸 수 있음",
    budget: "{{name}}님이 예산을 바꿀 수 있음",
    invite: "{{name}}님이 사람을 초대할 수 있음",
  },
  changedMeanwhile: "그사이에 누군가 바꿨어요. 다시 확인한 다음 바꾸세요.",
  saveFailed: "저장하지 못했어요. 다시 시도해 주세요.",
  close: {
    title: "계정 닫기",
    hint: "모든 곳에서 로그아웃되고 로그인할 수 없어요. 채팅과 봇은 다시 열 때까지 남아요.",
    own: "자기 계정은 닫을 수 없어요. 다른 소유자가 할 수 있어요.",
    reopen: "계정 다시 열기",
    reopenHint: "이전처럼 로그인하고 봇과 채팅을 돌려받아요.",
    done: "{{name}}님의 계정을 닫았어요.",
    undo: "실행 취소",
    reopened: "{{name}}님의 계정을 다시 열었어요.",
    failed: "계정을 바꾸지 못했어요. 다시 시도해 주세요.",
  },
};
