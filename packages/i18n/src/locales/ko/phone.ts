import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "로그인한 계정: {{name}}",
    workspaces: "내 워크스페이스",
    remove: "이 휴대폰에서 제거",
    connected: "{{host}} 주소는 Novogent예요.",
    offline: "{{host}} 주소가 응답하지 않았어요. 연결을 확인하거나 서버가 켜져 있는지 확인하세요.",
    serverTooOld: {
      title: "이 워크스페이스는 업데이트가 필요해요",
      body: "{{host}}의 Novogent가 이 앱이 지원하는 버전보다 오래됐어요. 소유자가 웹의 설정 > 서버에서 업데이트할 수 있어요.",
    },
    appTooOld: {
      title: "이 앱은 업데이트가 필요해요",
      reopen:
        "{{host}}의 Novogent가 더 새 버전이고 업데이트가 준비됐어요. 앱을 닫았다가 다시 여세요.",
      install:
        "{{host}}의 Novogent가 이 앱이 지원하는 버전보다 새로워요. 최신 앱을 설치한 다음 다시 여세요.",
    },
  },
  signIn: {
    title: "{{host}}에 로그인",
    waiting: "거기에서 로그인하고 이 코드를 승인하세요. 앱은 자동으로 로그인돼요.",
    wrongPassword: "이메일이나 비밀번호가 틀렸어요.",
    tooMany: "시도가 너무 많아요. 1분 뒤에 다시 시도해 주세요.",
    denied: "브라우저에서 로그인을 거절했어요.",
    expired: "승인하기 전에 코드가 만료됐어요. 다시 시도해 주세요.",
    failed: "로그인하지 못했어요. 연결을 확인하고 다시 시도해 주세요.",
  },
  pair: {
    scan: "코드 스캔",
    where: "로그인한 컴퓨터에서 설정 > 로그인 및 보안을 열고 코드를 표시하세요.",
    body: "내 Novogent의 코드를 방금 스캔한 경우에만 계속하세요.",
    noCamera: "앱이 카메라를 사용할 수 없어요. 휴대폰 설정에서 허용하거나 주소를 입력하세요.",
    unreachable:
      "{{host}} 주소가 응답하지 않았어요. 휴대폰이 온라인이고 연결할 수 있는지 확인하세요.",
    used: "이 코드는 만료됐거나 이미 사용됐어요. 새 코드를 표시해 스캔하세요.",
    other:
      "이 코드는 {{host}}의 다른 계정용이에요. 이 휴대폰에서 계정을 바꾸려면 먼저 거기에서 로그아웃하세요.",
    failed: "로그인하지 못했어요. 다시 시도해 주세요.",
  },
  lock: {
    title: "앱 잠금",
    body: "앱으로 돌아오면 얼굴, 지문 또는 암호를 묻고, 앱 전환 화면에서는 내용을 가려요.",
    bodyAndroid:
      "앱으로 돌아오면 얼굴, 지문 또는 화면 잠금을 물어요. 앱 전환 화면에서는 내용을 가리고 앱 화면 캡처는 꺼져요.",
    noPasscode: "먼저 휴대폰 설정에서 화면 잠금을 설정하세요.",
    locked: "Novogent가 잠겨 있어요",
    unlock: "잠금 해제",
    ask: "Novogent 잠금 해제",
  },
  files: {
    from: "어디에서 가져올까요?",
    library: "사진 및 동영상",
    camera: "사진 찍기",
    documents: "파일",
    paste: "사진 붙여넣기",
    noPicture: "클립보드에 사진이 없어요.",
    noCamera: "앱이 카메라를 사용할 수 없어요. 휴대폰 설정에서 허용하세요.",
    notRead: "그 파일을 읽지 못했어요. 다시 시도해 주세요.",
    sending: "{{percent}}%",
    share: "저장 또는 공유",
    shareNamed: "{{name}} 저장 또는 공유",
    openElsewhere: "다른 앱에서 열기",
    noApp: "이 휴대폰에는 {{name}} 파일을 열 수 있는 앱이 없어요.",
    refused: "이 파일은 열 수 없어요.",
    options: "필터 및 정렬",
    seek: "{{name}}의 재생 위치",
    zoom: "자세히 보려면 두 손가락으로 벌리거나 두 번 누르세요.",
  },
  push: {
    blocked: "휴대폰에서 Novogent의 알림을 차단했어요. 휴대폰 설정에서 허용한 다음 켜세요.",
    noPush: "이 휴대폰은 Google Play 알림을 등록하지 못했어요. 나중에 다시 시도해 주세요.",
    general: "새 소식이 있어요. Novogent를 열어 확인하세요.",
    sending: "답변 보내는 중",
    failed: "답변이 접수되지 않았어요. Novogent를 열어 답하세요.",
    gone: "이 알림의 대상이 이제 없어요.",
    channel: {
      requests: "요청 및 결정",
      messages: "메시지",
      calls: "부재중 통화",
      routines: "루틴",
      company: "일과 예산",
    },
  },
  progress: {
    channel: "작업 중인 봇",
    stopping: "중지하는 중",
    failed: "중지하지 못했어요. Novogent를 여세요",
  },
  board: {
    choose: "선택",
  },
  chat: {
    select: "글 선택",
    selectHint: "한 단어를 길게 누르고 원하는 마지막 단어까지 드래그하세요.",
    emojiHint: "키보드로 아무 이모지나 입력하세요.",
  },
  groups: {
    link: {
      title: "이 휴대폰에는 그 워크스페이스가 없어요",
      body: "링크는 {{host}}의 것이에요. 그 워크스페이스를 추가하고 로그인한 다음 링크를 다시 여세요.",
    },
  },
  cards: {
    frameAsks: "이 페이지를 계속하게 할까요?",
    frameOpens: "이 주소를 열까요?",
    frameSends: "이것을 봇에게 보낼까요?",
    frameYes: "계속",
  },
  company: {
    moveUnder: "다른 상위로 옮기기",
    moved: "{{name}}의 보고 대상: {{to}}.",
    movedToTop: "{{name}}의 보고 대상이 없어졌어요.",
  },
  abilities: {
    toApp: "{{service}} 로그인을 마치기 위해 앱으로 돌아가요.",
    openApp: "앱 열기",
    shareCode: "코드 저장 또는 공유",
    codeName: "코드",
    shareFailed: "코드를 공유하지 못했어요. 다시 시도해 주세요.",
  },
  settings: {
    textSize: "휴대폰 설정의 글자 크기를 따라요.",
    otherPerson: "거기에 다른 사람이 로그인했어요. 내 계정으로 로그인하세요.",
    passkeyInBrowser: "휴대폰 브라우저에서 이 워크스페이스를 열어요.",
    pairAnother: "주소나 비밀번호를 입력하지 않고 다른 휴대폰을 로그인해요.",
    sendLink: "링크 보내기",
    openPhoneSettings: "휴대폰 설정 열기",
    notifyAlways:
      "앱이 닫혀 있어도 봇이 끝냈거나, 확인이 필요하거나, 루틴에 새 소식이 있으면 Novogent가 알려 줘요.",
    notifyWhileOpen:
      "앱이 열려 있는 동안 봇이 끝냈거나, 확인이 필요하거나, 루틴에 새 소식이 있으면 Novogent가 알려 줘요. 닫으면 여기에는 아무것도 오지 않아요.",
    notifyUnsupported:
      "이 휴대폰에는 알림을 전달하는 Google Play 서비스가 없어 알림이 오지 않아요.",
    menuHint: "옵션 버튼으로 페이지나 그룹을 옮기세요. 숨긴 페이지는 “더 보기”에 남아요.",
    menuEmpty: "아직 페이지가 없어요. 옵션 버튼으로 여기에 옮기세요.",
    menuAllShown: "모든 페이지가 메뉴에 있어요.",
    moveTo: "{{name}} 위치로 이동",
    colour: {
      title: "색 고르기",
      use: "이 색 사용",
      hue: "색조",
      saturation: "채도",
      brightness: "밝기",
    },
  },
  voice: {
    micDenied:
      "앱이 마이크를 사용할 수 없어요. 휴대폰 설정에서 허용하세요. 입력은 계속할 수 있어요.",
    paused: "휴대폰의 다른 앱이 소리를 가져갔어요. 통화가 보류 중이에요.",
    resume: "통화 계속",
    speed: "재생 속도 {{speed}}",
    tooLong: "녹음이 너무 길어 여기에서 재생할 수 없어요. 파일에서 여세요.",
    gestures:
      "누르면 클릭, 길게 누르면 마우스 오른쪽 클릭, 드래그하면 선택돼요. 두 손가락으로 스크롤하고 벌려서 확대해요.",
    whole: "전체 화면 보기",
  },
  apps: {
    saves: "이 파일을 저장할까요?",
    noMicrophone: "앱이 마이크를 사용할 수 없어요. 휴대폰 설정에서 허용한 다음 다시 시도해 주세요.",
  },
  server: {
    workspaceThere:
      "이 워크스페이스는 서버 컴퓨터에서만 열려요. 여기에서 열려면 거기의 설정에서 원격 접속을 설정하세요.",
    copyCode: "코드 복사",
    codeCopied: "복사됨",
    sendThere: "다른 기기로 보내기",
    leavingPhone:
      "이 휴대폰에서는 {{address}}의 워크스페이스에 접속할 수 없게 돼요. 이후에는 {{next}}에서 여세요.",
    leavingPhoneThere:
      "이 휴대폰에서는 워크스페이스에 접속할 수 없게 돼요. 이후에는 서버 컴퓨터의 http://localhost:{{port}} 에서만 열려요.",
    elsewhere: "Novogent가 새 주소로 옮기는 중이에요. 잠시 후 거기에서 여세요.",
    onlyThere: "Novogent가 이제 서버 컴퓨터에서만 열려요. 거기에서 이 주소를 사용하세요.",
    notThereYet: "이 휴대폰에서는 아직 새 주소가 응답하지 않아요. 잠시 후 다시 시도해 주세요.",
  },
  notFound: {
    title: "존재하지 않는 페이지예요",
    home: "처음으로 가기",
  },
};
