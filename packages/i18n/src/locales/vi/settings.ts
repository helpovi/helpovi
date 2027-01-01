import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Cài đặt",
  loadError:
    "Hiện không kết nối được với máy chủ. Kiểm tra xem máy chủ có đang chạy không rồi thử lại.",
  hermesOffline:
    "Hiện không kết nối được với Hermes. Kiểm tra xem Hermes có đang chạy không rồi thử lại.",
  repair: {
    intro:
      "Tính năng khắc phục sẽ tìm lại Hermes, cập nhật dịch vụ gateway và kiểm tra kết nối. Dữ liệu của không gian làm việc vẫn giữ nguyên.",
    start: "Khắc phục kết nối",
    running: "Đang khắc phục…",
    reason: "Hermes báo gì",
    done: "Đã khắc phục. Helpovi kết nối lại được với Hermes.",
    restarting: "Đã khắc phục. Helpovi đang khởi động lại để áp dụng…",
    notDone: "Helpovi vẫn chưa kết nối được với Hermes. Các bước cuối ở trên cho biết lý do.",
    failed: "Quá trình khắc phục bị dừng giữa chừng. Hãy thử lại.",
    notInstalled: "Máy chủ này không chạy từ bản cài đặt mà Helpovi khắc phục được.",
  },
  readOnly: "Chỉ chủ sở hữu mới thay đổi được phần này.",
  mainBot: {
    fallback: "Bot chính",
  },
  sections: {
    label: "Các mục cài đặt",
    setup: "Thiết lập",
    account: "Tài khoản",
    company: "Không gian làm việc",
    models: "Mô hình",
    notifications: "Thông báo",
    security: "Bảo mật",
    assistants: "Trợ lý AI",
    remoteAccess: "Truy cập từ xa",
    backups: "Sao lưu",
    memory: "Bộ nhớ",
    server: "Máy chủ",
    changes: "Nhật ký thay đổi",
    deleted: "Đã xóa",
    about: "Giới thiệu",
  },
  groups: {
    you: "Bạn",
    workspace: "Không gian làm việc và Bot",
    server: "Máy chủ và truy cập",
  },
  search: {
    label: "Tìm cài đặt",
    results: "Cài đặt tìm thấy",
    found_one: "Tìm thấy {{count}} cài đặt",
    found_other: "Tìm thấy {{count}} cài đặt",
    none: "Không có cài đặt nào khớp. Thử từ khác.",
    everywhere: "Tìm trong toàn bộ Helpovi",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_one: "{{count}} dịch vụ",
    services_other: "{{count}} dịch vụ",
    quiet: "Yên tĩnh {{start}}–{{end}}",
    devices_one: "{{count}} thiết bị",
    devices_other: "{{count}} thiết bị",
    version: "Phiên bản {{version}}",
    serverHealthy: "Đang chạy tốt",
    serverDegraded: "Cần chú ý",
    serverUnreachable: "Không kết nối được với Hermes",
  },
  account: {
    title: "Tài khoản",
    intro: "Mọi người trong không gian làm việc này thấy tên và ảnh của bạn.",
  },
  company: {
    title: "Không gian làm việc",
    intro: "Mọi người trong không gian làm việc này đều thấy cùng tên, màu và logo.",
    name: "Tên",
    nameHint:
      "Hiện cạnh biểu tượng không gian làm việc, trong menu và ở trang Không gian làm việc.",
    nameFailed: "Chưa lưu được tên. Hãy thử lại.",
    saveName: "Lưu tên",
    timeZone: "Múi giờ",
    timeZoneNote:
      "Việc định kỳ mới và báo cáo hằng tuần theo múi giờ này. Việc định kỳ đã có giữ múi giờ riêng.",
    timeZoneFailed: "Chưa lưu được múi giờ. Hãy thử lại.",
    contents: "Trong không gian làm việc này",
    teams: "Đội",
    budget: "Ngân sách",
    monthlyLimit: "Hạn mức hằng tháng",
    noLimit: "Không có",
    spent: "Đã chi tháng này",
    spentShare: "{{spent}} · {{share}}%",
  },
  rows: {
    models: "Mô hình",
    modelsNone: "Chưa có",
    bots: "Bot",
    people: "Thành viên",
    transfer: "Chuyển và bàn giao",
    backupsOn: "Bật",
    backupsOff: "Tắt",
  },
  chat: {
    title: "Đoạn chat",
    steps: "Hiện các bước khi Bot làm việc",
    stepsNote: "Khi tắt, chỉ bước mới nhất hiện ra. Nhấn vào đó để xem tất cả.",
    lookout: "Ghi chú bên lề khi Bot làm việc",
    lookoutNote:
      "Sau khi Bot làm xong một việc dài cho bạn, đoạn chat được rà lại nhanh để chỉ ra một điều bạn sẽ tiếc nếu bỏ lỡ, nếu có. Phần này chạy bằng mô hình của chính Bot đó.",
    suggest: "Gợi ý tin nhắn tiếp theo",
    suggestNote:
      "Sau một câu trả lời, ô nhập trống hiện điều bạn có thể hỏi tiếp. Tin chỉ được gửi khi bạn gửi. Mỗi gợi ý là thêm một yêu cầu ngắn đến mô hình riêng của Bot, tốn một ít.",
  },
  appearance: {
    title: "Giao diện",
    theme: "Chế độ màu",
    system: "Hệ thống",
    light: "Sáng",
    dark: "Tối",
    sample: "A",
    textSize: "Cỡ chữ",
    small: "Chữ nhỏ",
    default: "Cỡ chữ mặc định",
    large: "Chữ lớn",
    larger: "Chữ lớn hơn",
    largest: "Chữ lớn nhất",
    note: "Được lưu theo tài khoản, nên mọi thiết bị bạn đăng nhập đều hiển thị giống nhau.",
    columnsNote: "Chỉ còn trang trên màn hình. Đưa lại bằng {{keys}}",
    companyColour: "Màu không gian làm việc",
    companyColourNote:
      "Biểu tượng ở đầu menu của mọi người dùng màu này. Chọn màu giúp bạn dễ phân biệt các không gian làm việc.",
    companyColourFailed: "Chưa đổi được màu. Hãy thử lại.",
    companyLogo: "Logo không gian làm việc",
    companyLogoNote:
      "Mọi người thấy logo này ở bên trái màn hình rộng, trên tab trình duyệt và trong danh sách không gian làm việc của ứng dụng máy tính.",
    companyLogoFailed: "Chưa đổi được logo. Hãy thử lại.",
  },
  picture: {
    choose: "Chọn ảnh",
    change: "Đổi",
    remove: "Xóa",
    unreadable:
      "Helpovi không đọc được tệp này dưới dạng ảnh. Hãy chọn tệp PNG, JPEG, WebP hoặc SVG.",
  },
  profile: {
    title: "Hồ sơ",
    picture: "Ảnh của bạn",
    pictureNote: "Mọi người trong không gian làm việc này thấy ảnh cạnh tên bạn.",
    pictureFailed: "Chưa đổi được ảnh. Hãy thử lại.",
    name: "Tên",
    nameHint: "Tên mọi người thấy trong không gian làm việc này.",
    nameEmpty: "Nhập tên.",
    nameFailed: "Chưa đổi được tên. Hãy thử lại.",
    save: "Lưu",
    email: "Email",
  },
  language: {
    title: "Ngôn ngữ",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Múi giờ",
    note: "Giờ được hiện và đặt theo múi giờ này.",
    device: "Tự động ({{zone}})",
    server: "Giờ máy chủ",
    company: "Giờ của không gian làm việc",
  },
  signOut: "Đăng xuất",
  signingOut: "Đang đăng xuất…",
  signOutFailed: "Không đăng xuất được. Hãy kiểm tra kết nối rồi thử lại.",
  backups: {
    title: "Sao lưu",
    intro:
      "Theo lịch bạn đặt, Helpovi sao lưu bản ghi, tài khoản, thư mục làm việc và bộ nhớ của không gian làm việc, cùng với Bot, cuộc trò chuyện và việc định kỳ trên từng máy tính đã kết nối.",
    unavailable:
      "Máy chủ này chạy không có thư mục cài đặt nên không sao lưu. Dừng Helpovi rồi tự sao chép thư mục dữ liệu.",
    unavailableRestore:
      "Để quay về trạng thái trước, dừng Helpovi, đặt lại thư mục dữ liệu từ bản sao của bạn rồi khởi động lại.",
    off: {
      title: "Sao lưu không gian làm việc theo lịch",
      body: "Mỗi bản sao lưu được mã hóa bằng một khóa khôi phục chỉ bạn giữ. Không có khóa thì không ai mở được bản sao lưu, kể cả Helpovi.",
      start: "Bật sao lưu",
      bodyKept:
        "Sao lưu tiếp tục dùng khóa khôi phục bạn đã lưu trước đó. Nếu không còn giữ khóa đó, hãy tạo khóa mới.",
      resume: "Bật bằng khóa đã lưu",
    },
    key: {
      title: "Khóa khôi phục của bạn",
      body: "Lưu khóa trong trình quản lý mật khẩu, hoặc in ra và cất ở nơi an toàn. Khóa này mở được mọi bản sao lưu tạo từ bây giờ. Helpovi không giữ khóa và không hiện lại được.",
      replacing:
        "Các bản sao lưu trước đây vẫn chỉ mở được bằng khóa cũ. Hãy giữ khóa cũ cho đến khi không còn bản nào.",
      copy: "Sao chép",
      copied: "Đã sao chép",
      save: "Lưu thành tệp",
      fileName: "helpovi-khoa-khoi-phuc.txt",
      fileText:
        "# Khóa khôi phục Helpovi\n# Mở được các bản sao lưu tạo bằng khóa này: helpovi restore --key-file <tệp này>, hoặc age -d -i <tệp này>.\n{{key}}\n",
      saved: "Tôi đã lưu khóa khôi phục",
      turnOn: "Bật sao lưu",
      useNew: "Dùng khóa mới",
      cancel: "Hủy",
      failed: "Không tạo được khóa. Hãy thử lại.",
      gone: "Một khóa khôi phục khác đã được tạo sau khóa này nên bản sao lưu không dùng khóa này. Hãy tạo khóa mới và lưu lại.",
    },
    status: {
      title: "Trạng thái",
      last: "Lần sao lưu gần nhất",
      never: "Chưa có",
      next: "Lần sao lưu tiếp theo",
      soon: "Trong vài phút nữa",
      running: "Đang sao lưu",
      now: "Sao lưu ngay",
      failed: "Lần sao lưu gần nhất thất bại",
    },
    steps: {
      hermes: "Đang sao lưu các Bot",
      database: "Đang sao lưu bản ghi của Helpovi",
      memory: "Đang sao lưu bộ nhớ",
      archive: "Đang mã hóa bản sao lưu",
      folder: "Đang sao chép vào thư mục",
      s3: "Đang tải lên kho lưu trữ",
    },
    problems: {
      off: "Chưa có khóa khôi phục cho bản sao lưu.",
      notInstalled: "Máy chủ này không tạo bản sao lưu.",
      busy: "Đang có một lần sao lưu hoặc khôi phục khác. Hãy thử lại khi xong.",
      changed:
        "Bot đang làm việc khi sao lưu nên không giữ bản sao lưu nào. Hãy thử lại khi Bot xong.",
      hermes: "Hermes không tự sao lưu được. Kiểm tra xem Hermes có đang chạy không rồi thử lại.",
      database: "Không đọc được bản ghi của Helpovi.",
      archive: "Không ghi được bản sao lưu. Hãy kiểm tra dung lượng ổ đĩa còn trống trên máy chủ.",
    },
    missingMachines:
      "Bản sao lưu gần nhất thiếu dữ liệu của ít nhất một máy tính đã ghép nối. Hãy kết nối lại các máy tính đó và sao lưu lần nữa trước khi khôi phục không gian làm việc.",
    missingMemory:
      "Bản sao lưu gần nhất không có cơ sở dữ liệu của bộ nhớ vì dịch vụ bộ nhớ không chạy. Xem trong Cài đặt > Bộ nhớ.",
    missingHermesFiles: "Hermes bỏ sót vài tệp trong bản sao lưu gần nhất, phần còn lại đều có.",
    missingMemoryElsewhere:
      "Bộ nhớ chạy như một dịch vụ riêng mà Helpovi không sao lưu được từ đây nên cơ sở dữ liệu của dịch vụ không có trong bản sao lưu. Hãy sao lưu ở nơi dịch vụ chạy. Khôi phục giữ nguyên bộ nhớ.",
    sameVolume:
      "Helpovi chạy trong container, và các bản sao lưu nằm cùng ổ với không gian làm việc. Mất ổ đó thì mất cả chúng. Thiết lập “Sao chép lên kho lưu trữ S3” bên dưới, hoặc tải bản sao lưu về cất ở nơi khác.",
    leftOut: {
      title: "Không có trong bản sao lưu",
      signIns:
        "Các trang Bot đã đăng nhập trong trình duyệt. Sau khi khôi phục, hãy đăng nhập lại.",
      downloads:
        "Những gì công cụ của Bot tải lại được, như mô hình cục bộ, chương trình và bộ nhớ đệm. Lần dùng đầu sau khi khôi phục sẽ lâu hơn.",
      memory: "Cơ sở dữ liệu của dịch vụ bộ nhớ mà Helpovi không tự chạy.",
    },
    folderFailed: "Không sao chép được bản sao lưu gần nhất vào thư mục.",
    s3Failed: "Không tải được bản sao lưu gần nhất lên kho lưu trữ.",
    kept: {
      title: "Trên máy chủ",
      footer: "Trong {{location}} trên máy chủ. Mỗi nơi giữ {{count}} bản mới nhất.",
      incomplete: "Bản sao lưu chưa đầy đủ",
      memory: "có bộ nhớ",
      beforeRestore: "tạo trước khi khôi phục",
      download: "Tải xuống bản sao lưu {{date}}",
      none: "Bản sao lưu đầu tiên sẽ hiện ở đây khi hoàn tất.",
    },
    schedule: {
      title: "Thời gian",
      shortcuts: "Chọn nhanh",
      nightly: "Mỗi đêm lúc 04:00",
      sixHours: "6 giờ một lần",
      hourly: "Mỗi giờ",
      weekly: "Chủ Nhật lúc 04:00",
      custom: "Tùy chỉnh",
      clock: "Theo giờ máy chủ ({{zone}}).",
      label: "Biểu thức cron",
      hint: "Phút, giờ, ngày trong tháng, tháng và ngày trong tuần, theo giờ máy chủ ({{zone}}).",
      next: "Tiếp theo: {{runs}}.",
      invalid:
        "Lịch này không chạy được. Nhập năm trường, ví dụ 0 4 * * * để chạy mỗi đêm lúc 04:00.",
      save: "Lưu",
      footer:
        "Lần sao lưu bị lỡ khi máy chủ tắt sẽ chạy ngay khi máy chủ bật lại. Nhấn “Sao lưu ngay” để sao lưu bất cứ lúc nào.",
    },
    keep: {
      title: "Giữ lại",
      label: "Số bản sao lưu mỗi nơi giữ",
      roomLabel: "Dung lượng tối đa ở mỗi nơi, tính bằng GB",
      roomHint:
        "Để trống nếu không giới hạn. Bản cũ nhất bị xóa trước, còn bản mới nhất luôn được giữ dù lớn hơn giới hạn.",
      roomInvalid: "Nhập số GB là số nguyên hoặc để trống.",
      hint: "Khi có bản mới, bản cũ nhất sẽ bị xóa.",
      invalid: "Nhập một số nguyên từ 1 đến {{max}}.",
      save: "Lưu",
    },
    folder: {
      title: "Sao chép vào thư mục",
      footer:
        "Một thư mục trên máy tính chạy máy chủ, ví dụ ở ổ đĩa khác hoặc thư mục được một ứng dụng đồng bộ tải lên. Mỗi bản sao lưu cũng được sao chép vào đó.",
      label: "Thư mục",
      hint: "Đường dẫn đầy đủ của một thư mục có sẵn, ví dụ /mnt/backup/helpovi",
      none: "Không có",
      save: "Lưu",
      remove: "Ngừng sao chép",
      unwritable:
        "Helpovi không ghi được vào thư mục này. Hãy kiểm tra xem thư mục có tồn tại và máy chủ có quyền ghi không.",
    },
    s3: {
      title: "Sao chép vào kho S3",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2 hoặc kho lưu trữ bất kỳ có API S3. Mỗi bản sao lưu cũng được tải lên đó, ở dạng mã hóa.",
      endpoint: "Endpoint",
      endpointHint:
        "Ví dụ https://<account>.r2.cloudflarestorage.com hoặc https://s3.eu-central-1.amazonaws.com",
      region: "Khu vực",
      regionHint: "auto cho Cloudflare R2",
      bucket: "Bucket",
      prefix: "Thư mục trong bucket",
      prefixHint: "Không bắt buộc, kết thúc bằng /, ví dụ helpovi/",
      accessKeyId: "ID khóa (Access key ID)",
      secretAccessKey: "Khóa bí mật (Secret access key)",
      secretKept: "Để trống để giữ khóa đã lưu",
      save: "Kiểm tra và lưu",
      remove: "Ngừng tải lên",
      refused: "Kho lưu trữ từ chối khóa ({{code}}). Hãy kiểm tra bucket và quyền của khóa.",
      unreachable: "Không kết nối được với kho lưu trữ. Hãy kiểm tra endpoint.",
      needsSecret: "Nhập khóa bí mật.",
    },
    recovery: {
      title: "Khóa khôi phục",
      newKey: "Tạo khóa khôi phục mới",
      newKeyHint: "Khi khóa cũ có thể đã bị người khác thấy",
    },
    turnOff: "Tắt sao lưu",
    turnedOff: "Đã tắt sao lưu",
    undo: "Hoàn tác",
    saved: "Đã lưu cài đặt sao lưu",
    row: {
      failed: "Lần sao lưu gần nhất thất bại",
      copyFailed: "Lần sao chép gần nhất thất bại",
    },
    tell: {
      title: "Sao lưu không hoạt động",
      copyTitle: "Bản sao lưu chưa được sao chép",
      body: "{{why}} Helpovi sẽ thử lại vào lần sao lưu tiếp theo. Xem cần làm gì trong [Cài đặt > Sao lưu](/settings/backups).",
    },
    restore: {
      title: "Khôi phục",
      footer:
        "Helpovi sao lưu máy chủ này trước để bạn hoàn tác được. Khôi phục sẽ thay dữ liệu của không gian làm việc và đăng xuất mọi người. Bot đã rút khỏi một người sau thời điểm sao lưu sẽ không trở về với người đó. Trên máy tính mới, lúc đầu chỉ chủ sở hữu giữ được Bot của mình. Hoàn tác trong phần “Thay đổi gần đây trong sơ đồ” ở Sơ đồ tổ chức sẽ trả lại Bot cho mọi người cùng lúc.",
      pairing:
        "Trên từng máy tính đã ghép nối, mở ứng dụng Helpovi. Dùng tệp lưu trữ của chính máy đó trong bản sao lưu vừa khôi phục và một mã ghép nối mới từ không gian làm việc.",
      start: "Khôi phục bản sao lưu",
      startHint: "Từ máy chủ, thư mục, kho lưu trữ hoặc một tệp trên thiết bị này",
      container:
        "Ở đây Helpovi chạy trong container. Khôi phục sẽ dừng container và đưa bản sao lưu vào khi khởi động lại. Docker và Coolify tự khởi động, trừ khi đã tắt chính sách khởi động lại. Khi đó hãy tự khởi động.",
      noService: {
        title: "Máy chủ này không tự khởi động lại được",
        body: "Helpovi phải dừng để đưa bản sao lưu vào, nhưng ở đây không có dịch vụ nào khởi động lại. Chạy lệnh helpovi restore với tệp sao lưu trên máy tính chạy máy chủ.",
      },
      last: "Lần khôi phục gần nhất",
      stages: {
        fetching: "Đang tải xuống bản sao lưu từ kho lưu trữ",
        opening: "Đang mở bản sao lưu",
        undoPoint: "Đang sao lưu dữ liệu hiện tại để hoàn tác được",
        stopping: "Đang dừng Helpovi và các Bot",
        hermes: "Đang khôi phục các Bot",
        database: "Đang khôi phục bản ghi của Helpovi",
        workspace: "Đang khôi phục thư mục làm việc",
        memory: "Đang khôi phục bộ nhớ",
        starting: "Đang khởi động lại Helpovi",
      },
      restarting:
        "Helpovi tạm dừng trong lúc khôi phục. Khi Helpovi chạy lại, trang này sẽ tự tiếp tục.",
      done: "Máy chủ này đã được khôi phục từ bản sao lưu {{date}}.",
      undo: "Để hoàn tác, khôi phục bản sao lưu tạo ngay trước đó ({{backup}}) bằng cùng khóa khôi phục.",
      changedUndo:
        "Mới khôi phục được một phần. Để quay lại như trước, khôi phục bản sao lưu tạo ngay trước đó ({{backup}}) bằng cùng khóa khôi phục.",
      hermesNote: "Hermes đã bỏ sót vài tệp.",
      hermesSays: "Hermes đã báo gì",
      workspaceAside: "Thư mục làm việc trước đây giờ nằm ở {{folder}} trên máy chủ.",
      memoryFailed: "Không khôi phục được bộ nhớ. Xem cần làm gì trong Cài đặt > Bộ nhớ.",
      signIn:
        "Helpovi đã chạy lại với các tài khoản trong bản sao lưu. Đăng nhập bằng một tài khoản như ở thời điểm đó để xem kết quả khôi phục.",
      signInAction: "Đăng nhập",
      notBack:
        "Helpovi chưa trở lại. Tải lại trang này sau vài phút. Nếu vẫn chưa có, khởi động Helpovi hoặc container chạy Helpovi trên máy chủ.",
      problems: {
        notInstalled: "Máy chủ này không có bản cài đặt nào để khôi phục.",
        noService:
          "Không có dịch vụ nào khởi động lại máy chủ này sau khi khôi phục. Chạy lệnh helpovi restore trên máy tính chạy máy chủ.",
        busy: "Đang có một lần sao lưu hoặc khôi phục khác. Hãy thử lại khi xong.",
        updating: "Hermes đang cập nhật. Hãy khôi phục khi cập nhật xong.",
        noFile: "Bản sao lưu không còn ở chỗ cũ. Hãy chọn lại.",
        fetch:
          "Không tải được bản sao lưu từ kho lưu trữ. Hãy kiểm tra phần “Sao chép vào kho S3” rồi thử lại.",
        wrongKey: "Khóa khôi phục này không mở được bản sao lưu.",
        notABackup: "Helpovi không xác minh được bản sao lưu này. Hãy chọn một bản đầy đủ khác.",
        otherVersion:
          "Bản sao lưu này do một phiên bản Helpovi hoặc Hermes mới hơn tạo nên không thay đổi gì. Hãy cập nhật Helpovi ở đây trước, rồi khôi phục.",
        otherAccess:
          "Tài khoản hoặc quyền ở đây đã đổi từ khi sao lưu, hoặc bản sao lưu từ không gian làm việc khác, nên không thay đổi gì. Khôi phục vào Helpovi mới, trống trước khi có người tạo tài khoản ở đó.",
        undoPoint: "Không sao lưu trước được dữ liệu hiện tại nên chưa khôi phục gì.",
        hermesRefused: "Hermes từ chối bản sao lưu và không khôi phục gì. Helpovi này vẫn như cũ.",
        failed: "Quá trình khôi phục bị dừng giữa chừng.",
        lost: "Quá trình khôi phục đã kết thúc mà không báo kết quả.",
      },
      sheet: {
        title: "Khôi phục bản sao lưu",
        description: "Bản sao lưu bạn chọn sẽ thay dữ liệu không gian làm việc trên máy chủ này.",
        backup: "Bản sao lưu",
        choose: "Chọn bản sao lưu",
        loadFailed: "Hiện không tải được danh sách bản sao lưu.",
        none: "Chưa có bản sao lưu nào ở đây. Tải lên một bản từ thiết bị này.",
        incomplete:
          "Cần một bản sao lưu đầy đủ để khôi phục không gian làm việc. Hãy chọn bản khác hoặc tải tệp lên.",
        unverified: "Chưa xác minh",
        checkOnOpen:
          "Tệp này chưa được xác minh. Helpovi sẽ kiểm tra tệp bằng khóa khôi phục trước khi thay dữ liệu.",
        places: {
          here: "Trên máy chủ",
          folder: "Trong thư mục",
          s3: "Trong kho lưu trữ",
        },
        unread: {
          folder:
            "Không đọc được thư mục chứa bản sao lưu, nên các bản ở đó không có trong danh sách.",
          s3: "Không kết nối được với kho lưu trữ, nên các bản ở đó không có trong danh sách.",
        },
        upload: "Tải tệp sao lưu lên",
        uploading: "Đang tải lên {{name}}: {{percent}}",
        uploaded: "Từ thiết bị này: {{name}}",
        uploadFailed: "Quá trình tải lên bị dừng. Hãy thử lại.",
        uploadNoRoom:
          "Ổ đĩa của máy chủ không đủ chỗ cho bản sao lưu này. Hãy giải phóng dung lượng rồi thử lại.",
        cancelUpload: "Hủy tải lên",
        key: "Khóa khôi phục",
        keyHint: "Khóa bạn đã lưu khi bật sao lưu, bắt đầu bằng AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi sẽ sao lưu dữ liệu hiện tại, thay bằng bản này và đăng xuất mọi người. Sau khi khởi động lại, đăng nhập bằng một tài khoản có trong bản sao lưu.",
        run: "Khôi phục",
      },
    },
    moving: {
      title: "Chuyển sang máy tính khác",
      steps:
        "Tạo một bản sao lưu đầy đủ và tắt máy chủ cũ để Bot chỉ chạy ở một nơi. Cài cùng phiên bản Helpovi trên máy tính mới. Trước khi có người tạo tài khoản ở đó, chạy helpovi restore với tệp sao lưu và khóa khôi phục.",
    },
  },
  remoteAccess: {
    title: "Truy cập từ xa",
    intro:
      "Cách điện thoại và máy tính khác truy cập Helpovi này, ở nhà, ở văn phòng hay bất cứ đâu.",
    now: "Hiện tại",
    alsoAt: "Cũng mở được tại {{addresses}}.",
    reach: {
      checking: "Đang kiểm tra xem có mở được không",
      open: "Mở được",
      silent: "Không mở được",
      silentWith: {
        cloudflare:
          "Helpovi đã thử khởi động lại tunnel. Hãy kiểm tra kết nối internet của máy tính này và tên miền trong tài khoản Cloudflare.",
        cloudflareToken:
          "Trong bảng điều khiển Cloudflare, kiểm tra xem tunnel đã kết nối và hostname công khai có trỏ đến máy tính này không.",
        tailscale: "Kiểm tra xem Tailscale trên máy tính này đã kết nối chưa.",
        proxy: "Kiểm tra xem proxy có đang chạy và chuyển địa chỉ này đến Helpovi không.",
        local: "Chỉ máy tính này mở được.",
        lan: "Chỉ thiết bị trong cùng mạng mở được.",
      },
      again: "Kiểm tra lại",
    },
    choose: "Đổi thành",
    kinds: {
      local: "Chỉ máy tính này",
      lan: "Mạng nội bộ",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel bằng token",
      tailscale: "Tailscale",
      proxy: "Tên miền riêng và reverse proxy",
    },
    hints: {
      local: "Chỉ mở được trên máy tính này, tại {{address}}.",
      lan: "Thiết bị cùng mạng mở {{address}}. Khóa truy cập và thông báo cần HTTPS, nên hãy đăng nhập bằng mật khẩu ở đó.",
      lanNone: "Máy tính này không có địa chỉ mạng nội bộ.",
      cloudflare:
        "Đề xuất khi cần truy cập từ mọi nơi: một địa chỉ https cố định trên tên miền của bạn, không cần mở cổng. Cần tài khoản Cloudflare đang quản lý tên miền đó.",
      cloudflareToken:
        "Dành cho tunnel bạn tạo trong bảng điều khiển Cloudflare: dán token vào đây.",
      tailscaleReady:
        "Các thiết bị trong tailnet của bạn mở https://{{name}} khi Tailscale đang bật.",
      tailscaleStopped: "Máy tính này đã cài đặt Tailscale nhưng chưa kết nối.",
      tailscaleMissing: "Máy tính này chưa cài đặt Tailscale.",
      proxy: "Caddy, nginx hoặc một reverse proxy khác bạn chạy phía trước máy tính này.",
    },
    hostname: "Địa chỉ trên tên miền của bạn",
    hostnameHint:
      "Ví dụ helpovi.example.com, không có https://. Tên miền phải nằm trong tài khoản Cloudflare của bạn.",
    signedIn: "Máy tính này đã đăng nhập Cloudflare.",
    signInFirst:
      "Cloudflare cần bạn đăng nhập trước: một liên kết sẽ hiện ở đây, bạn chọn tên miền rồi chấp thuận.",
    tokenSteps:
      "Trong bảng điều khiển Cloudflare, mở Zero Trust, Networks, Tunnels và tạo một tunnel (Cloudflared). Thêm một public hostname có service là http://127.0.0.1:{{port}}, rồi sao chép token từ lệnh cài đặt hiện ở đó: đoạn dài sau --token.",
    tokenStepsSocket:
      "Trong bảng điều khiển Cloudflare, mở Zero Trust, Networks, Tunnels và tạo một tunnel (Cloudflared). Thêm một public hostname có service là unix:{{socket}}, rồi sao chép token từ lệnh cài đặt hiện ở đó: đoạn dài sau --token.",
    token: "Token của tunnel",
    tokenHint: "Token nằm lại trên máy tính này và chỉ Helpovi đọc được.",
    proxyUrl: "Địa chỉ mọi người sẽ mở",
    proxyUrlHint: "Ví dụ https://helpovi.example.com.",
    remoteProxy: "Proxy chạy trên máy tính khác",
    remoteProxyHint: "Khi đó Helpovi nhận kết nối từ mạng, không chỉ từ máy tính này.",
    proxyAddress: "Địa chỉ IP của máy tính chạy proxy",
    proxyAddressHint:
      "Ví dụ 192.168.1.10. Helpovi giới hạn số lần thử đăng nhập của từng người truy cập và chỉ nhận biết họ qua địa chỉ này.",
    onlyThere:
      "Chỉ có thể thay đổi mục này trên máy tính đang chạy Helpovi, vì thay đổi có thể ngắt kết nối thiết bị này.",
    onlyThereHow:
      "Trên máy tính đó, mở {{address}}. Trên máy chủ không có màn hình, chạy helpovi connect.",
    leaving:
      "Sau thay đổi, điện thoại và máy tính khác không mở được {{address}}. Thay vào đó, chúng sẽ mở {{next}}.",
    leavingAll:
      "Sau thay đổi, điện thoại và máy tính khác không mở được {{address}}. Khi đó Helpovi chỉ mở được trên máy tính này.",
    passkeys:
      "Khóa truy cập chỉ dùng được ở địa chỉ đã tạo ra khóa. Ở địa chỉ mới, đăng nhập một lần bằng mật khẩu rồi thêm khóa truy cập tại đó.",
    apply: "Áp dụng",
    applying: "Đang áp dụng…",
    stop: "Dừng",
    stopped: "Đã dừng. Không có gì thay đổi.",
    steps: {
      download: "Đang tải cloudflared xuống",
      signIn: "Đang chờ đăng nhập Cloudflare",
      tunnel: "Đang thiết lập tunnel",
      route: "Đang trỏ địa chỉ đến tunnel",
      serve: "Đang bật địa chỉ tailnet",
    },
    starting: "Đang bắt đầu",
    signInTitle: "Đăng nhập Cloudflare",
    signInBody:
      "Mở trang đăng nhập, chọn tên miền rồi chấp thuận. Khi bạn chấp thuận, trang này sẽ tự tiếp tục. Liên kết mở được trên mọi thiết bị.",
    signInOpen: "Mở trang đăng nhập Cloudflare",
    restarting: "Đã lưu. Helpovi đang khởi động lại với địa chỉ mới…",
    back: "Đã đổi truy cập từ xa. Helpovi mở được tại {{address}}.",
    later: "Đã lưu. Thay đổi có hiệu lực từ lần khởi động Helpovi tiếp theo.",
    timeout: "Helpovi chưa chạy lại. Chờ một lát rồi tải lại trang này.",
    proxySettings: "Đưa các cài đặt này vào proxy của bạn. Chúng cũng được lưu trong {{folder}}.",
    done: "Xong",
    tryAgain: "Thử lại",
    replaceRecord: "Trỏ về đây",
    notInstalled:
      "Helpovi này chạy không qua trình cài đặt, ví dụ trong container, nên địa chỉ được đặt ở nơi đang chạy.",
    answersAt: "Mở được tại {{addresses}}.",
    problems: {
      busy: "Đang có một thay đổi khác. Hãy thử lại khi xong.",
      notInstalled:
        "Helpovi này chạy không qua trình cài đặt, nên địa chỉ được đặt ở nơi đang chạy.",
      hostname: "Nhập địa chỉ như helpovi.example.com, không có https://.",
      token: "Có vẻ đây không phải là token của tunnel.",
      proxyUrl: "Nhập địa chỉ đầy đủ, ví dụ https://helpovi.example.com.",
      proxyAddress: "Nhập địa chỉ IP, ví dụ 192.168.1.10.",
      noLanAddress: "Máy tính này không có địa chỉ mạng nội bộ.",
      download:
        "Không tải xuống được cloudflared. Hãy kiểm tra kết nối internet của máy tính này rồi thử lại.",
      signIn: "Chưa đăng nhập xong Cloudflare. Hãy thử lại và chấp thuận trên trang mở ra.",
      tunnel: "Cloudflare chưa thiết lập được tunnel. Hãy thử lại sau giây lát.",
      recordExists: "{{host}} đang trỏ đến nơi khác. Đổi sang trỏ vào tunnel này?",
      route:
        "Cloudflare chưa tạo được địa chỉ. Hãy kiểm tra xem tên miền có nằm trong tài khoản Cloudflare bạn đã đăng nhập không.",
      tailscaleMissing:
        "Máy tính này chưa cài đặt Tailscale. Hãy cài đặt từ tailscale.com, kết nối rồi thử lại.",
      tailscaleStopped:
        "Máy tính này đã cài đặt Tailscale nhưng chưa kết nối. Hãy kết nối rồi thử lại.",
      addressUsed: "Không gian làm việc khác đang dùng địa chỉ này. Hãy chọn hostname khác.",
      tailscaleServe:
        "Tailscale chưa mở được địa chỉ. Có thể cần bật HTTPS cho tailnet trong bảng quản trị Tailscale.",
      failed: "Không đổi được truy cập từ xa. Hãy thử lại.",
    },
  },
  keepAwake: {
    title: "Không cho máy tính này ngủ",
    off: "Tắt",
    offHint: "Máy tính vào chế độ ngủ như bình thường, kể cả khi Bot đang làm việc.",
    working: "Khi Bot làm việc",
    workingHint: "Máy tính không ngủ khi có Bot đang làm việc trên máy.",
    always: "Luôn luôn",
    alwaysHint: "Máy tính không ngủ chừng nào Helpovi còn chạy.",
    holding: "Hiện máy sẽ không ngủ.",
    resting: "Hiện máy vẫn có thể ngủ.",
    lid: "Gập máy tính xách tay lại thì máy vẫn ngủ.",
    notHere:
      "Helpovi ở đây chạy trong container nên không ngăn được máy tính ngủ. Hãy chỉnh chế độ ngủ trên máy tính chạy container.",
    failed: "Không thay đổi được. Hãy thử lại.",
  },
  health: {
    title: "Tình trạng",
    logs: "Nhật ký",
    logsLine: "Những gì Hermes và máy chủ này ghi lại trong lúc chạy",
    hermesLogs: "Những gì Hermes ghi lại trên máy tính này",
    issues: "Vấn đề về cài đặt",
    issuesNone: "Hermes không thấy vấn đề nào trong cài đặt của các Bot trên máy tính này.",
    issuesCount_one: "{{count}} vấn đề",
    issuesCount_other: "{{count}} vấn đề",
    issuesFailed: "Không đọc được các vấn đề về cài đặt.",
    codex:
      "Với mô hình của OpenAI, Codex đang trả lời thay Hermes cho Bot này. Helpovi không hỗ trợ cách này: khi đó Bot không dùng được bộ nhớ của mình và các công cụ của Helpovi.",
    codexLeave: "Dùng Hermes",
    codexLeaveFor: "Dùng Hermes cho {{name}}",
    codexLeft: "Từ câu trả lời tiếp theo, {{name}} sẽ dùng Hermes",
    codexFailed: "Không thay đổi được. Hãy thử lại.",
    error: "Lỗi",
    warning: "Cảnh báo",
    audit: "Kiểm tra bảo mật",
    auditRun: "Kiểm tra ngay",
    auditRunning: "Đang kiểm tra các gói phần mềm Hermes dùng…",
    auditNever: "Chưa kiểm tra lần nào",
    auditClean_one: "Không có lỗ hổng đã biết trong {{count}} gói phần mềm",
    auditClean_other: "Không có lỗ hổng đã biết trong {{count}} gói phần mềm",
    auditFound_one: "{{count}} lỗ hổng đã biết trong {{components}} gói phần mềm đã kiểm tra",
    auditFound_other: "{{count}} lỗ hổng đã biết trong {{components}} gói phần mềm đã kiểm tra",
    auditAt: "Đã kiểm tra: {{day}}, {{time}}",
    auditFailed: "Chưa kiểm tra xong. Hermes báo:",
    auditStartFailed: "Không bắt đầu kiểm tra được. Hãy thử lại.",
    auditPrivacy:
      "Hermes kiểm tra các gói phần mềm mà Hermes, các plugin và kết nối của Bot mặc định dùng trên máy tính này. Chỉ tên gói và phiên bản được gửi đến OSV.dev, một cơ sở dữ liệu lỗ hổng công khai.",
    fixedIn: "Đã sửa trong {{versions}}",
    noFix: "Chưa có phiên bản sửa lỗi",
    severity: {
      critical: "Nghiêm trọng",
      high: "Cao",
      moderate: "Trung bình",
      low: "Thấp",
      unknown: "Chưa đánh giá",
    },
  },
  problems: {
    what: {
      value: "Cài đặt “{{setting}}” có giá trị Hermes không dùng được: {{now}}.",
      hidden: "Cài đặt “{{setting}}” có giá trị Hermes không dùng được.",
      timezone:
        "Múi giờ của Bot này, “{{now}}”, không tồn tại nên đồng hồ và việc định kỳ của Bot dùng giờ máy chủ.",
      list: "Cài đặt “{{setting}}” chứa danh sách dưới dạng chữ thường nên Hermes bỏ qua: {{now}}",
      misplaced: "Cài đặt “{{setting}}” nằm ở chỗ Hermes không đọc.",
      twice: "Cài đặt “{{setting}}” xuất hiện hai lần và Hermes chỉ đọc một.",
      differs:
        "Cài đặt “{{setting}}” có hai giá trị khác nhau: {{next}}, mà mô hình của Bot này dùng, và {{now}}, mà Hermes không đọc.",
      servers: "Danh sách máy chủ mô hình Bot này dùng được có lỗi.",
      backup:
        "Mô hình dự phòng của Bot này chưa thiết lập đúng nên có thể không vào thay khi mô hình chính lỗi.",
      unreadable: "Không đọc được cài đặt của Bot này nên Bot có thể không trả lời.",
      other: "Trong cài đặt của Bot này có điều không ổn.",
    },
    repair: {
      usual: "“Khắc phục” đặt lại giá trị của chính Hermes: {{next}}.",
      cleared: "“Khắc phục” bỏ giá trị này, và Hermes chạy mà không cần giá trị đó.",
      timezone: "“Khắc phục” bỏ giá trị này, và Bot dùng múi giờ của máy chủ.",
      list: "“Khắc phục” chuyển chữ thành danh sách bên trong, và từ đó được tính: {{next}}",
      twice: "“Khắc phục” xóa mục Hermes không đọc. Không đổi gì khác.",
    },
    fix: "Khắc phục",
    fixFor: "Khắc phục cài đặt này của {{name}}",
    fixed: "Đã khắc phục cài đặt của {{name}}",
    stays: "Hermes vẫn thấy lỗi này trong cài đặt của {{name}}",
    fixFailed: "Không khắc phục được. Hãy thử lại.",
    undoFailed: "Không đưa lại được giá trị cũ. Hãy thử lại.",
    ask: "Để Bot khắc phục",
    askFor: "Để Bot khắc phục cài đặt này của {{name}}",
    mainOut:
      "Hiện không hỏi được Bot chính {{bot}}. Khắc phục kết nối của máy chủ với Hermes rồi thử lại.",
    details: "Chi tiết",
    message:
      "Hermes phát hiện một lỗi trong cài đặt của {{name}}. Hãy khắc phục: xem cài đặt trước, đổi bằng thao tác cài đặt để tôi hoàn tác được, rồi kiểm tra lỗi đã hết. Nếu bạn không được đổi, hoặc hai giá trị khác nhau mà bạn không biết cái nào đúng, đừng đổi gì và nói cho tôi bằng lời dễ hiểu cần làm gì. Hermes nói:",
  },
  logs: {
    title: "Nhật ký",
    intro:
      "Những dòng gần đây nhất, dòng mới nằm ở cuối. Nhật ký có thể chứa nội dung Bot đã đọc hoặc viết, nên chỉ bạn xem được.",
    source: "Nhật ký",
    bot: "Bot",
    level: "Mức độ",
    search: "Tìm kiếm",
    searchHint: "Chỉ hiện các dòng có những từ này.",
    refresh: "Tải lại",
    sources: {
      errors: "Lỗi",
      agent: "Việc của Bot",
      gateway: "Gateway",
      mcp: "Kết nối",
      update: "Cập nhật Hermes",
      server: "Máy chủ Helpovi",
    },
    levels: {
      all: "Tất cả",
      info: "Thông tin",
      warning: "Cảnh báo",
      error: "Lỗi",
    },
    lines: "Các dòng nhật ký",
    empty: "Không có dòng nào khớp.",
    noServerLog:
      "Máy chủ này không được cài đặt dưới dạng dịch vụ, nên nhật ký nằm ở nơi đã khởi động Helpovi.",
    failed: "Không đọc được nhật ký.",
  },
  server: {
    title: "Máy chủ",
    intro: "Hermes đang chạy thế nào trên máy tính này.",
    status: "Trạng thái",
    healthy: "Đang chạy tốt",
    degraded: "Cần chú ý",
    hermes: "Hermes",
    plugin: "Plugin Helpovi",
    pluginOff: "Chưa bật",
    pluginStopped:
      "Các tính năng của không gian làm việc bị ẩn cho đến khi plugin được bật. Trong đoạn chat, hãy nhờ {{name}} bật plugin helpovi trong Hermes.",
    background: "Nhắn tin và việc định kỳ",
    running: "Đang chạy",
    stopped: "Đã dừng",
    backgroundStopped:
      "Việc định kỳ và ứng dụng nhắn tin phải chờ đến khi phần này chạy lại. Hãy nhờ {{name}} khởi động trong đoạn chat.",
    storage: "Kho dữ liệu",
    storageOk: "Tốt",
    storageDegraded: "Cần chú ý",
    unknown: "Không rõ",
    apps: "Ứng dụng nhắn tin",
    appsCount: "Đã kết nối {{connected}} trên {{configured}}",
    memory: "RAM",
    disk: "Ổ đĩa",
    free: "Còn trống {{free}} trên {{total}}",
    memoryElevated: "RAM sắp hết. Bot có thể chạy chậm lại.",
    memoryCritical: "RAM gần như đã đầy. Hermes có thể dừng cho đến khi có thêm chỗ trống.",
    diskElevated: "Dung lượng ổ đĩa sắp hết.",
    diskCritical:
      "Ổ đĩa gần như đã đầy. Việc mới có thể không lưu được cho đến khi có thêm chỗ trống.",
    data: "Nơi Hermes lưu dữ liệu",
    dataLine:
      "Hermes giữ đoạn chat, bộ nhớ, việc định kỳ và bảng công việc của máy tính này ở đây.",
    update: "Cập nhật Hermes",
    checking: "Đang kiểm tra…",
    upToDate: "Đã là bản mới nhất",
    updateAvailable: "Đã có Hermes mới hơn",
    behind_one: "Còn thiếu {{count}} thay đổi so với bản mới nhất",
    behind_other: "Còn thiếu {{count}} thay đổi so với bản mới nhất",
    updateUnknown: "Hiện không kiểm tra được bản cập nhật.",
  },
  workspaces: {
    title: "Không gian làm việc khác trên máy chủ này",
    refresh: "Tải lại danh sách",
    loadFailed: "Không tải được danh sách không gian làm việc. Hãy thử tải lại.",
    empty: "Đây là không gian làm việc duy nhất trên máy chủ này.",
    name: "Tên không gian làm việc mới",
    hint: "Mỗi không gian làm việc có tài khoản, Bot và tệp riêng.",
    invalid: "Nhập tên từ 1 đến 80 ký tự.",
    create: "Tạo không gian làm việc",
    making:
      "Việc này có thể mất khoảng một phút, sau đó không gian sẽ tự mở. Nếu bạn rời trang này, quá trình thiết lập vẫn tiếp tục và bạn có thể mở không gian làm việc từ Cài đặt.",
    steps: {
      hermes: "Chỗ riêng trong Hermes",
      plugin: "Kết nối giữa Hermes và Helpovi",
      start: "Cơ sở dữ liệu và lần khởi động đầu tiên",
    },
    createFailed:
      "Chưa rõ không gian làm việc mới đã được tạo hay chưa. Hãy xem danh sách trước khi thử lại.",
    open: "Mở",
    openNamed: "Mở {{name}}",
    openFailed: "Không mở được không gian làm việc này. Hãy thử lại.",
    unavailable: "Hiện không dùng được. Tải lại danh sách để kiểm tra lại.",
  },
  machines: {
    title: "Máy tính chạy Hermes",
    primary: "Máy chủ này",
    unnamed: "Máy tính {{id}}",
    add: "Ghép nối máy tính khác",
    empty: "Chưa ghép nối máy tính nào.",
    refresh: "Tải lại danh sách máy tính",
    loadFailed: "Không tải được các máy tính của không gian làm việc này.",
    state: {
      online: "Trực tuyến",
      pending: "Đang chờ kiểm tra",
      offline: "Ngoại tuyến",
      paused: "Tạm dừng",
      unpaired: "Cần ghép nối",
    },
    pending:
      "Máy tính này chưa nhận việc cho đến khi Helpovi kiểm tra xong quy tắc, ngân sách, plugin và quyền truy cập tệp của không gian làm việc.",
    paused: "Kết nối lại để máy tính này truy cập được không gian làm việc.",
    unpaired: "Tạo mã ghép nối mới để kết nối lại máy tính này.",
    address: "Địa chỉ máy tính",
    version: "Phiên bản Hermes",
    identity: "ID bản cài đặt Hermes",
    seen: "Kết nối lần cuối",
    never: "Chưa lần nào",
    capabilities: "Tính năng có trên máy",
    pluginFailed: "Không kiểm tra được plugin Helpovi.",
    noModules: "Không có mô-đun nào",
    roster: "Danh sách Bot",
    busyInput: "Nhắn tin khi Bot đang làm việc",
    none: "Không có tính năng nào",
    name: "Tên máy tính",
    invalid:
      "Nhập từ 1 đến 64 ký tự, gồm chữ cái, chữ số, dấu cách, dấu chấm, dấu gạch dưới, dấu gạch nối và dấu ngoặc đơn.",
    create: "Lấy mã ghép nối",
    pairHelp:
      "Mở trình cài đặt ứng dụng đi kèm trên máy tính kia. Nhập địa chỉ HTTPS của không gian làm việc và mã dùng một lần này.",
    expires: "Mã hết hạn lúc {{time}} và biến mất khi bạn đóng cửa sổ này.",
    expired: "Mã đã hết hạn. Đóng cửa sổ này rồi lấy mã mới.",
    pairFailed: "Không lấy được mã. Hãy xem danh sách máy tính trước khi thử lại.",
    rename: "Đổi tên",
    save: "Lưu tên",
    test: "Kiểm tra kết nối",
    testing: "Đang kiểm tra kết nối…",
    testOk: "Máy tính đã phản hồi.",
    testFailed: "Không có phản hồi. Kiểm tra xem ứng dụng đi kèm có đang chạy không rồi thử lại.",
    disconnect: "Tạm dừng kết nối",
    reconnect: "Kết nối lại",
    rotate: "Thay khóa ghép nối",
    recoveryId: "ID máy tính để khôi phục từ bản sao lưu",
    rotateWarning:
      "Khóa hiện tại sẽ hết hiệu lực ngay khi bạn tạo mã. Máy tính này phải ghép nối lại mới kết nối được.",
    revoke: "Thu hồi quyền truy cập",
    revokeWarning:
      "Máy tính này sẽ mất hẳn quyền truy cập không gian làm việc. Bạn sẽ không hoàn tác được. Dữ liệu trên máy tính đó vẫn còn nguyên.",
    saving: "Đang lưu thay đổi…",
    failed:
      "Chưa rõ thay đổi đã được lưu hay chưa. Hãy tải lại danh sách máy tính trước khi thử lại.",
  },
  maintenanceRisk:
    "Việc bảo trì có thể làm gián đoạn cả {{names}}. Hãy kết nối lại các máy tính ngoại tuyến và cập nhật hoặc khắc phục cùng lúc trên những máy dùng chung Hermes.",
  unknownMachine: "máy tính không xác định",
  updates: {
    title: "Cập nhật Helpovi",
    notSetUp: "Phiên bản này chưa có tính năng tự động cập nhật nên không tự tìm phiên bản mới.",
    neverChecked: "Chưa kiểm tra lần nào",
    checked: "Đang dùng bản mới nhất. Kiểm tra lần cuối lúc {{time}}.",
    checkedWaiting: "Kiểm tra lần cuối lúc {{time}}",
    check: "Kiểm tra ngay",
    checking: "Đang kiểm tra…",
    checkFailed: "Không kiểm tra được. Hãy thử lại.",
    loadFailed: "Không tải được thông tin cập nhật Helpovi.",
    problem: {
      unreachable:
        "Lần kiểm tra gần nhất không nhận được phản hồi. Helpovi sẽ thử lại trong khoảng một giờ tới.",
      refused:
        "Lần kiểm tra gần nhất tìm thấy nội dung không có chữ ký của nhà phát triển Helpovi. Nội dung đó không được sử dụng và phiên bản này vẫn chạy bình thường.",
      tooNew:
        "Có phiên bản mới mà phiên bản này không đọc được. Hãy chạy lệnh helpovi update trên máy chủ hoặc cài đặt ứng dụng máy tính mới nhất.",
      older:
        "Lần kiểm tra gần nhất tìm thấy một phiên bản cũ hơn phiên bản đã thấy trước đó. Phiên bản cũ này không được sử dụng.",
    },
    quiet: {
      unreached:
        "Đã hai tuần Helpovi không kết nối được với địa chỉ cập nhật nên có thể đang thiếu bản cập nhật bảo mật. Hãy kiểm tra kết nối internet của máy chủ.",
      old: "Đã nhiều tháng Helpovi không thấy gì mới. Nếu bạn biết có phiên bản mới hơn, có thể máy chủ này không nhận được bản đó.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Bản cập nhật bảo mật khẩn cấp",
      security: "Bản cập nhật bảo mật",
      ordinary: "Phiên bản mới",
    },
    when: "Tự cài đặt khi các Bot làm xong việc đang dở, sớm nhất {{from}} và muộn nhất {{latest}}.",
    whenQuiet:
      "Tự cài đặt khi không có ai dùng Helpovi và các Bot làm xong việc đang dở, sớm nhất {{from}} và muộn nhất {{latest}}.",
    postponed: "Đã hoãn đến {{from}}. Sau đó bản này sẽ tự cài đặt, muộn nhất {{latest}}.",
    hold: {
      hermes:
        "Bản này cần Hermes {{hermes}} trở lên. Hãy cập nhật Hermes ở bên dưới trước. Cập nhật Hermes thì không hoàn tác được nên Helpovi không tự làm bước này.",
      shared:
        "Một Helpovi khác trên máy tính này dùng chung Hermes nên bản này không tự cài đặt. Hãy chọn lúc thuận tiện rồi cài đặt ở đây.",
      off: "Tính năng tự động cài đặt đang tắt nên bản này đang chờ bạn.",
      takenBack: "Có người đã quay lại phiên bản trước nên bản này không tự cài đặt.",
      failed: "Đã nhiều lần không cài đặt được nên Helpovi không tự thử lại bản này.",
    },
    way: {
      container:
        "Helpovi này chạy từ image Docker. Trước khi cập nhật, hãy sao lưu rồi tải về hoặc sao chép lên kho lưu trữ S3. Sau đó cập nhật image ở nơi bạn lưu trữ.",
      noService:
        "Máy chủ này không có dịch vụ nền nên không tự khởi động lại được. Để có phiên bản mới, hãy chạy lệnh helpovi update trên máy chủ.",
      development: "Đây là bản dành cho phát triển. Phiên bản mới đi kèm với mã nguồn.",
      workspace:
        "Không gian làm việc đầu tiên trên máy chủ này phụ trách cập nhật cho tất cả. Mở phần cài đặt của không gian đó để xem.",
    },
    backUpFirst: "Đến Sao lưu",
    notes: "Có gì thay đổi",
    install: "Cài đặt ngay",
    postpone: "Hoãn một ngày",
    installHint:
      "Helpovi sẽ tạm ngừng khoảng một, hai phút trong lúc cài đặt. Các Bot vẫn làm việc bình thường.",
    failedAction: "Không thực hiện được. Trang này đang hiện tình trạng mới nhất.",
    running: {
      starting: "Đang cài đặt Helpovi {{version}}. Đang chuẩn bị…",
      downloading: "Đang cài đặt Helpovi {{version}}. Đang tải xuống…",
      checking: "Đang cài đặt Helpovi {{version}}. Đang kiểm tra tệp đã tải xuống…",
      installing: "Đang cài đặt Helpovi {{version}}. Helpovi sẽ tạm ngừng khoảng một, hai phút…",
    },
    lastDone: "Đã cài đặt Helpovi {{version}} lúc {{time}}.",
    lastFailed: "Không cài đặt được Helpovi {{version}} lúc {{time}}. {{why}}",
    why: {
      busy: "Khi đó đang có một lần sao lưu hoặc thay đổi khác. Helpovi sẽ thử lại.",
      download: "Quá trình tải xuống chưa hoàn tất.",
      refused: "Tệp tải xuống không phải là phiên bản có chữ ký nên không được sử dụng.",
      hermes: "Hermes cũ hơn phiên bản cần có.",
      update: "Phiên bản trước vẫn đang chạy.",
      interrupted: "Quá trình cài đặt bị gián đoạn, phiên bản trước vẫn đang chạy.",
    },
    automatic: "Tự động cài đặt bản cập nhật",
    automaticHint:
      "Helpovi chuẩn bị sẵn phiên bản mới trong nền và chuyển sang khi không có ai dùng. Bạn sẽ nhận tin nhắn trước và sau mỗi bản cập nhật bảo mật.",
    automaticFailed: "Không thay đổi được mục này. Hãy thử lại.",
    tell: {
      willTitle: "Helpovi {{version}} sửa một lỗi bảo mật",
      willBody:
        "Bản này tự cài đặt khi các Bot làm xong việc đang dở, sớm nhất {{from}} và muộn nhất {{latest}}. Bạn có thể hoãn trong Cài đặt > Máy chủ.\n\n{{notes}}",
      newTitle: "Đã có Helpovi {{version}}",
      newBody: "Khi nào tiện, hãy vào Cài đặt > Máy chủ để cài đặt.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} sửa một lỗi bảo mật và đang chờ bạn",
      needs: {
        hermes:
          "Bản này cần Hermes {{hermes}} trở lên. Cập nhật Hermes thì không hoàn tác được. Hãy vào Cài đặt > Máy chủ, cập nhật Hermes trước rồi cài đặt Helpovi.",
        shared:
          "Một Helpovi khác trên máy tính này dùng chung Hermes nên bản này không tự cài đặt. Hãy chọn lúc thuận tiện rồi vào Cài đặt > Máy chủ để cài đặt.",
        off: "Tính năng tự động cài đặt đang tắt. Hãy vào Cài đặt > Máy chủ để cài đặt bản này.",
        container:
          "Helpovi này chạy từ image Docker. Trước hết hãy sao lưu trong Cài đặt > Sao lưu và tải về. Sau đó cập nhật image ở nơi bạn lưu trữ.",
        noService: "Để cài đặt, hãy chạy lệnh helpovi update trên máy chủ.",
      },
      doneTitle: "Đã cài đặt Helpovi {{version}}",
      doneBody: "Bản này thay cho phiên bản {{from}}. Mọi thứ đã chạy lại.",
      failedTitle: "Không cài đặt được Helpovi {{version}}",
      failedBody:
        "Phiên bản {{from}} vẫn đang chạy và Helpovi sẽ không tự thử lại. Xem chuyện gì đã xảy ra trong Cài đặt > Máy chủ.",
      failedAgain:
        "Phiên bản {{from}} vẫn đang chạy. Helpovi sẽ tự thử lại. Xem chuyện gì đã xảy ra trong Cài đặt > Máy chủ.",
      quietTitle: "Helpovi có thể đang thiếu bản cập nhật",
      quietBody:
        "Đã lâu máy chủ này không nhận được thông tin cập nhật mới. Xem lý do trong Cài đặt > Máy chủ.",
    },
  },
  hermesCheck: {
    works: "Đã kiểm tra: tin nhắn và việc định kỳ hoạt động",
    chats: "Đã kiểm tra: việc định kỳ chạy được, tin nhắn thì không",
    routines: "Đã kiểm tra: tin nhắn hoạt động, việc định kỳ thì không",
    chatsAndRoutines: "Đã kiểm tra: tin nhắn và việc định kỳ không hoạt động",
    waiting: "Sắp thử một tin nhắn và một việc định kỳ",
    running: "Đang thử một tin nhắn và một việc định kỳ…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, kiểm tra lúc: {{when}}",
    messageSaid: "Hermes báo về tin nhắn: {{reason}}",
    routineSaid: "Hermes báo về việc định kỳ: {{reason}}",
    next: "Những việc bị chặn vì lỗi này đang chờ. Bạn có thể kiểm tra lại trong Dành cho bạn.",
    cost: "Sau mỗi lần cập nhật Hermes, Bot chính nhận một tin nhắn ngắn và chạy một việc định kỳ không gửi gì đi. Mỗi việc tốn một lượt trả lời nhỏ.",
  },
  hermesUpdate: {
    start: "Cập nhật",
    startUntested: "Vẫn cập nhật",
    untested: "Đã có Hermes {{version}}, chưa được thử với Helpovi này",
    untestedAny: "Đã có Hermes mới hơn, chưa được thử với Helpovi này",
    untestedHint:
      "Phiên bản đã thử sẽ đến cùng một bản cập nhật Helpovi. Nếu cập nhật Hermes ngay, một số phần của Helpovi có thể ngừng hoạt động, và Helpovi không đưa Hermes về bản cũ được.",
    ahead: "Hermes {{version}} mới hơn bản đã thử với Helpovi này",
    aheadFine:
      "Mọi thứ Helpovi cần ở Hermes vẫn còn đủ. Nếu Hermes thay đổi cách hoạt động, thay đổi đó không hiện ở đây.",
    aheadUnknown: "Helpovi chưa kiểm tra được Hermes có còn đủ những gì Helpovi cần không.",
    aheadAffected:
      "Các phần sau có thể không hoạt động cho đến khi Helpovi được cập nhật: {{parts}}. Hermes không còn cung cấp một thứ mà chúng cần.",
    part: {
      connection: "kết nối với Hermes",
      plugin: "plugin của Helpovi trong Hermes",
      chat: "đoạn chat",
      bots: "Bot",
      groups: "nhóm",
      models: "mô hình và tài khoản",
      connections: "kết nối",
      passwords: "mật khẩu và khóa",
      abilities: "khả năng",
      tasks: "công việc",
      routines: "việc định kỳ",
      memory: "bộ nhớ",
      files: "tệp",
      messaging: "ứng dụng nhắn tin",
      computer: "máy tính của Bot",
      voice: "giọng nói",
      apps: "ứng dụng",
      settings: "cài đặt máy chủ",
    },
    starting: "Đang bắt đầu cập nhật…",
    waiting: "Đang chờ {{names}} làm xong việc. Trước lúc đó Hermes không thay đổi gì.",
    waitingAnyone: "Đang chờ các việc đang chạy kết thúc. Trước lúc đó Hermes không thay đổi gì.",
    waitLeft_one:
      "Nếu việc kéo dài hơn {{count}} phút, quá trình cập nhật sẽ dừng mà không thay đổi gì.",
    waitLeft_other:
      "Nếu việc kéo dài hơn {{count}} phút, quá trình cập nhật sẽ dừng mà không thay đổi gì.",
    stopWork: "Dừng việc và cập nhật ngay",
    cancel: "Hủy cập nhật",
    cancelling: "Đang hủy cập nhật…",
    updating: "Đang cập nhật Hermes…",
    fitting: "Đã cập nhật Hermes. Helpovi đang chuẩn bị để dùng bản mới…",
    steps: "Các bước của Hermes",
    passed: "Lựa chọn này không còn nữa.",
    restarting: "Đã cài đặt Hermes mới. Helpovi đang khởi động lại để dùng bản này…",
    restartingVersion: "Đã cài đặt Hermes {{version}}. Helpovi đang khởi động lại để dùng bản này…",
    done: "Hermes mới đã sẵn sàng và các Bot đã hoạt động trở lại.",
    doneVersion: "Hermes {{version}} đã sẵn sàng và các Bot đã hoạt động trở lại.",
    note: "Hermes còn một việc cần bạn làm:",
    notReached:
      "Đã cập nhật Hermes nhưng Helpovi chưa kết nối được. Hãy khắc phục kết nối để dùng lại.",
    failed: "Chưa cập nhật xong. Nếu có Bot không trả lời, hãy khắc phục kết nối.",
    refused: "Hermes không bắt đầu cập nhật.",
    lost: "Helpovi không theo dõi được quá trình cập nhật nữa. Hãy kiểm tra lại sau giây lát, và khắc phục kết nối nếu có Bot không trả lời.",
    cancelled: "Đã hủy cập nhật. Không có gì thay đổi.",
    notInstalled:
      "Máy chủ này không chạy từ bản cài đặt mà Helpovi cập nhật được, nên hãy cập nhật Hermes ở nơi đã cài đặt.",
    elsewhere:
      "Hermes này được cập nhật cùng nền tảng đang chạy, ví dụ image của container, chứ không phải từ đây.",
    hermesSays: "Hermes báo gì",
  },
  whatsNew: {
    title: "Có gì mới",
    heading: "Có gì mới trong Helpovi {{version}}",
    intro: "Helpovi đã được cập nhật. Đây là những điểm mới.",
    row: "Có gì mới",
    rowHint: "Điểm mới trong phiên bản Helpovi này",
    done: "Đã hiểu",
    open: "Mở",
    notes: {
      restingFaces: {
        title: "Điện thoại của bạn đỡ phải làm việc",
        body: "Gương mặt của Bot giờ nghỉ khi không có gì diễn ra, nên ứng dụng điện thoại làm việc ít hơn trong lúc mở cuộc trò chuyện.",
      },
      appLockTime: {
        title: "Chọn lúc ứng dụng điện thoại tự khóa",
        body: "Khi bật khóa ứng dụng, xem nhanh một ứng dụng khác không còn khiến bạn phải xác nhận danh tính. Bạn chọn mình có thể rời đi bao lâu.",
      },
      accessAtHome: {
        title: "Thay đổi truy cập từ xa an toàn hơn",
        body: "Giờ chỉ thay đổi được trên máy tính đang chạy Helpovi, nên không ai lỡ tay ngắt kết nối điện thoại của chính mình.",
      },
      quietUpdates: {
        title: "Bản cập nhật tự cài đặt",
        body: "Giờ đây phiên bản mới được cài đặt khi không có ai dùng Helpovi và không Bot nào làm việc, bạn không phải làm gì. Chủ sở hữu có thể tắt tính năng này.",
      },
      worksLocally: {
        title: "Không gián đoạn trên máy tính của Helpovi",
        body: "Ứng dụng máy tính ở đó không còn cần kết nối bên ngoài. Trong trình duyệt ở đó, bạn cũng mở được cùng trang mà không cần kết nối này, chỉ với một lần nhấn.",
      },
      everyDevice: {
        title: "Thông báo đến mọi thiết bị của bạn",
        body: "Điện thoại, trình duyệt và ứng dụng máy tính giờ cùng nhận một tin. Thông báo nào chưa gửi được sẽ được gửi lại.",
      },
      findSettings: {
        title: "Tìm được mọi cài đặt",
        body: "Cài đặt được chia thành ba nhóm, và ô tìm kiếm phía trên mở đúng chỗ của mục bạn cần.",
      },
      keptForms: {
        title: "Nội dung viết dở vẫn còn",
        body: "Đóng công việc mới, việc định kỳ hoặc bình luận khi đang viết dở, nội dung vẫn còn đó khi bạn quay lại, miễn là ứng dụng vẫn mở.",
      },
      openSource: {
        title: "Helpovi là mã nguồn mở",
        body: "Giấy phép giờ là Apache 2.0, nên bạn được dùng, sửa đổi và chia sẻ Helpovi, kể cả cho việc kinh doanh.",
      },
      remoteBack: {
        title: "Truy cập từ xa tự hoạt động trở lại",
        body: "Nếu kết nối giúp mở Helpovi từ nơi khác bị dừng, kết nối sẽ tự chạy lại. Việc khắc phục cũng khôi phục kết nối này.",
      },
      assistantsDoAll: {
        title: "Trợ lý AI của bạn làm được mọi việc bạn làm được",
        body: "ChatGPT, Claude và các trợ lý khác mà bạn kết nối giờ đã biết cách làm việc ở đây và làm được những gì bạn làm được, kể cả với tệp và cài đặt.",
      },
      loginsFile: {
        title: "Thêm nhiều thông tin đăng nhập cùng lúc",
        body: "Xuất mật khẩu từ trình duyệt rồi chọn tệp đó trên trang Mật khẩu của Bot. Bạn chọn Bot được dùng thông tin đăng nhập nào.",
      },
      fasterChat: {
        title: "Chat nhanh hơn",
        body: "Trả lời câu hỏi của Bot bằng số, gọi lại các tin nhắn trước bằng phím mũi tên lên và nhắn “dừng” để kết thúc câu trả lời.",
      },
      lastDay: {
        title: "Việc định kỳ có thể tự kết thúc",
        body: "Đặt ngày cuối cùng cho một việc định kỳ, sau ngày đó việc sẽ không chạy nữa.",
      },
      safeReturn: {
        title: "Dùng được bản sao lưu cũ, quay lại phiên bản trước an toàn hơn",
        body: "Helpovi giờ khôi phục được cả bản sao lưu do phiên bản cũ hơn tạo. Khi quay lại phiên bản trước, dữ liệu đã lưu cũng có thể được đưa trở lại.",
      },
      updateReady: {
        title: "Bản cập nhật được chuẩn bị sẵn trong nền",
        body: "Từ lần cập nhật tới, Helpovi tải xuống và kiểm tra phiên bản mới trước khi bạn cài đặt, nên bạn đỡ phải chờ.",
      },
      ownModel: {
        title: "Bot chính giữ mô hình riêng",
        body: "Khi bạn chọn mô hình cho Bot chính, Bot chính giữ nguyên mô hình đó, kể cả khi bạn đổi mô hình mặc định của các Bot khác.",
      },
      saferConnections: {
        title: "Đã khắc phục một lỗ hổng bảo mật",
        body: "Trước đây, ai đó trên internet có khả năng làm Helpovi ngừng hoạt động. Phiên bản này đã vá lỗ hổng đó, bạn không cần làm gì.",
      },
      oneYes: {
        title: "Đồng ý một lần cho mọi việc",
        body: "Khi không gian làm việc được cấp toàn quyền, Bot gửi tin nhắn, sửa bản ghi và mua trong hạn mức mà không hỏi lại. Bạn chỉ cấp một lần trong Chính sách vận hành.",
      },
      findsAndSettles: {
        title: "Bot chính xử lý những gì tìm thấy",
        body: "Với toàn quyền, Bot chính xem qua các tài khoản đã kết nối ba lần mỗi ngày, giải quyết việc cần làm và báo cho bạn trong đoạn chat.",
      },
      untilDone: {
        title: "Bot làm đến khi xong việc",
        body: "Với việc nhiều bước, Bot tự làm tiếp cho đến khi xong hết. Bạn không còn phải viết “làm tiếp đi”.",
      },
      wholeLists: {
        title: "Danh sách dài trong một lượt",
        body: "Bot có thể trả lời, sửa hoặc viết nội dung cho từng dòng của một danh sách dài, và không dòng nào bị làm hai lần.",
      },
      outsideAssistants: {
        title: "Dùng Helpovi từ ChatGPT hoặc Claude",
        body: "Kết nối trợ lý AI bạn đang dùng. Trợ lý làm việc ở đây với quyền của bạn, và bạn có thể ngắt kết nối bất cứ lúc nào.",
      },
      freshChat: {
        title: "Bắt đầu lại đoạn chat",
        body: "Viết /new để bỏ lại các tin nhắn cũ. Bạn vẫn đọc được các tin nhắn đó, còn Bot giữ nguyên bộ nhớ, quy tắc và kỹ năng.",
      },
      workspaceComputers: {
        title: "Bot chỉ làm việc trên máy tính của không gian làm việc",
        body: "Bot được dùng toàn bộ những máy tính đang chạy Helpovi, và không bao giờ làm việc trên điện thoại hay máy tính riêng của bạn. Bạn dùng các thiết bị đó để nhắn và xem kết quả.",
      },
      mainBotEquips: {
        title: "Bot chính trang bị cho các Bot khác",
        body: "Bot chính cấp công cụ và quyền cần cho công việc mà không hỏi bạn, rồi báo lại sau. Muốn tự quyết định, hãy hạ mức tự quyết trên trang của Bot chính.",
      },
      botPlugins: {
        title: "Tìm plugin cho các Bot",
        body: "Xem công cụ mới trên một trang và cấp cho mọi Bot hoặc chỉ những Bot bạn chọn.",
      },
      routineSkill: {
        title: "Việc định kỳ làm theo các bước đã ghi",
        body: "Bot có thể ghi lại cách làm và cách kiểm tra việc lặp lại. Mỗi lần chạy làm theo đó và kết quả được đối chiếu với đó.",
      },
      workAsApp: {
        title: "Ứng dụng cho việc kéo dài",
        body: "Với đơn hàng, sản phẩm hay khách hàng phải theo dõi nhiều tuần, Bot có thể tạo một ứng dụng lưu lịch sử. Lúc đầu chỉ bạn thấy.",
      },
      betterWay: {
        title: "Bot nhận ra khi đang loanh quanh",
        body: "Khi làm việc dài, Bot dừng lại tự hỏi có cách nào tốt hơn không.",
      },
      shorterRules: {
        title: "Quy tắc luôn ngắn gọn",
        body: "Khi bật bộ nhớ, ban đêm Bot bộ nhớ viết gọn lại các quy tắc chung. Nhật ký thay đổi giữ mọi bản cũ.",
      },
      newName: {
        title: "Novogent nay là Helpovi",
        body: "Chỉ tên thay đổi. Bot, đoạn chat, tệp và cài đặt của bạn vẫn như cũ. Trên điện thoại, hãy cài ứng dụng Helpovi và đăng nhập lại.",
      },
      botsAfterRestart: {
        title: "Bot trở lại sau khi khởi động lại",
        body: "Trước đây, khởi động lại hoặc cập nhật hệ thống máy tính có thể khiến không liên lạc được Bot nào. Giờ Bot của bạn vẫn giữ kết nối.",
      },
      nextStep: {
        title: "Mục tiêu bị chậm được tìm bước tiếp theo",
        body: "Bot phụ trách mục tiêu sẽ tìm việc giúp mục tiêu tiến triển, hoặc hỏi bạn. Bạn có thể tự nhận mục tiêu bất cứ lúc nào.",
      },
      secondLook: {
        title: "Việc quan trọng được xem lại lần nữa",
        body: "Trước khi công việc hoàn thành, một Bot khác kiểm tra số liệu dùng để ra quyết định và thư gửi ra ngoài công ty. Bạn có thể bỏ bước kiểm tra cho một công việc.",
      },
      leftToBot: {
        title: "Khỏi trả lời mãi một câu hỏi",
        body: "Sau năm lần đồng ý ngay với cùng một loại câu hỏi, Dành cho bạn sẽ đề nghị để Bot tự lo trong 90 ngày.",
      },
      undoInChat: {
        title: "Hoàn tác thay đổi tệp ngay trong đoạn chat",
        body: "Nút Hoàn tác giờ nằm cạnh câu trả lời đã thay đổi tệp hoặc trang.",
      },
      asksLess: {
        title: "Xem Bot có hỏi bạn ít hơn không",
        body: "Theo từng tuần, xem Bot đã hỏi bao nhiêu câu và bao nhiêu việc bị trả lại.",
      },
      phoneCatchesUp: {
        title: "Ứng dụng điện thoại làm được nhiều hơn",
        body: "Ngay trên điện thoại: lên lịch cho thẻ, khởi chạy việc định kỳ theo sự kiện, quản lý thành viên, thư và bộ nhớ, bình luận trên tệp.",
      },
      ownersRead: {
        title: "Chủ sở hữu đọc được mọi đoạn chat",
        body: "Chủ sở hữu có thể mở những gì mọi người viết với Bot và trong nhóm, nhưng chỉ đọc. Thành viên vẫn chỉ thấy đoạn chat của mình và đoạn chat được chia sẻ.",
      },
      quietTopics: {
        title: "Chủ đề im ắng tự cất đi",
        body: "Chủ đề không ai viết trong 30 ngày được chuyển vào kho lưu trữ. Chủ đề đã ghim và chủ đề còn việc đang mở thì giữ lại. Viết vào chủ đề đã lưu trữ là chủ đề trở lại.",
      },
      botMail: {
        title: "Chuyển tiếp email cho Bot",
        body: "Chủ sở hữu kết nối hộp thư với Bot trên trang của Bot. Sau đó chuyển tiếp những gì Bot cần làm. Xác nhận một lần các địa chỉ bạn dùng để gửi.",
      },
      meetingNotes: {
        title: "Để Bot ghi chú cuộc gọi",
        body: "Cử Bot vào cuộc gọi Google Meet từ trang của Bot. Sau đó bạn đọc tóm tắt, các quyết định và đưa công việc lên bảng.",
      },
      fileVersions: {
        title: "Quay về tệp trước đó",
        body: "Khi Bot giao lại một tệp, các phiên bản trước vẫn còn. Mở tệp để so sánh hoặc khôi phục một bản.",
      },
      mailStyle: {
        title: "Bot viết email theo cách của bạn",
        body: "Chọn email bạn đã gửi, Bot sẽ học cách bạn chào, trả lời và kết thư. Bạn quyết định phần nào được giữ.",
      },
      nameThings: {
        title: "Chỉ đến chủ đề, công việc hay tệp bằng @",
        body: "Nhập @ trong đoạn chat của Bot và chọn điều bạn muốn nói. Bot sẽ đọc đúng mục đó.",
      },
      decideAlone: {
        title: "Chọn mức Bot tự quyết",
        body: "Đặt Có hướng dẫn, Tiêu chuẩn hoặc Độc lập cho cả công ty, một đội hoặc một Bot. Tin của Bot ở chế độ Có hướng dẫn gửi người bên ngoài sẽ chờ bạn dạng bản nháp.",
      },
      sendsOutside: {
        title: "Bot giờ gửi cho người bên ngoài",
        body: "Khi có người trong công ty đứng sau công việc, tin của Bot được gửi đi và ghi trong Quyết định. Công việc do tin nhắn từ bên ngoài khởi động vẫn chờ dạng bản nháp. Chủ sở hữu có thể giữ lại mọi tin trong Chính sách vận hành.",
      },
      peopleRights: {
        title: "Cấp cho mọi người đúng những gì họ cần",
        body: "Chủ sở hữu vào được mọi Bot. Thành viên có thể được cho phép tạo Bot, dùng thư mục làm việc, đặt ngân sách hoặc mời người, từng quyền một.",
      },
      freshData: {
        title: "Dữ liệu cũ không còn bị bỏ sót",
        body: "Liệt kê dữ liệu công ty dựa vào, Bot giữ dữ liệu và được cũ đến mức nào. Khi quá cũ, Bot đó được giao việc làm mới.",
      },
      routineChecked: {
        title: "Bot kiểm tra được kết quả việc định kỳ",
        body: "Chọn một Bot đọc mọi kết quả của việc định kỳ và yêu cầu sửa. Sau hai lần sửa, con người quyết định. Việc định kỳ thất bại được giao cho Bot cấp trên.",
      },
      signInCode: {
        title: "Thêm mã sau mật khẩu",
        body: "Thêm ứng dụng xác thực trong Đăng nhập và bảo mật. Khi đó đăng nhập bằng mật khẩu cũng hỏi mã.",
      },
      ownLayout: {
        title: "Sắp xếp đoạn chat theo ý bạn",
        body: "Ẩn hai thanh bên, ghim đoạn chat lên đầu danh sách và chọn độ rộng tin nhắn. Các thiết bị khác cũng theo.",
      },
      menuBarPanel: {
        title: "Bot trên thanh menu của Mac",
        body: "Biểu tượng ứng dụng máy tính trên thanh menu mở một khung với các không gian làm việc, Bot và đoạn chat nhanh.",
      },
      makingBot: {
        title: "Theo dõi Bot mới được chuẩn bị",
        body: "Khi Hermes thiết lập một Bot mới, trang của Bot hiện từng bước vừa hoàn tất. Bạn cứ rời đi, Bot vẫn được tạo.",
      },
      languageLook: {
        title: "Đúng ngôn ngữ và giao diện ngay từ đầu",
        body: "Người mới sẽ chọn ngôn ngữ và giao diện trước tiên. Ngôn ngữ ban đầu là của thiết bị, nếu chưa có thì là tiếng Anh.",
      },
      securityUpdates: {
        title: "Bản cập nhật bảo mật tự cài đặt",
        body: "Helpovi giờ tự cài đặt bản cập nhật bảo mật và báo cho chủ sở hữu. Ở nơi không tự cài đặt được, chẳng hạn trong Docker, chủ sở hữu sẽ thấy thông báo cho biết cần làm gì. Chủ sở hữu có thể tắt tính năng này trong Cài đặt > Máy chủ.",
      },
      botsCall: {
        title: "Bot có thể gọi cho bạn",
        body: "Bot gọi cho bạn ngay trong Helpovi khi bạn đã yêu cầu hoặc khi có chuyện quan trọng. Bạn chọn Bot nào được gọi và gọi vào lúc nào.",
      },
      setupInChat: {
        title: "Thiết lập bằng cách chat với Bot",
        body: "Bot chính hướng dẫn chủ sở hữu thiết lập ngay trong đoạn chat và tự làm phần lớn các bước sau khi chủ sở hữu đồng ý.",
      },
      designedCards: {
        title: "Thẻ của Bot đẹp hơn",
        body: "Những gì Bot vẽ trong câu trả lời giờ nằm trên một thẻ có lề thoáng, với phông chữ và biểu tượng riêng. Bot bắt đầu từ mười lăm thiết kế hoàn chỉnh, và được báo khi chữ khó đọc hoặc tràn ra ngoài thẻ.",
      },
      cardsEverywhere: {
        title: "Thẻ do Bot vẽ hiện ra ngay",
        body: "Thẻ do Bot vẽ không còn phải chờ phông chữ hay kiểu dáng từ trang web khác, và vẫn hiện khi bạn mở Helpovi ở địa chỉ không có https.",
      },
      repliesStay: {
        title: "Câu trả lời nằm yên tại chỗ",
        body: "Câu trả lời, hay trang bạn mở toàn màn hình từ đó, không còn bị đóng hoặc biến mất trong chốc lát khi Bot bắt đầu ngay câu trả lời tiếp theo.",
      },
      onAMac: {
        title: "Đã thử trên máy Mac",
        body: "Helpovi đã chạy thử trên máy Mac dùng chip Apple: ứng dụng máy tính, máy chủ chạy nền, các bản cập nhật và Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Kéo để tải lại trên điện thoại",
        body: "Trong ứng dụng đã thêm vào màn hình chính của điện thoại, kéo từ đầu trang xuống để tải lại trang với phiên bản mới nhất.",
      },
      pagesAfterUpdate: {
        title: "Trang vẫn mở được sau khi cập nhật",
        body: "Trang để mở từ trước khi cập nhật sẽ tự tải phiên bản mới thay vì dừng lại ở một lỗi.",
      },
      memoryCap: {
        title: "Bộ nhớ dùng được với nhiều mô hình hơn",
        body: "Bộ nhớ giờ hỏi mỗi mô hình theo đúng cách mô hình đó cần, nên những mô hình như DeepSeek cũng rút ra được điều đáng nhớ từ cuộc trò chuyện.",
      },
      notePlaces: {
        title: "Thông báo mở đúng chỗ",
        body: "Thông báo về câu trả lời của Bot mở đoạn chat ngay tại câu đó, cả trong ứng dụng đã thêm vào màn hình chính của điện thoại. Thông báo xin bạn tiếp quản máy tính mở đúng yêu cầu đó.",
      },
      memoryFormat: {
        title: "Bộ nhớ học được với nhiều mô hình hơn",
        body: "Mô hình không nhận định dạng trả lời mà bộ nhớ cần giờ sẽ trả lời không theo định dạng đó, nhờ vậy bộ nhớ vẫn giữ được những điều học từ cuộc trò chuyện.",
      },
      liveChat: {
        title: "Theo dõi câu trả lời khi đang viết",
        body: "Câu trả lời hiện dần khi Bot viết, cả trên điện thoại. Tin nhắn đã sửa hiện ngay, và bạn sao chép được nội dung các bước của Bot.",
      },
      pauseAll: {
        title: "Tạm dừng tất cả",
        body: "Một công tắc giữ mọi Bot lại: việc định kỳ và lượt mới phải chờ đến khi có người cho tiếp tục, còn việc đang chạy vẫn được làm xong.",
      },
      forYou: {
        title: "Trang Dành cho bạn giờ là một danh sách",
        body: "Những việc đang chờ bạn nằm trong một danh sách, mới nhất ở trên. Mỗi việc mở ra ngay bên cạnh để bạn trả lời, và hoàn tác được.",
      },
      views: {
        title: "Chế độ xem cho dữ liệu của Bot",
        body: "Bot dùng lại được chế độ xem đã lưu để trình bày kết quả trong câu trả lời. Mở Chế độ xem để xem hoặc xóa các chế độ xem trong không gian làm việc.",
      },
      calls: {
        title: "Cuộc gọi nghe bạn theo thời gian thực",
        body: "Bot nghe ngay khi bạn đang nói, trả lời bằng ngôn ngữ của bạn và cất tiếng ngay, không đợi tạo xong toàn bộ âm thanh.",
      },
      planBudget: {
        title: "Gói còn lại bao nhiêu",
        body: "Với Bot dùng gói đăng ký, trang Ngân sách cho biết gói đó còn lại bao nhiêu.",
      },
      restoreBackup: {
        title: "Khôi phục bản sao lưu ngay trong ứng dụng",
        body: "Bạn hoặc một Bot có thể khôi phục không gian làm việc từ bản sao lưu ở trang Sao lưu.",
      },
      usageHistory: {
        title: "Lịch sử sử dụng",
        body: "Chi phí và số token các Bot đã dùng, theo từng dịch vụ, mô hình và Bot, trong 7, 30 hoặc 90 ngày.",
      },
      pageLinks: {
        title: "Liên kết đến đúng trang",
        body: "Khi Bot chỉ cho bạn một cài đặt, liên kết sẽ mở trang đó ngay trong ứng dụng, và hiện thành thẻ khi đứng một mình.",
      },
      reviews: {
        title: "Xem xét từng lựa chọn của Bot",
        body: "Duyệt, yêu cầu sửa kèm ghi chú hoặc bỏ qua từng lựa chọn Bot nhờ bạn xem xét, rồi gửi tất cả cùng lúc.",
      },
      tasksLine: {
        title: "Công việc đang mở của Bot ở ngay trên đoạn chat",
        body: "Một dòng phía trên ô nhập tin nhắn liệt kê những việc Bot còn phải làm, và bạn mở từng việc từ đó.",
      },
      learning: {
        title: "Chọn cách Bot học",
        body: "Ở trang bộ nhớ của Bot, bật hoặc tắt việc tự học, hoặc để Bot hỏi trước khi nhớ điều gì.",
      },
      filePanel: {
        title: "Tệp mở ngay cạnh đoạn chat",
        body: "Tệp Bot bàn giao mở trong khung bên cạnh, nên bạn đọc được mà không phải rời cuộc trò chuyện.",
      },
    },
  },
  about: {
    title: "Giới thiệu",
    versionRow: "Phiên bản",
    hermes: "Hermes",
    connection: "Kết nối",
    connected: "Đã kết nối",
    notConnected: "Chưa kết nối",
    chats: "Nơi lưu đoạn chat",
    chatsLine: "Trong Hermes trên máy chủ này.",
    license: "Giấy phép",
    licenseLine: "Apache License 2.0. Helpovi miễn phí và là mã nguồn mở, cho cả công ty.",
    diagnostics: "Tải xuống tệp chẩn đoán",
    diagnosticsPreparing: "Đang chuẩn bị…",
    diagnosticsFooter:
      "Phiên bản và cài đặt để hỗ trợ kỹ thuật. Khóa chỉ hiện là đã đặt hay chưa, và tệp không chứa tin nhắn, bộ nhớ hay tệp nào của bạn. Không có gì được gửi đi đâu.",
    diagnosticsFailed: "Không chuẩn bị được tệp chẩn đoán. Hãy thử lại.",
  },
};
