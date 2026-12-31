import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "다시 시도",
  copyFailed: "복사하지 못했어요. 선택해서 직접 복사하세요.",
  loadFailed: "페이지 일부를 불러오지 못했어요.",
  refreshFailed: "새로고침하지 못했어요. 보이는 내용이 오래됐을 수 있어요.",
  ownerOnly: "소유자만 열 수 있어요. 필요하면 소유자에게 요청하세요.",
  loading: "불러오는 중…",
  refreshing: "페이지 새로고침 중…",
  back: "뒤로",
  previousPicture: "이전 이미지",
  nextPicture: "다음 이미지",
  pictureOf: "{{at}}/{{count}}",
  close: "닫기",
  fullScreen: "전체 화면",
  print: "인쇄 또는 PDF로 저장",
  search: "검색",
  noMatch: "“{{query}}” 검색 결과가 없어요",
  serverDays: "날짜는 서버 시간 기준이에요({{zone}}).",
  colour: {
    system: "색상 선택기 열기",
    label: "직접 지정한 색상, hex 또는 rgb",
    placeholder: "직접 입력, 예: #0ea5e9",
    invalid: "#0ea5e9 또는 rgb(14, 165, 233) 형식으로 입력하세요.",
  },
  time: {
    hour: "시",
    minute: "분",
    half: "오전 또는 오후",
  },
  date: {
    previousMonth: "이전 달",
    nextMonth: "다음 달",
  },
};
