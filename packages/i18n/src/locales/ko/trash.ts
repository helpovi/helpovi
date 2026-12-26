import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "삭제됨",
  intro: "봇과 주제는 30일 동안 여기에 남아요. 그 뒤에는 완전히 삭제돼요.",
  restoreNote:
    "봇은 채팅, 메모리, 노하우, 쓰던 사람과 함께 돌아와요. 루틴은 일시 중지된 상태로 돌아와요. 다른 봇이 넘겨받은 일은 그쪽에 남아요.",
  empty: "최근 30일 동안 삭제한 것이 없어요.",
  loadError: "삭제한 것을 읽지 못했어요.",
  bots: "봇",
  topics: "주제",
  untitled: "이름 없는 주제",
  deletedOn: "{{date}}에 삭제됨",
  deletedBy: "{{name}}님이 {{date}}에 삭제",
  goesOn: "완전 삭제 날짜: {{date}}",
  with: "{{name}} 봇과",
  botFirst: "먼저 {{name}} 봇을 복원하세요. 그러면 여기에서 주제를 복원할 수 있어요.",
  botFirstUnnamed: "먼저 그 봇을 복원하세요. 그러면 여기에서 주제를 복원할 수 있어요.",
  notYours: "주제를 시작한 사람만 복원할 수 있어요.",
  failed: {
    unreachable: "완전히 삭제하지 못했어요. 컴퓨터가 응답하지 않았어요. 서버가 다시 시도해요.",
    busy: "완전히 삭제하지 못했어요. 봇이 작업 중이에요. 서버가 다시 시도해요.",
    refused: "완전히 삭제하지 못했어요. 서버가 다시 시도해요.",
  },
  restore: "복원",
  restoreNamed: "{{name}} 복원",
  undo: "실행 취소",
  botRestored: "{{name}} 봇이 돌아왔어요. 루틴은 일시 중지돼 있어요.",
  topicRestored: "{{name}} 주제를 복원했어요.",
  restoreFailed: "{{name}} 복원에 실패했어요. 아직 설정 > 삭제됨에 있어요.",
  purge: "지금 삭제",
  options: "{{name}} 옵션",
  confirm: {
    title: "{{name}} 완전히 삭제할까요?",
    bot: "채팅, 메모리, 노하우, 설정, 회의 메모가 지금 모두에게서 삭제돼요. 되돌릴 방법이 없어요.",
    topic:
      "읽는 모두의 메시지가 지금 삭제돼요. 되돌릴 방법이 없어요. 봇이 여기에서 배운 것은 봇의 메모리에 남아요.",
    cancel: "남기기",
    confirm: "완전히 삭제",
  },
  purged: "{{name}} 항목을 완전히 삭제했어요.",
  purgeLater: "{{name}} 항목을 아직 완전히 삭제하지 못했어요. 서버가 다시 시도해요.",
  purgeFailed: "{{name}} 항목을 완전히 삭제하지 못했어요. 다시 시도해 주세요.",
};
