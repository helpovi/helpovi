import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "설정",
  loadError: "지금은 서버에 연결할 수 없어요. 실행 중인지 확인하고 다시 시도해 주세요.",
  hermesOffline: "지금은 Hermes에 연결할 수 없어요. 실행 중인지 확인하고 다시 시도해 주세요.",
  repair: {
    intro:
      "복구하면 Hermes를 다시 찾아 게이트웨이 서비스를 업데이트하고 연결을 확인해요. 워크스페이스 데이터는 그대로 유지돼요.",
    start: "연결 복구",
    running: "복구 중…",
    reason: "Hermes 메시지",
    done: "복구했어요. 이제 Helpovi가 Hermes에 다시 연결돼요.",
    restarting: "복구했어요. 적용하려고 Helpovi를 다시 시작하는 중…",
    notDone: "아직 Hermes에 연결할 수 없어요. 위의 마지막 단계에서 이유를 확인하세요.",
    failed: "복구가 도중에 중단됐어요. 다시 시도해 주세요.",
    notInstalled: "이 서버는 Helpovi가 복구할 수 있는 방식으로 설치되지 않았어요.",
  },
  readOnly: "소유자만 변경할 수 있어요.",
  mainBot: {
    fallback: "메인 봇",
  },
  sections: {
    label: "설정 메뉴",
    setup: "초기 설정",
    account: "계정",
    company: "워크스페이스",
    models: "모델",
    notifications: "알림",
    security: "보안",
    assistants: "AI 어시스턴트",
    remoteAccess: "원격 접속",
    backups: "백업",
    memory: "메모리",
    server: "서버",
    changes: "변경 기록",
    deleted: "삭제됨",
    about: "정보",
  },
  groups: {
    you: "나",
    workspace: "워크스페이스와 봇",
    server: "서버와 접속",
  },
  search: {
    label: "설정 검색",
    results: "찾은 설정",
    found_other: "설정 {{count}}개를 찾았어요",
    none: "일치하는 설정이 없어요. 다른 단어로 찾아보세요.",
    everywhere: "Helpovi 전체에서 검색",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_other: "서비스 {{count}}개",
    quiet: "방해 금지 {{start}}~{{end}}",
    devices_other: "기기 {{count}}대",
    version: "버전 {{version}}",
    serverHealthy: "정상 작동 중",
    serverDegraded: "점검 필요",
    serverUnreachable: "Hermes에 연결할 수 없음",
  },
  account: {
    title: "계정",
    intro: "이 워크스페이스의 사람들에게 이름과 사진이 표시돼요.",
  },
  company: {
    title: "워크스페이스",
    intro: "이름, 색상과 로고는 이 워크스페이스의 모두에게 똑같이 보여요.",
    name: "이름",
    nameHint: "워크스페이스 아이콘 옆, 메뉴와 워크스페이스 페이지에 표시돼요.",
    nameFailed: "이름을 저장하지 못했어요. 다시 시도해 주세요.",
    saveName: "이름 저장",
    timeZone: "시간대",
    timeZoneNote:
      "새 루틴과 주간 보고서는 이 시간대를 따라요. 이미 있는 루틴은 원래 시간대를 유지해요.",
    timeZoneFailed: "시간대를 저장하지 못했어요. 다시 시도해 주세요.",
    contents: "워크스페이스 구성",
    teams: "팀",
    budget: "예산",
    monthlyLimit: "월 한도",
    noLimit: "없음",
    spent: "이번 달 지출",
    spentShare: "{{spent}} · {{share}}%",
  },
  rows: {
    models: "모델",
    modelsNone: "아직 없음",
    bots: "봇",
    people: "사람",
    transfer: "이전과 인계",
    backupsOn: "켜짐",
    backupsOff: "꺼짐",
  },
  chat: {
    title: "채팅",
    steps: "봇이 일하는 동안 단계 보기",
    stepsNote: "끄면 마지막 단계만 표시돼요. 누르면 모두 볼 수 있어요.",
    lookout: "봇이 일하는 동안 참고 메모 받기",
    lookoutNote:
      "봇이 오래 걸리는 일을 마치면 채팅을 짧게 훑어보고, 놓치면 아쉬울 만한 것이 있으면 하나만 알려 줘요. 그 봇의 모델을 써요.",
    suggest: "내 다음 메시지 추천",
    suggestNote:
      "답장 뒤에 빈 입력창에 다음에 물을 만한 것을 보여 줘요. 직접 보낼 때만 전송돼요. 추천마다 봇의 모델에 짧은 요청을 한 번 더 보내며 비용이 조금 들어요.",
  },
  appearance: {
    title: "디스플레이",
    theme: "테마",
    system: "시스템 설정",
    light: "라이트",
    dark: "다크",
    sample: "가",
    textSize: "글자 크기",
    small: "작은 글자",
    default: "기본 글자 크기",
    large: "큰 글자",
    larger: "더 큰 글자",
    largest: "가장 큰 글자",
    note: "계정에 저장되기 때문에 어느 기기에서 로그인해도 똑같이 보여요.",
    columnsNote: "페이지만 화면에 남아요. 다시 보이게 하려면 {{keys}}",
    companyColour: "워크스페이스 색상",
    companyColourNote:
      "메뉴 맨 위의 아이콘이 모두에게 이 색으로 보여요. 다른 워크스페이스와 구분하기 쉬운 색을 고르세요.",
    companyColourFailed: "색상을 변경하지 못했어요. 다시 시도해 주세요.",
    companyLogo: "워크스페이스 로고",
    companyLogoNote:
      "넓은 화면의 왼쪽, 브라우저 탭과 데스크톱 앱의 워크스페이스 목록에서 모두에게 보여요.",
    companyLogoFailed: "로고를 변경하지 못했어요. 다시 시도해 주세요.",
  },
  picture: {
    choose: "이미지 선택",
    change: "변경",
    remove: "제거",
    unreadable: "이 파일은 이미지로 읽을 수 없어요. PNG, JPEG, WebP나 SVG 파일을 골라 주세요.",
  },
  profile: {
    title: "프로필",
    picture: "내 사진",
    pictureNote: "이 워크스페이스의 모두에게 이름 옆에 표시돼요.",
    pictureFailed: "사진을 변경하지 못했어요. 다시 시도해 주세요.",
    name: "이름",
    nameHint: "이 워크스페이스에서 다른 사람에게 보이는 이름이에요.",
    nameEmpty: "이름을 입력하세요.",
    nameFailed: "이름을 변경하지 못했어요. 다시 시도해 주세요.",
    save: "저장",
    email: "이메일",
  },
  language: {
    title: "언어",
    beta: "{{name}} (베타)",
  },
  timeZone: {
    title: "시간대",
    note: "모든 시간을 이 시간대로 표시하고 설정해요.",
    device: "자동({{zone}})",
    server: "서버 시간대",
    company: "워크스페이스 시간대",
  },
  signOut: "로그아웃",
  signingOut: "로그아웃 중…",
  signOutFailed: "로그아웃하지 못했어요. 연결을 확인하고 다시 시도해 주세요.",
  backups: {
    title: "백업",
    intro:
      "정한 일정에 맞춰 워크스페이스의 기록, 계정, 작업 폴더와 메모리를 백업해요. 연결된 컴퓨터마다 봇, 대화와 루틴도 함께 백업해요.",
    unavailable:
      "이 서버는 설치 폴더 없이 실행돼 백업을 만들지 않아요. Helpovi를 중지하고 데이터 폴더를 직접 복사하세요.",
    unavailableRestore:
      "이전 상태로 돌아가려면 Helpovi를 중지하고 직접 보관한 사본으로 데이터 폴더를 되돌린 다음 다시 시작하세요.",
    off: {
      title: "워크스페이스를 정기적으로 백업하기",
      body: "모든 백업은 나만 가지고 있는 복구 키로 암호화돼요. 키가 없으면 Helpovi를 포함해 누구도 백업을 열 수 없어요.",
      start: "백업 켜기",
      bodyKept: "전에 저장한 복구 키로 백업을 계속해요. 그 키가 더 이상 없다면 새로 만드세요.",
      resume: "저장한 키로 켜기",
    },
    key: {
      title: "내 복구 키",
      body: "비밀번호 관리 앱에 저장하거나 인쇄해서 안전한 곳에 두세요. 앞으로 만드는 모든 백업을 이 키로 열어요. Helpovi는 키를 보관하지 않아서 다시 보여 줄 수 없어요.",
      replacing:
        "이전에 만든 백업은 계속 예전 키로만 열려요. 그 백업이 모두 사라질 때까지 예전 키도 보관하세요.",
      copy: "복사",
      copied: "복사됨",
      save: "파일로 저장",
      fileName: "helpovi-recovery-key.txt",
      fileText:
        "# Helpovi 복구 키\n# 이 키로 만든 백업을 열 때 써요: helpovi restore --key-file <이 파일> 또는 age -d -i <이 파일>\n{{key}}\n",
      saved: "복구 키를 저장했어요",
      turnOn: "백업 켜기",
      useNew: "새 키 사용",
      cancel: "취소",
      failed: "키를 만들지 못했어요. 다시 시도해 주세요.",
      gone: "이 키 다음에 다른 복구 키를 만들어서 백업에 이 키를 쓰지 않아요. 새 키를 만들어 저장하세요.",
    },
    status: {
      title: "상태",
      last: "마지막 백업",
      never: "아직 없음",
      next: "다음 백업",
      soon: "몇 분 후",
      running: "백업 중",
      now: "지금 백업",
      failed: "마지막 백업 실패",
    },
    steps: {
      hermes: "봇 백업 중",
      database: "Helpovi 기록 백업 중",
      memory: "메모리 백업 중",
      archive: "백업 암호화 중",
      folder: "폴더로 복사 중",
      s3: "저장소에 업로드 중",
    },
    problems: {
      off: "아직 백업용 복구 키가 없어요.",
      notInstalled: "이 서버는 백업을 만들지 않아요.",
      busy: "다른 백업이나 복원이 진행 중이에요. 끝나면 다시 시도해 주세요.",
      changed:
        "백업하는 동안 봇이 작업 중이어서 백업을 남기지 않았어요. 끝난 뒤에 다시 시도해 주세요.",
      hermes: "Hermes를 백업하지 못했어요. 실행 중인지 확인하고 다시 시도해 주세요.",
      database: "Helpovi 기록을 읽지 못했어요.",
      archive: "백업을 저장하지 못했어요. 서버 디스크에 남은 공간을 확인해 주세요.",
    },
    missingMachines:
      "마지막 백업에 페어링된 컴퓨터 일부의 데이터가 빠졌어요. 워크스페이스를 복원하기 전에 컴퓨터를 다시 연결하고 백업을 새로 만드세요.",
    missingMemory:
      "메모리 서비스가 꺼져 있어서 마지막 백업에 메모리 데이터베이스가 빠졌어요. 설정 > 메모리에서 확인하세요.",
    missingHermesFiles:
      "Hermes가 마지막 백업에서 파일 몇 개를 제외했어요. 나머지는 모두 들어 있어요.",
    missingMemoryElsewhere:
      "메모리는 Helpovi가 여기에서 백업할 수 없는 별도 서비스로 실행돼서 데이터베이스가 백업에 없어요. 실행되는 곳에서 백업하세요. 복원해도 그대로예요.",
    sameVolume:
      "Helpovi는 컨테이너에서 실행되며 이 백업은 워크스페이스와 같은 볼륨에 있어요. 볼륨을 잃으면 백업도 사라져요. 아래에서 S3 저장소 복사를 설정하거나 백업을 다운로드해 다른 곳에 보관하세요.",
    leftOut: {
      title: "백업에 없는 것",
      signIns: "봇이 브라우저에서 로그인한 사이트. 복원 후에 다시 로그인하세요.",
      downloads:
        "로컬 모델, 프로그램, 캐시처럼 봇의 도구가 다시 받을 수 있는 것. 복원 후 첫 사용은 더 오래 걸려요.",
      memory: "Helpovi가 직접 실행하지 않는 메모리 서비스의 데이터베이스.",
    },
    folderFailed: "마지막 백업을 폴더로 복사하지 못했어요.",
    s3Failed: "마지막 백업을 저장소에 업로드하지 못했어요.",
    kept: {
      title: "서버에 있는 백업",
      footer:
        "서버의 {{location}} 폴더에 있어요. 저장 위치마다 최신 백업을 {{count}}개씩 보관해요.",
      incomplete: "불완전한 백업",
      memory: "메모리 포함",
      beforeRestore: "복원 직전에 만듦",
      download: "{{date}} 백업 다운로드",
      none: "첫 백업이 끝나면 여기에 표시돼요.",
    },
    schedule: {
      title: "일정",
      shortcuts: "바로 고르기",
      nightly: "매일 오전 4:00",
      sixHours: "6시간마다",
      hourly: "1시간마다",
      weekly: "매주 일요일 오전 4:00",
      custom: "직접 설정",
      clock: "서버 시간 기준이에요({{zone}}).",
      label: "cron 표현식",
      hint: "분, 시, 일, 월, 요일 순서로 쓰고 서버 시간({{zone}})을 따라요.",
      next: "다음: {{runs}}.",
      invalid:
        "실행할 수 있는 일정이 아니에요. 다섯 칸을 모두 채워 주세요. 예: 0 4 * * * (매일 오전 4:00)",
      save: "저장",
      footer:
        "서버가 꺼져 있어 놓친 백업은 서버가 켜지면 바로 실행돼요. “지금 백업”을 누르면 언제든 백업할 수 있어요.",
    },
    keep: {
      title: "보관 개수",
      label: "저장 위치마다 보관할 백업 수",
      roomLabel: "저장 위치마다 백업에 쓸 최대 공간(GB)",
      roomHint:
        "제한이 없으면 비워 두세요. 가장 오래된 백업부터 삭제되고, 최신 백업은 이 크기를 넘어도 남아요.",
      roomInvalid: "GB 단위의 정수를 입력하거나 비워 두세요.",
      hint: "새 백업을 만들면 가장 오래된 백업이 삭제돼요.",
      invalid: "1부터 {{max}}까지의 정수를 입력하세요.",
      save: "저장",
    },
    folder: {
      title: "폴더로 복사",
      footer:
        "다른 디스크나 동기화 앱이 업로드하는 폴더처럼 서버 컴퓨터에 있는 폴더예요. 백업할 때마다 이곳에도 복사돼요.",
      label: "폴더",
      hint: "이미 있는 폴더의 전체 경로, 예: /mnt/backup/helpovi",
      none: "없음",
      save: "저장",
      remove: "복사 중지",
      unwritable:
        "이 폴더에 저장할 수 없어요. 폴더가 있는지, 서버에 쓰기 권한이 있는지 확인해 주세요.",
    },
    s3: {
      title: "S3 저장소로 복사",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 등 S3 API를 지원하는 저장소를 쓸 수 있어요. 백업할 때마다 암호화된 상태로 이곳에도 업로드돼요.",
      endpoint: "엔드포인트",
      endpointHint:
        "예: https://<account>.r2.cloudflarestorage.com 또는 https://s3.eu-central-1.amazonaws.com",
      region: "리전",
      regionHint: "Cloudflare R2는 auto",
      bucket: "버킷",
      prefix: "버킷 안의 폴더",
      prefixHint: "선택 사항, /로 끝나야 해요. 예: helpovi/",
      accessKeyId: "액세스 키 ID",
      secretAccessKey: "시크릿 액세스 키",
      secretKept: "저장된 키를 그대로 쓰려면 비워 두세요",
      save: "확인하고 저장",
      remove: "업로드 중지",
      refused: "저장소에서 키를 거부했어요({{code}}). 버킷과 키의 권한을 확인해 주세요.",
      unreachable: "저장소에 연결하지 못했어요. 엔드포인트를 확인해 주세요.",
      needsSecret: "시크릿 액세스 키를 입력하세요.",
    },
    recovery: {
      title: "복구 키",
      newKey: "새 복구 키 만들기",
      newKeyHint: "다른 사람이 키를 봤을 수 있을 때 쓰세요",
    },
    turnOff: "백업 끄기",
    turnedOff: "백업 꺼짐",
    undo: "실행 취소",
    saved: "백업 설정을 저장했어요",
    row: {
      failed: "마지막 백업 실패",
      copyFailed: "마지막 복사 실패",
    },
    tell: {
      title: "백업이 안 되고 있어요",
      copyTitle: "백업이 복사되지 않고 있어요",
      body: "{{why}} Helpovi가 다음 예정 시각에 다시 시도해요. 무엇이 필요한지 [설정 > 백업](/settings/backups)에서 확인하세요.",
    },
    restore: {
      title: "복원",
      footer:
        "복원을 되돌릴 수 있도록 먼저 이 서버를 백업해요. 복원하면 워크스페이스 데이터가 바뀌고 모두 로그아웃돼요. 백업한 뒤에 누군가의 접근 권한에서 뺀 봇은 복원해도 그 사람에게 돌아가지 않아요. 새 컴퓨터에서는 처음에 소유자만 자기 봇을 그대로 쓸 수 있어요. 조직도 페이지의 “조직도 최근 변경”에서 “실행 취소”를 누르면 모두가 자기 봇을 한 번에 돌려받아요.",
      pairing:
        "페어링된 컴퓨터마다 Helpovi 데스크톱 앱을 여세요. 복원한 백업에 있는 그 컴퓨터의 아카이브와, 워크스페이스에서 새로 받은 페어링 코드를 쓰세요.",
      start: "백업 복원",
      startHint: "서버, 폴더, 저장소나 이 기기의 파일에서",
      container:
        "여기에서는 Helpovi가 컨테이너에서 실행돼요. 복원하면 컨테이너를 중지하고 다시 시작할 때 백업을 적용해요. Docker와 Coolify는 재시작 정책이 꺼져 있지 않으면 자동으로 시작해요. 꺼져 있으면 직접 시작하세요.",
      noService: {
        title: "이 서버는 스스로 다시 시작할 수 없어요",
        body: "백업을 복원하려면 Helpovi를 멈춰야 하는데, 여기에는 다시 시작해 줄 서비스가 없어요. 서버 컴퓨터에서 백업 파일로 helpovi restore 명령어를 실행하세요.",
      },
      last: "마지막 복원",
      stages: {
        fetching: "저장소에서 백업 다운로드 중",
        opening: "백업 여는 중",
        undoPoint: "복원을 되돌릴 수 있도록 현재 상태 백업 중",
        stopping: "Helpovi와 봇 중지 중",
        hermes: "봇 복원 중",
        database: "Helpovi 기록 복원 중",
        workspace: "작업 폴더 복원 중",
        memory: "메모리 복원 중",
        starting: "Helpovi 다시 시작 중",
      },
      restarting:
        "백업을 복원하는 동안 Helpovi가 멈춰요. 다시 켜지면 이 페이지가 자동으로 이어져요.",
      done: "{{date}} 백업으로 이 서버를 복원했어요.",
      undo: "되돌리려면 복원 직전에 만든 백업({{backup}})을 같은 복구 키로 복원하세요.",
      changedUndo:
        "백업의 일부만 복원됐어요. 이전으로 돌아가려면 복원 직전에 만든 백업({{backup}})을 같은 복구 키로 복원하세요.",
      hermesNote: "Hermes가 일부 파일을 제외했어요.",
      hermesSays: "Hermes 메시지",
      workspaceAside: "원래 있던 작업 폴더는 서버의 {{folder}}에 옮겨 두었어요.",
      memoryFailed: "메모리를 복원하지 못했어요. 필요한 조치는 설정 > 메모리에서 확인하세요.",
      signIn:
        "Helpovi가 백업에 있던 계정으로 다시 켜졌어요. 복원 결과를 보려면 백업 당시의 계정으로 로그인하세요.",
      signInAction: "로그인",
      notBack:
        "Helpovi가 아직 돌아오지 않았어요. 몇 분 뒤에 이 페이지를 새로고침하세요. 계속 안 되면 서버 컴퓨터에서 Helpovi 또는 Helpovi를 실행하는 컨테이너를 시작하세요.",
      problems: {
        notInstalled: "이 서버는 복원할 수 있는 방식으로 설치되지 않았어요.",
        noService:
          "복원한 뒤 이 서버를 다시 시작해 줄 서비스가 없어요. 서버 컴퓨터에서 helpovi restore 명령어를 실행하세요.",
        busy: "백업이나 다른 복원이 진행 중이에요. 끝나면 다시 시도해 주세요.",
        updating: "Hermes를 업데이트하는 중이에요. 업데이트가 끝나면 복원하세요.",
        noFile: "백업이 원래 있던 곳에 없어요. 다시 골라 주세요.",
        fetch:
          "저장소에서 백업을 다운로드하지 못했어요. “S3 저장소로 복사” 설정을 확인하고 다시 시도해 주세요.",
        wrongKey: "이 복구 키로는 백업을 열 수 없어요.",
        notABackup: "올바른 백업인지 확인하지 못했어요. 온전한 다른 백업을 골라 주세요.",
        otherVersion:
          "더 최신 버전의 Helpovi 또는 Hermes로 만든 백업이라 아무것도 바꾸지 않았어요. 먼저 여기 있는 Helpovi를 업데이트한 다음 복원하세요.",
        otherAccess:
          "이 백업 이후 여기의 계정이나 권한이 바뀌었거나 다른 워크스페이스의 백업이라 아무것도 바꾸지 않았어요. 계정을 만들기 전의 새 빈 Helpovi에 복원하세요.",
        undoPoint: "현재 상태를 먼저 백업하지 못해서 아무것도 복원하지 않았어요.",
        hermesRefused:
          "Hermes가 백업을 거부해서 아무것도 복원하지 않았어요. 이 Helpovi는 그대로예요.",
        failed: "복원이 도중에 중단됐어요.",
        lost: "복원이 끝났지만 결과를 확인할 수 없어요.",
      },
      sheet: {
        title: "백업 복원",
        description: "이 서버의 워크스페이스 데이터가 선택한 백업으로 바뀌어요.",
        backup: "백업",
        choose: "백업 선택",
        loadFailed: "지금은 백업 목록을 불러올 수 없어요.",
        none: "아직 백업이 없어요. 이 기기에서 업로드해 보세요.",
        incomplete:
          "워크스페이스를 복원하려면 온전한 백업이 필요해요. 다른 백업을 고르거나 파일을 업로드하세요.",
        unverified: "확인 안 됨",
        checkOnOpen: "아직 확인하지 않은 파일이에요. 데이터를 바꾸기 전에 복구 키로 먼저 확인해요.",
        places: {
          here: "서버",
          folder: "폴더",
          s3: "저장소",
        },
        unread: {
          folder: "백업을 복사해 두는 폴더를 읽지 못해서 그곳의 백업은 목록에 없어요.",
          s3: "저장소에 연결하지 못해서 그곳의 백업은 목록에 없어요.",
        },
        upload: "백업 파일 업로드",
        uploading: "{{name}} 업로드 중: {{percent}}",
        uploaded: "이 기기에서: {{name}}",
        uploadFailed: "업로드가 중단됐어요. 다시 시도해 주세요.",
        uploadNoRoom:
          "서버 디스크에 이 백업을 저장할 공간이 없어요. 공간을 비우고 다시 시도해 주세요.",
        cancelUpload: "업로드 취소",
        key: "복구 키",
        keyHint: "백업을 켤 때 저장한 키예요. AGE-SECRET-KEY-PQ-1로 시작해요.",
        warning:
          "현재 데이터를 먼저 백업하고 나서 선택한 백업으로 바꿔요. 모두 로그아웃되니, 다시 시작되면 백업에 있던 계정으로 로그인하세요.",
        run: "복원",
      },
    },
    moving: {
      title: "다른 컴퓨터로 옮기기",
      steps:
        "전체 백업을 만들고 봇이 한곳에서만 실행되도록 이전 서버를 끄세요. 새 컴퓨터에 같은 버전의 Helpovi를 설치하세요. 거기에서 계정을 만들기 전에 백업 파일과 복구 키로 helpovi restore를 실행하세요.",
    },
  },
  remoteAccess: {
    title: "원격 접속",
    intro: "집, 사무실이나 밖에서 휴대폰과 다른 컴퓨터로 이 Helpovi에 접속하는 방법이에요.",
    now: "현재",
    alsoAt: "다른 접속 주소: {{addresses}}.",
    reach: {
      checking: "열리는지 확인 중",
      open: "열려요",
      silent: "열리지 않아요",
      silentWith: {
        cloudflare:
          "Helpovi가 터널을 다시 시작해 봤어요. 이 컴퓨터의 인터넷 연결과 Cloudflare 계정의 도메인을 확인하세요.",
        cloudflareToken:
          "Cloudflare 대시보드에서 터널이 연결되어 있는지, 공개 호스트 이름이 이 컴퓨터를 가리키는지 확인하세요.",
        tailscale: "이 컴퓨터에서 Tailscale이 연결되어 있는지 확인하세요.",
        proxy: "프록시가 실행 중이고 이 주소를 Helpovi로 전달하는지 확인하세요.",
        local: "이 컴퓨터에서만 열려요.",
        lan: "같은 네트워크의 기기에서만 열려요.",
      },
      again: "다시 확인",
    },
    choose: "변경할 방식",
    kinds: {
      local: "이 컴퓨터에서만",
      lan: "로컬 네트워크",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "토큰으로 Cloudflare Tunnel 연결",
      tailscale: "Tailscale",
      proxy: "내 도메인과 리버스 프록시",
    },
    hints: {
      local: "이 컴퓨터에서만 {{address}} 주소로 열려요.",
      lan: "같은 네트워크에 있는 기기에서 {{address}} 주소로 열어요. 패스키와 알림은 HTTPS가 필요하니 이 주소에서는 비밀번호로 로그인하세요.",
      lanNone: "이 컴퓨터에는 로컬 네트워크 주소가 없어요.",
      cloudflare:
        "어디서나 접속하고 싶을 때 추천해요. 포트를 열지 않고 내 도메인의 고정된 https 주소를 써요. 도메인이 등록된 Cloudflare 계정이 필요해요.",
      cloudflareToken:
        "Cloudflare 대시보드에서 직접 만든 터널용이에요. 터널의 토큰을 여기에 붙여넣으세요.",
      tailscaleReady:
        "Tailscale이 켜져 있는 동안 tailnet에 있는 기기에서 https://{{name}} 주소로 열어요.",
      tailscaleStopped: "이 컴퓨터에 Tailscale이 설치돼 있지만 연결되지 않았어요.",
      tailscaleMissing: "이 컴퓨터에 Tailscale이 설치돼 있지 않아요.",
      proxy: "이 컴퓨터 앞단에서 직접 운영하는 Caddy, nginx 같은 리버스 프록시예요.",
    },
    hostname: "내 도메인의 주소",
    hostnameHint:
      "예: helpovi.example.com. https://는 빼고 입력하세요. 도메인이 내 Cloudflare 계정에 있어야 해요.",
    signedIn: "이 컴퓨터는 Cloudflare에 로그인돼 있어요.",
    signInFirst:
      "먼저 Cloudflare에 로그인해야 해요. 여기에 표시되는 링크를 열어 도메인을 고르고 승인하세요.",
    tokenSteps:
      "Cloudflare 대시보드에서 Zero Trust, Networks, Tunnels를 차례로 열고 터널(Cloudflared)을 만드세요. 서비스가 http://127.0.0.1:{{port}}인 public hostname을 추가한 다음, 화면에 나오는 설치 명령어에서 --token 뒤에 있는 긴 문자열을 복사하세요. 그 문자열이 토큰이에요.",
    tokenStepsSocket:
      "Cloudflare 대시보드에서 Zero Trust, Networks, Tunnels를 차례로 열고 터널(Cloudflared)을 만드세요. 서비스가 unix:{{socket}}인 public hostname을 추가한 다음, 화면에 나오는 설치 명령어에서 --token 뒤에 있는 긴 문자열을 복사하세요. 그 문자열이 토큰이에요.",
    token: "터널 토큰",
    tokenHint: "이 컴퓨터에만 저장되고 Helpovi만 읽을 수 있어요.",
    proxyUrl: "접속할 때 쓸 주소",
    proxyUrlHint: "예: https://helpovi.example.com",
    remoteProxy: "프록시가 다른 컴퓨터에서 실행됨",
    remoteProxyHint: "켜면 Helpovi가 이 컴퓨터뿐 아니라 네트워크에서 들어오는 연결도 받아요.",
    proxyAddress: "프록시 컴퓨터의 IP 주소",
    proxyAddressHint:
      "예: 192.168.1.10. Helpovi는 방문자별로 로그인 시도 횟수를 제한하고, 이 주소에서 온 정보로만 방문자를 구분해요.",
    onlyThere:
      "변경하면 이 기기의 연결이 끊길 수 있어서 Helpovi가 실행되는 컴퓨터에서만 바꿀 수 있어요.",
    onlyThereHow:
      "그 컴퓨터에서 {{address}} 주소를 여세요. 화면이 없는 서버에서는 helpovi connect를 실행하세요.",
    leaving:
      "변경 후에는 휴대폰과 다른 컴퓨터에서 {{address}} 주소를 열 수 없어요. 대신 {{next}} 주소를 열어요.",
    leavingAll:
      "변경 후에는 휴대폰과 다른 컴퓨터에서 {{address}} 주소를 열 수 없어요. 그러면 Helpovi는 이 컴퓨터에서만 열려요.",
    passkeys:
      "패스키는 만든 주소에서만 쓸 수 있어요. 새 주소에서는 비밀번호로 한 번 로그인하고 패스키를 새로 추가하세요.",
    apply: "적용",
    applying: "적용 중…",
    stop: "중지",
    stopped: "중지했어요. 바뀐 것은 없어요.",
    steps: {
      download: "cloudflared 다운로드 중",
      signIn: "Cloudflare 로그인 기다리는 중",
      tunnel: "터널 설정 중",
      route: "주소를 터널에 연결하는 중",
      serve: "tailnet 주소 켜는 중",
    },
    starting: "시작 중",
    signInTitle: "Cloudflare에 로그인",
    signInBody:
      "로그인 페이지를 열어 도메인을 고르고 승인하세요. 승인하면 이 페이지가 자동으로 이어져요. 링크는 어느 기기에서나 열 수 있어요.",
    signInOpen: "Cloudflare 로그인 열기",
    restarting: "저장했어요. 새 주소로 Helpovi를 다시 시작하는 중…",
    back: "원격 접속을 변경했어요. 이제 {{address}} 주소로 접속할 수 있어요.",
    later: "저장했어요. 다음에 Helpovi를 시작할 때 적용돼요.",
    timeout: "Helpovi가 아직 켜지지 않았어요. 잠시 기다렸다가 이 페이지를 새로고침하세요.",
    proxySettings: "이 설정을 프록시에 넣으세요. {{folder}} 폴더에도 저장돼 있어요.",
    done: "완료",
    tryAgain: "다시 시도",
    replaceRecord: "여기로 연결",
    notInstalled:
      "이 Helpovi는 컨테이너 등에서 설치 프로그램 없이 실행되기 때문에, 주소도 실행하는 곳에서 설정해요.",
    answersAt: "접속 주소: {{addresses}}.",
    problems: {
      busy: "다른 변경이 진행 중이에요. 끝나면 다시 시도해 주세요.",
      notInstalled:
        "이 Helpovi는 설치 프로그램 없이 실행되기 때문에, 주소도 실행하는 곳에서 설정해요.",
      hostname: "helpovi.example.com처럼 https:// 없이 주소를 입력하세요.",
      token: "터널 토큰이 아닌 것 같아요.",
      proxyUrl: "https://helpovi.example.com처럼 전체 주소를 입력하세요.",
      proxyAddress: "192.168.1.10처럼 IP 주소를 입력하세요.",
      noLanAddress: "이 컴퓨터에는 로컬 네트워크 주소가 없어요.",
      download:
        "cloudflared를 다운로드하지 못했어요. 이 컴퓨터의 인터넷 연결을 확인하고 다시 시도해 주세요.",
      signIn:
        "Cloudflare 로그인을 마치지 못했어요. 다시 시도하고, 열리는 페이지에서 승인해 주세요.",
      tunnel: "Cloudflare에서 터널을 설정하지 못했어요. 잠시 후 다시 시도해 주세요.",
      recordExists: "{{host}} 주소가 이미 다른 곳에 연결돼 있어요. 이 터널로 바꿀까요?",
      route:
        "Cloudflare에서 주소를 만들지 못했어요. 로그인한 Cloudflare 계정에 도메인이 있는지 확인해 주세요.",
      tailscaleMissing:
        "이 컴퓨터에 Tailscale이 설치돼 있지 않아요. tailscale.com에서 설치해 연결한 다음 다시 시도해 주세요.",
      tailscaleStopped:
        "Tailscale이 설치돼 있지만 연결되지 않았어요. 연결한 다음 다시 시도해 주세요.",
      addressUsed: "다른 워크스페이스에서 쓰고 있는 주소예요. 다른 호스트 이름을 골라 주세요.",
      tailscaleServe:
        "Tailscale에서 주소를 열지 못했어요. Tailscale 관리 콘솔에서 tailnet의 HTTPS를 켜야 할 수도 있어요.",
      failed: "원격 접속을 변경하지 못했어요. 다시 시도해 주세요.",
    },
  },
  keepAwake: {
    title: "이 컴퓨터 절전 방지",
    off: "꺼짐",
    offHint: "봇이 일하는 중에도 컴퓨터 설정에 따라 절전 모드로 들어가요.",
    working: "봇이 일하는 동안",
    workingHint: "이 컴퓨터에서 봇이 하나라도 일하고 있으면 절전 모드로 들어가지 않아요.",
    always: "항상",
    alwaysHint: "Helpovi가 실행되는 동안에는 절전 모드로 들어가지 않아요.",
    holding: "지금은 절전을 막고 있어요.",
    resting: "지금은 절전을 막고 있지 않아요.",
    lid: "그래도 노트북 덮개를 닫으면 절전 모드로 들어가요.",
    notHere:
      "여기서는 Helpovi가 컨테이너에서 실행되어 컴퓨터의 절전을 막을 수 없어요. 컨테이너를 실행하는 컴퓨터에서 절전 설정을 바꾸세요.",
    failed: "변경하지 못했어요. 다시 시도해 주세요.",
  },
  health: {
    title: "상태",
    logs: "로그",
    logsLine: "Hermes와 이 서버가 실행되면서 남긴 기록",
    hermesLogs: "Hermes가 이 컴퓨터에 남긴 기록",
    issues: "설정 문제",
    issuesNone: "이 컴퓨터에 있는 봇의 설정에서 문제가 발견되지 않았어요.",
    issuesCount_other: "문제 {{count}}개",
    issuesFailed: "설정 문제를 불러오지 못했어요.",
    codex:
      "OpenAI 모델을 쓰면 Hermes 대신 Codex가 이 봇의 답변을 만들어요. Helpovi는 이 방식을 지원하지 않아서, 봇이 메모리와 Helpovi 도구를 쓸 수 없어요.",
    codexLeave: "Hermes 사용",
    codexLeaveFor: "{{name}} 봇에 Hermes 사용",
    codexLeft: "{{name}} 봇은 다음 답장부터 Hermes로 답해요",
    codexFailed: "변경하지 못했어요. 다시 시도해 주세요.",
    error: "오류",
    warning: "경고",
    audit: "보안 점검",
    auditRun: "지금 점검",
    auditRunning: "Hermes가 쓰는 패키지 점검 중…",
    auditNever: "아직 점검하지 않음",
    auditClean_other: "패키지 {{count}}개에서 알려진 취약점 없음",
    auditFound_other: "알려진 취약점 {{count}}개, 패키지 {{components}}개 점검함",
    auditAt: "마지막 점검: {{day}}, {{time}}",
    auditFailed: "점검을 마치지 못했어요. Hermes 메시지:",
    auditStartFailed: "점검을 시작하지 못했어요. 다시 시도해 주세요.",
    auditPrivacy:
      "Hermes가 이 컴퓨터에서 Hermes와 플러그인, 기본 봇의 연결에 쓰이는 패키지를 점검해요. 공개 취약점 데이터베이스인 OSV.dev에는 패키지 이름과 버전만 보내요.",
    fixedIn: "해결된 버전: {{versions}}",
    noFix: "아직 해결된 버전 없음",
    severity: {
      critical: "심각",
      high: "높음",
      moderate: "보통",
      low: "낮음",
      unknown: "등급 없음",
    },
  },
  problems: {
    what: {
      value: "“{{setting}}” 설정에 Hermes가 쓸 수 없는 값이 있어요: {{now}}.",
      hidden: "“{{setting}}” 설정에 Hermes가 쓸 수 없는 값이 있어요.",
      timezone: "이 봇의 시간대 설정 “{{now}}” 값은 없는 시간대라 시계와 루틴이 서버 시간을 써요.",
      list: "“{{setting}}” 설정의 목록이 일반 텍스트로 되어 있어 Hermes가 무시해요: {{now}}",
      misplaced: "“{{setting}}” 설정이 Hermes가 읽지 않는 위치에 있어요.",
      twice: "“{{setting}}” 설정이 두 번 있고 Hermes는 하나만 읽어요.",
      differs:
        "“{{setting}}” 설정의 값이 두 개로 달라요: 이 봇의 모델이 쓰는 {{next}}, 그리고 Hermes가 읽지 않는 {{now}}.",
      servers: "이 봇이 쓸 수 있는 모델 서버 목록에 오류가 있어요.",
      backup: "이 봇의 예비 모델 설정이 잘못되어 메인 모델이 실패해도 대신하지 않을 수 있어요.",
      unreadable: "이 봇의 설정을 읽을 수 없어 답하지 않을 수 있어요.",
      other: "이 봇의 설정에 잘못된 것이 있어요.",
    },
    repair: {
      usual: "“고치기”는 Hermes 자체 값으로 되돌려요: {{next}}.",
      cleared: "“고치기”는 이 값을 빼고 Hermes는 값 없이 계속해요.",
      timezone: "“고치기”는 이 값을 빼고 봇은 서버 시간대를 유지해요.",
      list: "“고치기”는 텍스트를 담긴 목록으로 바꾸고 그때부터 적용돼요: {{next}}",
      twice: "“고치기”는 Hermes가 읽지 않는 것을 제거해요. 다른 것은 바뀌지 않아요.",
    },
    fix: "고치기",
    fixFor: "{{name}}의 이 설정 고치기",
    fixed: "{{name}}의 설정을 고쳤어요",
    stays: "{{name}}의 설정에서 Hermes가 여전히 이 문제를 찾아요",
    fixFailed: "고치지 못했어요. 다시 시도해 주세요.",
    undoFailed: "이전 값을 되돌리지 못했어요. 다시 시도해 주세요.",
    ask: "봇에게 고치게 하기",
    askFor: "봇에게 {{name}}의 이 설정 고치게 하기",
    mainOut:
      "지금은 메인 봇 {{bot}}에게 요청할 수 없어요. 서버의 Hermes 연결을 고친 다음 다시 시도해 주세요.",
    details: "세부 정보",
    message:
      "Hermes가 {{name}}의 설정에서 문제를 찾았어. 고쳐 줘. 먼저 설정을 확인하고, 내가 실행 취소할 수 있게 설정 작업으로 바꾼 다음, 문제가 없어졌는지 확인해 줘. 바꿀 수 없거나 두 값이 달라 어느 쪽이 맞는지 알 수 없으면 아무것도 바꾸지 말고 내가 무엇을 해야 할지 쉬운 말로 알려 줘. Hermes가 말한 내용은 이거야:",
  },
  logs: {
    title: "로그",
    intro:
      "최근 로그예요. 맨 아래가 가장 최신이에요. 봇이 읽거나 쓴 내용이 들어 있을 수 있어서 나만 볼 수 있어요.",
    source: "로그",
    bot: "봇",
    level: "수준",
    search: "검색",
    searchHint: "입력한 단어가 있는 줄만 표시해요.",
    refresh: "새로고침",
    sources: {
      errors: "오류",
      agent: "봇 활동",
      gateway: "게이트웨이",
      mcp: "연결",
      update: "Hermes 업데이트",
      server: "Helpovi 서버",
    },
    levels: {
      all: "전체",
      info: "정보",
      warning: "경고",
      error: "오류",
    },
    lines: "로그 내용",
    empty: "조건에 맞는 줄이 없어요.",
    noServerLog: "이 서버는 서비스로 설치되지 않아서, 로그는 Helpovi를 시작한 곳에 있어요.",
    failed: "로그를 읽지 못했어요.",
  },
  server: {
    title: "서버",
    intro: "이 컴퓨터에서 Hermes가 어떻게 작동하고 있는지 보여 줘요.",
    status: "상태",
    healthy: "정상 작동 중",
    degraded: "점검 필요",
    hermes: "Hermes",
    plugin: "Helpovi 플러그인",
    pluginOff: "꺼짐",
    pluginStopped:
      "플러그인을 켤 때까지 워크스페이스 기능이 표시되지 않아요. 채팅에서 {{name}}에게 Hermes의 helpovi 플러그인을 켜 달라고 하세요.",
    background: "메신저와 루틴",
    running: "실행 중",
    stopped: "중지됨",
    backgroundStopped:
      "다시 실행될 때까지 루틴과 메신저가 멈춰 있어요. 채팅에서 {{name}}에게 시작해 달라고 하세요.",
    storage: "저장 공간",
    storageOk: "정상",
    storageDegraded: "점검 필요",
    unknown: "알 수 없음",
    apps: "메신저",
    appsCount: "{{configured}}개 중 {{connected}}개 연결됨",
    memory: "RAM",
    disk: "디스크",
    free: "{{total}} 중 {{free}} 남음",
    memoryElevated: "RAM이 부족해지고 있어요. 봇이 느려질 수 있어요.",
    memoryCritical: "RAM이 거의 가득 찼어요. 여유가 생길 때까지 Hermes가 멈출 수 있어요.",
    diskElevated: "디스크 공간이 부족해지고 있어요.",
    diskCritical:
      "디스크가 거의 가득 찼어요. 공간을 비울 때까지 새 내용이 저장되지 않을 수 있어요.",
    data: "Hermes 데이터 위치",
    dataLine: "이 컴퓨터의 채팅, 메모리, 루틴과 작업 보드가 여기에 저장돼요.",
    update: "Hermes 업데이트",
    checking: "확인 중…",
    upToDate: "최신 버전",
    updateAvailable: "새 Hermes 버전이 나왔어요",
    behind_other: "변경 사항 {{count}}개 뒤처짐",
    updateUnknown: "지금은 업데이트를 확인할 수 없어요.",
  },
  workspaces: {
    title: "이 서버의 다른 워크스페이스",
    refresh: "워크스페이스 새로고침",
    loadFailed: "워크스페이스 목록을 불러오지 못했어요. 새로고침해 주세요.",
    empty: "이 서버에는 이 워크스페이스만 있어요.",
    name: "새 워크스페이스 이름",
    hint: "계정, 봇과 파일은 워크스페이스마다 따로 있어요.",
    invalid: "이름을 1~80자로 입력하세요.",
    create: "워크스페이스 만들기",
    making:
      "1분 정도 걸릴 수 있으며, 끝나면 저절로 열립니다. 이 페이지를 떠나도 준비는 계속되고 설정에서 워크스페이스를 열 수 있습니다.",
    steps: {
      hermes: "Hermes 안의 전용 공간",
      plugin: "Hermes와 Helpovi의 연결",
      start: "데이터베이스와 첫 시작",
    },
    createFailed:
      "새 워크스페이스가 만들어졌는지 확인하지 못했어요. 다시 시도하기 전에 목록을 확인해 주세요.",
    open: "열기",
    openNamed: "{{name}} 열기",
    openFailed: "워크스페이스를 열지 못했어요. 다시 시도해 주세요.",
    unavailable: "지금은 사용할 수 없어요. 목록을 새로고침해 다시 확인하세요.",
  },
  machines: {
    title: "Hermes 컴퓨터",
    primary: "이 서버",
    unnamed: "컴퓨터 {{id}}",
    add: "다른 컴퓨터 페어링",
    empty: "아직 페어링된 컴퓨터가 없어요.",
    refresh: "컴퓨터 새로고침",
    loadFailed: "이 워크스페이스에 연결된 컴퓨터를 불러오지 못했어요.",
    state: {
      online: "온라인",
      pending: "확인 대기 중",
      offline: "오프라인",
      paused: "일시 중지됨",
      unpaired: "페어링 필요",
    },
    pending:
      "워크스페이스 규칙, 예산, 플러그인과 파일 접근 권한을 확인할 때까지 이 컴퓨터에서는 일을 시작하지 않아요.",
    paused: "다시 연결하면 이 컴퓨터가 워크스페이스에 접속할 수 있어요.",
    unpaired: "이 컴퓨터를 다시 연결하려면 새 페어링 코드를 만드세요.",
    address: "컴퓨터 주소",
    version: "Hermes 버전",
    identity: "Hermes 설치 ID",
    seen: "마지막 연결",
    never: "연결한 적 없음",
    capabilities: "지원 기능",
    pluginFailed: "Helpovi 플러그인을 확인하지 못했어요.",
    noModules: "모듈 없음",
    roster: "봇 목록",
    busyInput: "봇이 일하는 동안 메시지 보내기",
    none: "확인된 기능 없음",
    name: "컴퓨터 이름",
    invalid: "1~64자로 입력하세요. 글자, 숫자, 공백, 마침표, 밑줄, 하이픈과 괄호를 쓸 수 있어요.",
    create: "페어링 코드 받기",
    pairHelp:
      "다른 컴퓨터에서 컴패니언 앱 설치 프로그램을 여세요. 워크스페이스의 HTTPS 주소와 이 일회용 코드를 입력하세요.",
    expires: "이 코드는 {{time}}까지 쓸 수 있고, 창을 닫으면 사라져요.",
    expired: "코드가 만료됐어요. 이 창을 닫고 새 코드를 받으세요.",
    pairFailed: "코드를 받지 못했어요. 다시 시도하기 전에 컴퓨터 목록을 확인해 주세요.",
    rename: "이름 바꾸기",
    save: "이름 저장",
    test: "연결 테스트",
    testing: "연결 테스트 중…",
    testOk: "컴퓨터가 응답했어요.",
    testFailed: "응답이 없어요. 컴패니언 앱이 실행 중인지 확인하고 다시 시도해 주세요.",
    disconnect: "연결 일시 중지",
    reconnect: "다시 연결",
    rotate: "페어링 키 교체",
    recoveryId: "백업에서 복원할 때 쓰는 컴퓨터 ID",
    rotateWarning:
      "코드를 만들면 현재 키를 바로 쓸 수 없게 돼요. 이 컴퓨터를 다시 연결하려면 새로 페어링해야 해요.",
    revoke: "접근 권한 제거",
    revokeWarning:
      "제거하면 이 컴퓨터는 더 이상 워크스페이스에 접속할 수 없고, 되돌릴 수도 없어요. 컴퓨터에 있는 데이터는 그대로 남아요.",
    saving: "변경 내용 저장 중…",
    failed: "변경됐는지 확인하지 못했어요. 다시 시도하기 전에 컴퓨터 목록을 새로고침해 주세요.",
  },
  maintenanceRisk:
    "업데이트나 복구를 하는 동안 다음 컴퓨터에서 하던 일도 중단될 수 있어요: {{names}}. 오프라인 컴퓨터는 다시 연결하고, 같은 Hermes를 쓰는 컴퓨터끼리는 시간을 맞추세요.",
  unknownMachine: "확인되지 않은 컴퓨터",
  updates: {
    title: "Helpovi 업데이트",
    notSetUp:
      "이 버전에는 자동 업데이트가 설정되어 있지 않아요. 새 버전이 나와도 자동으로 확인하지 않아요.",
    neverChecked: "아직 확인하지 않음",
    checked: "최신 버전이에요. 마지막 확인: {{time}}.",
    checkedWaiting: "마지막 확인: {{time}}",
    check: "지금 확인",
    checking: "확인 중…",
    checkFailed: "확인하지 못했어요. 다시 시도해 주세요.",
    loadFailed: "Helpovi 업데이트 정보를 불러오지 못했어요.",
    problem: {
      unreachable: "마지막으로 확인할 때 응답이 없었어요. 1시간쯤 안에 Helpovi가 다시 시도해요.",
      refused:
        "마지막으로 확인할 때 Helpovi 개발사의 서명이 없는 파일이 발견됐어요. 그 파일은 쓰지 않았고 지금 버전이 계속 실행돼요.",
      tooNew:
        "지금 버전이 읽을 수 없는 새 버전이 나왔어요. 서버에서 helpovi update 명령어를 실행하거나 최신 데스크톱 앱을 설치하세요.",
      older:
        "마지막으로 확인할 때 전에 확인한 것보다 오래된 버전이 발견됐어요. 그 버전은 쓰지 않았어요.",
    },
    quiet: {
      unreached:
        "Helpovi가 2주째 업데이트 주소에 연결하지 못해서 보안 업데이트를 놓치고 있을 수 있어요. 서버의 인터넷 연결을 확인하세요.",
      old: "몇 달째 새로 나온 버전을 찾지 못했어요. 더 최신 버전이 있다면 이 서버가 확인하지 못하고 있는 것일 수 있어요.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "긴급 보안 업데이트",
      security: "보안 업데이트",
      ordinary: "새 버전",
    },
    when: "{{from}} 이후에 봇이 하던 일을 마치면 자동으로 설치돼요. 늦어도 {{latest}}까지는 설치돼요.",
    whenQuiet:
      "{{from}} 이후에 아무도 Helpovi를 쓰지 않고 봇이 하던 일을 마치면 자동으로 설치돼요. 늦어도 {{latest}}까지는 설치돼요.",
    postponed:
      "{{from}}까지 미뤘어요. 그 뒤에 자동으로 설치되고, 늦어도 {{latest}}까지는 설치돼요.",
    hold: {
      hermes:
        "Hermes {{hermes}} 이상이 필요해요. 먼저 아래에서 Hermes를 업데이트하세요. Hermes 업데이트는 되돌릴 수 없어서 Helpovi가 자동으로 하지 않아요.",
      shared:
        "서버 컴퓨터의 다른 Helpovi도 같은 Hermes를 쓰고 있어서 자동으로 설치되지 않아요. 편한 때에 여기에서 설치하세요.",
      off: "자동 설치가 꺼져 있어서 직접 설치해야 해요.",
      takenBack: "누군가 이전 버전으로 되돌려서 자동으로 설치되지 않아요.",
      failed: "설치가 여러 번 실패해서 더 이상 자동으로 시도하지 않아요.",
    },
    way: {
      container:
        "이 Helpovi는 Docker 이미지로 실행돼요. 업데이트하기 전에 백업을 만들어 다운로드하거나 S3 저장소에 복사하세요. 그런 다음 호스팅하는 곳에서 이미지를 업데이트하세요.",
      noService:
        "이 서버에는 백그라운드 서비스가 없어서 스스로 다시 시작할 수 없어요. 새 버전을 쓰려면 서버에서 helpovi update 명령어를 실행하세요.",
      development: "개발용 사본이에요. 코드를 업데이트하면 새 버전이 돼요.",
      workspace:
        "이 서버의 업데이트는 첫 번째 워크스페이스에서 한꺼번에 관리해요. 업데이트를 보려면 그 워크스페이스의 설정을 여세요.",
    },
    backUpFirst: "백업으로 가기",
    notes: "달라지는 점",
    install: "지금 설치",
    postpone: "하루 미루기",
    installHint: "설치하는 1~2분 동안 Helpovi를 쓸 수 없어요. 봇은 하던 일을 계속해요.",
    failedAction: "처리하지 못했어요. 지금 상태를 페이지에 다시 표시했어요.",
    running: {
      starting: "Helpovi {{version}} 설치 중. 준비하고 있어요…",
      downloading: "Helpovi {{version}} 설치 중. 다운로드하고 있어요…",
      checking: "Helpovi {{version}} 설치 중. 다운로드한 파일을 확인하고 있어요…",
      installing: "Helpovi {{version}} 설치 중. 1~2분 동안 Helpovi를 쓸 수 없어요…",
    },
    lastDone: "Helpovi {{version}} 버전을 설치했어요: {{time}}.",
    lastFailed: "Helpovi {{version}} 버전을 설치하지 못했어요: {{time}}. {{why}}",
    why: {
      busy: "백업이나 다른 변경이 진행 중이었어요. Helpovi가 다시 시도해요.",
      download: "다운로드가 끝나지 않았어요.",
      refused: "다운로드한 파일이 서명된 버전이 아니어서 쓰지 않았어요.",
      hermes: "Hermes가 필요한 버전보다 오래됐어요.",
      update: "이전 버전이 계속 실행되고 있어요.",
      interrupted: "설치가 중간에 끊겼고 이전 버전이 계속 실행되고 있어요.",
    },
    automatic: "업데이트 자동 설치",
    automaticHint:
      "Helpovi가 새 버전을 백그라운드에서 준비하고 아무도 쓰지 않을 때 바꿔요. 보안 업데이트 전과 후에는 메시지로 알려 줘요.",
    automaticFailed: "변경하지 못했어요. 다시 시도해 주세요.",
    tell: {
      willTitle: "보안 문제를 해결한 Helpovi {{version}} 업데이트가 나왔어요",
      willBody:
        "{{from}} 이후에 봇이 하던 일을 마치면 자동으로 설치돼요. 늦어도 {{latest}}까지는 설치돼요. 설정 > 서버에서 미룰 수 있어요.\n\n{{notes}}",
      newTitle: "Helpovi {{version}} 버전이 나왔어요",
      newBody: "편한 때에 설정 > 서버에서 설치하세요.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} 보안 업데이트를 직접 설치해 주세요",
      needs: {
        hermes:
          "Hermes {{hermes}} 이상이 필요해요. Hermes 업데이트는 되돌릴 수 없으니 설정 > 서버에서 먼저 Hermes를 직접 업데이트한 다음 Helpovi를 설치하세요.",
        shared:
          "서버 컴퓨터의 다른 Helpovi도 같은 Hermes를 쓰고 있어서 자동으로 설치되지 않아요. 편한 때에 설정 > 서버에서 설치하세요.",
        off: "자동 설치가 꺼져 있어요. 설정 > 서버에서 설치하세요.",
        container:
          "이 Helpovi는 Docker 이미지로 실행돼요. 먼저 설정 > 백업에서 백업을 만들어 다운로드하세요. 그런 다음 호스팅하는 곳에서 이미지를 업데이트하세요.",
        noService: "설치하려면 서버에서 helpovi update 명령어를 실행하세요.",
      },
      doneTitle: "Helpovi {{version}} 버전을 설치했어요",
      doneBody: "{{from}} 버전에서 업데이트했어요. 모두 다시 정상적으로 실행되고 있어요.",
      failedTitle: "Helpovi {{version}} 버전을 설치하지 못했어요",
      failedBody:
        "{{from}} 버전이 계속 실행되고 있고, Helpovi가 자동으로 다시 시도하지 않아요. 무슨 일이 있었는지 설정 > 서버에서 확인하세요.",
      failedAgain:
        "{{from}} 버전이 계속 실행되고 있어요. Helpovi가 자동으로 다시 시도해요. 무슨 일이 있었는지 설정 > 서버에서 확인하세요.",
      quietTitle: "Helpovi가 업데이트를 놓치고 있을 수 있어요",
      quietBody:
        "이 서버가 오랫동안 새 업데이트 소식을 받지 못했어요. 설정 > 서버에서 이유를 확인하세요.",
    },
  },
  hermesCheck: {
    works: "점검 완료: 메시지와 루틴 작동",
    chats: "점검 완료: 루틴은 작동, 메시지는 안 됨",
    routines: "점검 완료: 메시지는 작동, 루틴은 안 됨",
    chatsAndRoutines: "점검 완료: 메시지와 루틴 모두 안 됨",
    waiting: "곧 메시지와 루틴을 시험해요",
    running: "메시지와 루틴 시험 중…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, 점검 시각: {{when}}",
    messageSaid: "메시지에 대한 Hermes 메시지: {{reason}}",
    routineSaid: "루틴에 대한 Hermes 메시지: {{reason}}",
    next: "이 때문에 멈춘 일은 대기해요. 확인할 일에서 다시 점검할 수 있어요.",
    cost: "Hermes를 업데이트할 때마다 메인 봇이 짧은 메시지 1개를 받고, 아무것도 보내지 않는 루틴 1개를 실행해요. 각각 짧은 답변 한 번만큼 사용해요.",
  },
  hermesUpdate: {
    start: "업데이트",
    startUntested: "그래도 업데이트",
    untested: "Hermes {{version}} 버전이 나왔지만 아직 이 Helpovi와 함께 테스트하지 않았어요",
    untestedAny: "새 Hermes가 나왔지만 아직 이 Helpovi와 함께 테스트하지 않았어요",
    untestedHint:
      "테스트를 마친 버전은 Helpovi 업데이트와 함께 제공돼요. 지금 Hermes를 업데이트하면 Helpovi의 일부 기능이 작동하지 않을 수 있고, Helpovi에서 Hermes를 이전 버전으로 되돌릴 수 없어요.",
    ahead: "Hermes {{version}} 버전은 이 Helpovi와 함께 테스트한 버전보다 새로워요",
    aheadFine:
      "Helpovi가 쓰는 Hermes 기능은 모두 그대로 있어요. 다만 Hermes의 동작이 달라졌더라도 여기에는 나타나지 않아요.",
    aheadUnknown: "Helpovi가 쓰는 Hermes 기능이 모두 그대로 있는지 확인하지 못했어요.",
    aheadAffected:
      "Helpovi를 업데이트할 때까지 다음 기능이 작동하지 않을 수 있어요: {{parts}}. 이 기능에 필요한 것을 Hermes가 더 이상 제공하지 않아요.",
    part: {
      connection: "Hermes 연결",
      plugin: "Hermes의 Helpovi 플러그인",
      chat: "채팅",
      bots: "봇",
      groups: "그룹",
      models: "모델과 계정",
      connections: "연결",
      passwords: "비밀번호와 키",
      abilities: "능력",
      tasks: "작업",
      routines: "루틴",
      memory: "메모리",
      files: "파일",
      messaging: "메신저",
      computer: "봇의 컴퓨터",
      voice: "음성",
      apps: "앱",
      settings: "서버 설정",
    },
    starting: "업데이트 시작 중…",
    waiting:
      "{{names}} 봇이 일을 마치기를 기다리고 있어요. 그때까지 Hermes는 아무것도 바꾸지 않아요.",
    waitingAnyone:
      "진행 중인 일이 끝나기를 기다리고 있어요. 그때까지 Hermes는 아무것도 바꾸지 않아요.",
    waitLeft_other:
      "{{count}}분이 지나도 일이 끝나지 않으면 아무것도 바꾸지 않고 업데이트를 중단해요.",
    stopWork: "일을 중지하고 지금 업데이트",
    cancel: "업데이트 취소",
    cancelling: "업데이트 취소 중…",
    updating: "Hermes 업데이트 중…",
    fitting: "Hermes를 업데이트했어요. Helpovi에서 쓸 준비를 하는 중…",
    steps: "Hermes 진행 단계",
    passed: "이제 고를 수 없는 선택지예요.",
    restarting: "새 Hermes를 설치했어요. 적용하려고 Helpovi를 다시 시작하는 중…",
    restartingVersion:
      "Hermes {{version}} 버전을 설치했어요. 적용하려고 Helpovi를 다시 시작하는 중…",
    done: "새 Hermes가 준비됐어요. 이제 봇과 다시 대화할 수 있어요.",
    doneVersion: "Hermes {{version}} 버전이 준비됐어요. 이제 봇과 다시 대화할 수 있어요.",
    note: "직접 해야 할 일이 하나 남았어요. Hermes 메시지:",
    notReached: "Hermes를 업데이트했지만 아직 연결할 수 없어요. 연결을 복구하면 다시 쓸 수 있어요.",
    failed: "업데이트를 마치지 못했어요. 봇이 답하지 않으면 연결을 복구하세요.",
    refused: "Hermes가 업데이트를 시작하지 않았어요.",
    lost: "업데이트 진행 상황을 확인할 수 없게 됐어요. 잠시 후 다시 확인하고, 봇이 답하지 않으면 연결을 복구하세요.",
    cancelled: "업데이트를 취소했어요. 바뀐 것은 없어요.",
    notInstalled:
      "이 서버는 Helpovi가 업데이트할 수 있는 방식으로 설치되지 않았어요. Hermes를 설치한 곳에서 업데이트하세요.",
    elsewhere:
      "이 Hermes는 여기서 업데이트할 수 없어요. 컨테이너 이미지처럼 Hermes를 실행하는 쪽을 업데이트하세요.",
    hermesSays: "Hermes 메시지",
  },
  whatsNew: {
    title: "새 기능",
    heading: "Helpovi {{version}} 새 기능",
    intro: "Helpovi를 업데이트했어요. 이런 점이 새로워졌어요.",
    row: "새 기능",
    rowHint: "이 Helpovi 버전에서 새로워진 점",
    done: "확인",
    open: "열기",
    notes: {
      restingFaces: {
        title: "휴대폰이 덜 일해요",
        body: "아무 일도 없을 때는 이제 봇의 얼굴이 쉬어요. 그래서 채팅을 열어 둔 동안 휴대폰 앱이 덜 일해요.",
      },
      appLockTime: {
        title: "휴대폰 앱이 잠기는 시간을 선택하세요",
        body: "앱 잠금을 켜 두어도 잠깐 다른 앱을 보고 오면 이제 본인 확인을 하지 않아요. 얼마나 오래 나가 있을 수 있는지 직접 선택하세요.",
      },
      accessAtHome: {
        title: "원격 접속을 더 안전하게 바꿔요",
        body: "이제 Helpovi가 실행되는 컴퓨터에서만 바꿀 수 있어서, 실수로 자기 휴대폰의 연결을 끊는 일이 없어요.",
      },
      quietUpdates: {
        title: "업데이트가 저절로 설치돼요",
        body: "이제 아무도 Helpovi를 쓰지 않고 일하는 봇도 없을 때 새 버전이 설치돼요. 따로 할 일은 없어요. 소유자가 끌 수 있어요.",
      },
      worksLocally: {
        title: "Helpovi가 있는 컴퓨터에서는 끊기지 않아요",
        body: "그 컴퓨터의 데스크톱 앱은 이제 외부 연결이 없어도 돼요. 브라우저에서도 외부 연결 없이 같은 페이지를 한 번에 열 수 있게 안내해요.",
      },
      everyDevice: {
        title: "알림이 모든 기기에 와요",
        body: "이제 휴대폰, 브라우저, 데스크톱 앱이 같은 소식을 함께 받아요. 전달되지 못한 알림은 다시 보내요.",
      },
      findSettings: {
        title: "어떤 설정이든 찾으세요",
        body: "설정을 세 그룹으로 나눴어요. 위쪽 검색에서 찾는 설정을 바로 그 자리에서 열 수 있어요.",
      },
      keptForms: {
        title: "쓰던 내용이 그대로 남아요",
        body: "새 작업, 루틴, 댓글을 쓰다가 닫아도 앱이 열려 있는 동안에는 돌아왔을 때 그대로 있어요.",
      },
      openSource: {
        title: "Helpovi가 오픈 소스가 됐어요",
        body: "이제 라이선스가 Apache 2.0이에요. 사업용으로도 쓰고, 고치고, 공유할 수 있어요.",
      },
      remoteBack: {
        title: "원격 접속이 저절로 복구돼요",
        body: "다른 곳에서 Helpovi를 여는 연결이 멈추면 저절로 다시 시작돼요. 복구를 실행해도 다시 연결돼요.",
      },
      assistantsDoAll: {
        title: "내 AI 어시스턴트가 내가 할 수 있는 일을 모두 할 수 있어요",
        body: "연결한 ChatGPT, Claude 같은 어시스턴트가 이제 여기서 일하는 방식을 알아요. 파일과 설정까지, 내가 할 수 있는 일을 똑같이 할 수 있어요.",
      },
      loginsFile: {
        title: "로그인 정보를 한꺼번에 추가하세요",
        body: "브라우저에서 비밀번호를 내보낸 다음 봇의 비밀번호 페이지에서 그 파일을 고르세요. 봇에 줄 로그인 정보는 직접 고를 수 있어요.",
      },
      fasterChat: {
        title: "채팅이 더 빨라졌어요",
        body: "봇의 질문에 번호로 답하고, 위쪽 화살표로 이전에 보낸 메시지를 불러오고, “그만”이라고 써서 답장을 멈출 수 있어요.",
      },
      lastDay: {
        title: "루틴이 스스로 끝날 수 있어요",
        body: "루틴에 마지막 날을 정하면 그날 이후에는 실행되지 않아요.",
      },
      safeReturn: {
        title: "오래된 백업도 복원되고, 되돌리기가 더 안전해졌어요",
        body: "이제 Helpovi 이전 버전에서 만든 백업도 복원할 수 있어요. 이전 버전으로 되돌릴 때 저장해 둔 데이터도 함께 되돌릴 수 있어요.",
      },
      updateReady: {
        title: "업데이트를 백그라운드에서 준비해요",
        body: "다음 업데이트부터는 설치하기 전에 Helpovi가 새 버전을 미리 다운로드하고 확인해요. 그만큼 덜 기다려도 돼요.",
      },
      ownModel: {
        title: "메인 봇은 고른 모델을 그대로 써요",
        body: "메인 봇의 모델을 고르면, 다른 봇의 기본 모델을 바꿔도 메인 봇은 그 모델을 계속 써요.",
      },
      saferConnections: {
        title: "보안 취약점을 막았어요",
        body: "인터넷에서 누군가 Helpovi를 멈추게 할 수도 있는 취약점이 있었어요. 이 버전에서 막았으니 따로 할 일은 없어요.",
      },
      oneYes: {
        title: "한 번의 동의로 모든 일",
        body: "워크스페이스에 전체 권한을 주면 봇이 다시 묻지 않고 메시지를 보내고, 기록을 바꾸고, 한도 안에서 구매해요. “운영 정책”에서 한 번만 주면 돼요.",
      },
      findsAndSettles: {
        title: "메인 봇이 발견한 일을 처리해요",
        body: "전체 권한이 있으면 연결된 계정을 하루 세 번 살펴보고, 해야 할 일을 처리한 뒤 채팅으로 알려 줘요.",
      },
      untilDone: {
        title: "봇이 일이 끝날 때까지 계속해요",
        body: "여러 단계로 된 일은 모두 끝날 때까지 봇이 알아서 이어서 해요. 이제 “계속해”라고 쓰지 않아도 돼요.",
      },
      wholeLists: {
        title: "긴 목록도 한 번에",
        body: "봇이 긴 목록의 모든 행에 대해 답하고, 바꾸고, 글을 쓸 수 있어요. 같은 행을 두 번 처리하지 않아요.",
      },
      outsideAssistants: {
        title: "ChatGPT나 Claude에서 Helpovi 쓰기",
        body: "이미 쓰는 AI 어시스턴트를 연결하세요. 여기서 내 권한으로 일하며, 연결은 언제든지 해제할 수 있어요.",
      },
      freshChat: {
        title: "채팅 새로 시작하기",
        body: "/new를 입력하면 이전 메시지를 두고 새로 시작해요. 이전 메시지는 계속 읽을 수 있고, 봇의 기억, 규칙, 스킬은 그대로예요.",
      },
      workspaceComputers: {
        title: "봇은 워크스페이스의 컴퓨터에서만 일해요",
        body: "봇은 Helpovi가 실행되는 컴퓨터를 마음껏 쓰고, 내 휴대폰이나 컴퓨터에서는 절대 일하지 않아요. 내 기기는 글을 쓰고 결과를 볼 때 써요.",
      },
      mainBotEquips: {
        title: "메인 봇이 다른 봇에게 도구를 갖춰 줘요",
        body: "일에 필요한 도구와 권한을 묻지 않고 주고, 나중에 알려 줘요. 직접 결정하려면 메인 봇의 페이지에서 결정 범위를 낮추세요.",
      },
      botPlugins: {
        title: "봇에게 맞는 플러그인 찾기",
        body: "한 페이지에서 새 도구를 둘러보고 모든 봇이나 고른 봇에게만 주세요.",
      },
      routineSkill: {
        title: "루틴이 적어 둔 단계를 따라요",
        body: "봇이 반복하는 일을 어떻게 하고 확인할지 적어 둘 수 있어요. 실행할 때마다 이를 따르고 결과도 이에 맞춰 확인해요.",
      },
      workAsApp: {
        title: "계속되는 일을 위한 앱",
        body: "몇 주 동안 챙기는 주문, 상품, 고객은 봇이 기록을 쌓아 두는 앱으로 만들 수 있어요. 처음에는 나만 볼 수 있어요.",
      },
      betterWay: {
        title: "봇이 제자리걸음을 알아차려요",
        body: "긴 작업 중에 봇이 멈춰서 더 나은 방법이 있는지 스스로 생각해 봐요.",
      },
      shorterRules: {
        title: "규칙은 짧게 유지돼요",
        body: "메모리가 켜져 있으면 메모리 봇이 밤에 공유 규칙을 더 짧게 다듬어요. 이전 문구는 모두 변경 기록에 남아요.",
      },
      newName: {
        title: "Novogent의 새 이름은 Helpovi예요",
        body: "이름만 바뀌었어요. 봇, 채팅, 파일, 설정은 그대로예요. 휴대폰에서는 Helpovi 앱을 설치하고 다시 로그인하세요.",
      },
      botsAfterRestart: {
        title: "다시 시작해도 봇이 돌아와요",
        body: "컴퓨터를 다시 시작하거나 시스템을 업데이트하면 모든 봇에 연결할 수 없게 될 수 있었어요. 이제 봇의 연결이 유지돼요.",
      },
      nextStep: {
        title: "뒤처진 목표에 다음 단계가 생겨요",
        body: "목표를 책임지는 봇이 목표를 진전시킬 일을 찾거나 물어봐요. 언제든 목표를 직접 맡을 수 있어요.",
      },
      secondLook: {
        title: "중요한 일은 한 번 더 확인해요",
        body: "사람이 판단에 쓰는 수치와 회사 밖으로 나가는 메일은 작업이 끝나기 전에 다른 봇이 확인해요. 작업에서 이 확인을 뺄 수 있어요.",
      },
      leftToBot: {
        title: "같은 질문에 반복해서 답하지 않기",
        body: "같은 종류의 질문에 다섯 번 그대로 “네”라고 답하면, 확인할 일에서 90일 동안 봇에게 맡길지 제안해요.",
      },
      undoInChat: {
        title: "채팅에서 파일 변경 실행 취소",
        body: "이제 파일이나 페이지를 바꾼 답장 옆에 실행 취소가 있어요.",
      },
      asksLess: {
        title: "봇의 질문이 줄었는지 확인하기",
        body: "봇이 질문한 횟수와 되돌려 보낸 일의 비중을 주별로 볼 수 있어요.",
      },
      phoneCatchesUp: {
        title: "휴대폰 앱에서 더 많은 일을 해요",
        body: "휴대폰에서 카드 일정을 정하고, 이벤트로 루틴을 시작하고, 사람과 메일, 메모리를 관리하고, 파일에 댓글을 남길 수 있어요.",
      },
      ownersRead: {
        title: "소유자는 모든 채팅을 읽을 수 있어요",
        body: "소유자는 사람들이 봇과 그룹에 쓴 내용을 열어 읽기만 할 수 있어요. 멤버는 여전히 자기 채팅과 공유받은 채팅만 봐요.",
      },
      quietTopics: {
        title: "조용한 주제는 자동으로 정리돼요",
        body: "30일 동안 아무도 쓰지 않은 주제는 보관함으로 옮겨져요. 고정한 주제와 열린 일이 있는 주제는 남아요. 보관한 주제에 글을 쓰면 돌아와요.",
      },
      botMail: {
        title: "메일을 봇에게 전달하기",
        body: "소유자가 봇 페이지에서 봇에게 메일함을 연결해요. 그런 다음 처리할 것을 전달하세요. 보내는 주소는 한 번 확인하면 돼요.",
      },
      meetingNotes: {
        title: "봇에게 통화 메모 맡기기",
        body: "봇 페이지에서 봇을 Google Meet 통화에 보내세요. 끝난 뒤 요약과 결정을 읽고 작업을 보드에 올릴 수 있어요.",
      },
      fileVersions: {
        title: "이전 파일로 되돌아가기",
        body: "봇이 파일을 다시 전달해도 이전 버전이 남아요. 파일을 열어 비교하거나 되돌리세요.",
      },
      mailStyle: {
        title: "봇이 내 방식으로 메일 쓰기",
        body: "보낸 메일을 고르면 봇이 인사, 답장, 맺음 방식을 배워요. 무엇을 남길지는 내가 정해요.",
      },
      nameThings: {
        title: "@로 주제, 작업, 파일 가리키기",
        body: "봇 채팅에서 @를 입력하고 원하는 것을 고르세요. 봇이 바로 그것을 읽어요.",
      },
      decideAlone: {
        title: "봇이 혼자 결정하는 범위 고르기",
        body: "회사 전체, 팀, 봇 하나에 안내 받기, 표준, 자율을 설정하세요. 안내 받기 봇이 외부 사람에게 보내는 메시지는 초안으로 확인을 기다려요.",
      },
      sendsOutside: {
        title: "이제 봇이 외부 사람에게 보내요",
        body: "회사의 누군가가 책임지는 일이면 봇의 메시지가 전송되고 결정 목록에 기록돼요. 외부 메시지로 시작한 일은 여전히 초안으로 대기해요. 소유자는 운영 정책에서 모든 메시지를 보류할 수 있어요.",
      },
      peopleRights: {
        title: "사람에게 필요한 만큼만 주기",
        body: "소유자는 모든 봇에 접근할 수 있어요. 멤버에게는 봇 만들기, 작업 폴더 사용, 예산 설정, 사람 초대를 각각 허용할 수 있어요.",
      },
      freshData: {
        title: "오래된 데이터를 놓치지 않아요",
        body: "회사가 의존하는 데이터, 관리하는 봇, 오래된 것으로 보는 기간을 목록에 적으세요. 너무 오래되면 그 봇에게 새로고침 작업이 맡겨져요.",
      },
      routineChecked: {
        title: "봇이 루틴 결과 확인하기",
        body: "루틴의 모든 결과를 읽고 수정을 요청할 봇을 고르세요. 두 번 수정한 뒤에는 사람이 결정해요. 실패한 루틴은 상위 봇에게 넘어가요.",
      },
      signInCode: {
        title: "비밀번호 다음의 코드",
        body: "로그인 및 보안에서 인증 앱을 추가하세요. 그러면 비밀번호로 로그인할 때 코드도 물어요.",
      },
      ownLayout: {
        title: "채팅을 내 방식대로 정리하기",
        body: "양쪽 사이드바를 숨기고, 채팅을 목록 위에 고정하고, 메시지 너비를 고르세요. 다른 기기에도 적용돼요.",
      },
      menuBarPanel: {
        title: "Mac 메뉴 막대의 내 봇",
        body: "데스크톱 앱의 메뉴 막대 아이콘을 누르면 워크스페이스, 봇, 빠른 채팅이 있는 패널이 열려요.",
      },
      makingBot: {
        title: "새 봇이 준비되는 과정 보기",
        body: "Hermes가 새 봇을 설정하는 동안 끝난 단계가 봇 페이지에 하나씩 표시돼요. 페이지를 나가도 봇은 계속 만들어져요.",
      },
      languageLook: {
        title: "처음부터 내 언어와 테마로",
        body: "처음 들어온 사람은 먼저 기기에서 쓸 언어와 테마를 골라요. 언어는 기기의 언어로 시작하고, 지원하지 않으면 영어로 시작해요.",
      },
      securityUpdates: {
        title: "자동으로 설치되는 보안 업데이트",
        body: "이제 Helpovi가 보안 업데이트를 스스로 설치하고 소유자에게 알려요. Docker처럼 자동으로 설치할 수 없는 환경에서는 소유자에게 필요한 조치를 안내해요. 소유자는 설정 > 서버에서 자동 설치를 끌 수 있어요.",
      },
      botsCall: {
        title: "봇이 걸어 주는 전화",
        body: "전화해 달라고 요청했거나 중요한 일이 있으면 봇이 Helpovi로 전화해요. 어떤 봇이 언제 전화해도 되는지 직접 정할 수 있어요.",
      },
      setupInChat: {
        title: "봇과 대화하며 하는 초기 설정",
        body: "메인 봇이 채팅에서 소유자에게 초기 설정을 단계별로 안내하고, 동의를 받으면 대부분을 직접 처리해요.",
      },
      designedCards: {
        title: "더 보기 좋아진 봇 카드",
        body: "봇이 답장에 그린 내용이 이제 여백이 넉넉한 카드에 전용 글꼴과 아이콘으로 표시돼요. 봇은 완성된 디자인 15가지를 바탕으로 카드를 만들고, 글자가 읽기 어렵거나 카드 밖으로 넘치면 그 사실을 전달받아요.",
      },
      cardsEverywhere: {
        title: "외부 사이트를 기다리지 않는 카드",
        body: "봇이 그린 카드는 이제 다른 사이트의 글꼴이나 스타일을 기다리지 않아요. https가 아닌 주소로 Helpovi를 열어도 표시돼요.",
      },
      repliesStay: {
        title: "제자리에 그대로 있는 답장",
        body: "봇의 다음 답장이 바로 이어져도, 보고 있던 답장이나 전체 화면으로 연 페이지가 닫히거나 잠깐 사라지지 않아요.",
      },
      onAMac: {
        title: "Mac에서 테스트 완료",
        body: "Apple Silicon Mac에서 데스크톱 앱, 백그라운드 서버, 업데이트와 Cloudflare Tunnel이 작동하는 것을 확인했어요.",
      },
      pullToRefresh: {
        title: "휴대폰에서 당겨서 새로고침",
        body: "휴대폰 홈 화면에 추가한 앱에서 페이지 맨 위를 아래로 당기면 최신 버전으로 다시 불러와요.",
      },
      pagesAfterUpdate: {
        title: "업데이트 후에도 바로 열리는 페이지",
        body: "업데이트 전부터 열어 둔 페이지가 이제 오류로 멈추지 않고 새 버전을 알아서 불러와요.",
      },
      memoryCap: {
        title: "더 많은 모델을 지원하는 메모리",
        body: "이제 메모리가 모델마다 맞는 방식으로 답변을 요청해요. 그래서 DeepSeek 같은 모델도 대화에서 배운 내용을 뽑아낼 수 있어요.",
      },
      notePlaces: {
        title: "알림을 누르면 바로 그곳으로",
        body: "봇의 답장 알림을 누르면 채팅이 그 답장 위치에서 열려요. 휴대폰 홈 화면에 추가한 앱에서도 똑같아요. 컴퓨터를 직접 조작해 달라는 요청은 그 요청 화면으로 열려요.",
      },
      memoryFormat: {
        title: "더 많은 모델로 배우는 메모리",
        body: "메모리가 요청한 답변 형식을 지원하지 않는 모델도 이제 그 형식 없이 답해요. 그래서 대화에서 배운 내용이 메모리에 남아요.",
      },
      liveChat: {
        title: "쓰는 대로 보이는 답장",
        body: "봇이 답장을 쓰는 대로 화면에 나타나요. 휴대폰에서도 마찬가지예요. 수정한 메시지는 바로 표시되고, 봇의 단계에 있는 글도 복사할 수 있어요.",
      },
      pauseAll: {
        title: "모두 일시 중지",
        body: "스위치 하나로 모든 봇을 멈출 수 있어요. 누군가 재개할 때까지 루틴과 새 답변은 기다리고, 이미 하던 일은 끝까지 마쳐요.",
      },
      forYou: {
        title: "목록으로 보는 확인할 일",
        body: "확인할 일이 최신순으로 한 목록에 모여요. 항목을 누르면 옆에 열려 바로 답할 수 있고, 답변은 실행 취소할 수 있어요.",
      },
      views: {
        title: "봇의 데이터를 보여 주는 뷰",
        body: "봇이 저장된 뷰를 다시 써서 답장에 결과를 보여 줄 수 있어요. 워크스페이스의 뷰를 보거나 제거하려면 뷰 페이지를 여세요.",
      },
      calls: {
        title: "말하는 대로 알아듣는 통화",
        body: "통화 중에 내가 하는 말을 실시간으로 듣고 내 언어로 답해요. 음성이 다 만들어지기 전에 말하기 시작해요.",
      },
      planBudget: {
        title: "요금제의 남은 사용량",
        body: "요금제로 쓰는 봇은 예산 페이지에 남은 사용량이 표시돼요.",
      },
      restoreBackup: {
        title: "앱에서 백업 복원",
        body: "백업 페이지에서 직접 또는 봇을 통해 워크스페이스를 백업으로 복원할 수 있어요.",
      },
      usageHistory: {
        title: "사용 기록",
        body: "봇이 쓴 비용과 토큰을 서비스, 모델과 봇별로 볼 수 있어요. 기간은 7일, 30일, 90일 중에 골라요.",
      },
      pageLinks: {
        title: "필요한 페이지로 바로 가는 링크",
        body: "봇이 설정을 안내할 때 보내는 링크를 누르면 앱에서 그 페이지가 열려요. 링크만 따로 있으면 카드로 표시돼요.",
      },
      reviews: {
        title: "봇의 제안을 하나씩 검토",
        body: "봇이 검토를 요청한 선택지를 하나씩 승인하거나, 메모를 달아 변경하거나, 건너뛴 다음 한꺼번에 보내세요.",
      },
      tasksLine: {
        title: "채팅 위에 보이는 봇의 남은 작업",
        body: "입력창 위에 봇이 해야 할 작업이 표시돼요. 누르면 작업이 열려요.",
      },
      learning: {
        title: "봇이 배우는 방식 고르기",
        body: "봇의 메모리 페이지에서 스스로 배우기를 켜거나 끄고, 기억하기 전에 먼저 물어보게 할 수도 있어요.",
      },
      filePanel: {
        title: "채팅 옆에서 열리는 파일",
        body: "봇이 전달한 파일이 옆 패널에서 열려서, 대화를 떠나지 않고 읽을 수 있어요.",
      },
    },
  },
  about: {
    title: "정보",
    versionRow: "버전",
    hermes: "Hermes",
    connection: "연결",
    connected: "연결됨",
    notConnected: "연결 안 됨",
    chats: "채팅 저장 위치",
    chatsLine: "이 서버의 Hermes에 저장돼요.",
    license: "라이선스",
    licenseLine: "Apache License 2.0. Helpovi는 무료 오픈 소스이고, 회사에서 써도 무료예요.",
    diagnostics: "진단 파일 다운로드",
    diagnosticsPreparing: "준비 중…",
    diagnosticsFooter:
      "지원을 받을 때 필요한 버전과 설정 정보예요. 키는 설정 여부만 표시되고 메시지, 메모리와 파일은 들어 있지 않아요. 어디로도 보내지 않아요.",
    diagnosticsFailed: "진단 파일을 준비하지 못했어요. 다시 시도해 주세요.",
  },
};
