import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Đã đăng nhập với tên {{name}}",
    workspaces: "Không gian làm việc của bạn",
    remove: "Gỡ khỏi điện thoại này",
    connected: "{{host}} là Novogent.",
    offline: "{{host}} không phản hồi. Kiểm tra kết nối, hoặc xem máy chủ có bật không.",
    serverTooOld: {
      title: "Không gian làm việc này cần cập nhật",
      body: "{{host}} chạy Novogent cũ hơn phiên bản ứng dụng này dùng được. Chủ sở hữu có thể cập nhật trên web, trong Cài đặt > Máy chủ.",
    },
    appTooOld: {
      title: "Ứng dụng này cần cập nhật",
      reopen: "{{host}} chạy Novogent mới hơn và có bản cập nhật. Đóng ứng dụng rồi mở lại.",
      install:
        "{{host}} chạy Novogent mới hơn ứng dụng này dùng được. Cài ứng dụng mới nhất rồi mở lại.",
    },
  },
  signIn: {
    title: "Đăng nhập vào {{host}}",
    waiting: "Đăng nhập ở đó và duyệt mã này. Ứng dụng sẽ tự đăng nhập.",
    wrongPassword: "Email hoặc mật khẩu không đúng.",
    tooMany: "Thử quá nhiều lần. Đợi một phút rồi thử lại.",
    denied: "Đăng nhập đã bị từ chối trong trình duyệt.",
    expired: "Mã đã hết hạn trước khi được duyệt. Hãy thử lại.",
    failed: "Đăng nhập không được. Kiểm tra kết nối rồi thử lại.",
  },
  pair: {
    scan: "Quét mã",
    where: "Trên máy tính đã đăng nhập, mở Cài đặt > Đăng nhập và bảo mật rồi hiện một mã.",
    body: "Chỉ tiếp tục nếu bạn vừa quét mã từ Novogent của chính mình.",
    noCamera:
      "Ứng dụng không được dùng camera. Cho phép trong cài đặt điện thoại, hoặc nhập địa chỉ.",
    unreachable:
      "{{host}} không phản hồi. Kiểm tra điện thoại có trực tuyến và kết nối được không.",
    used: "Mã này đã hết hạn hoặc đã được dùng. Hiện mã mới rồi quét.",
    other:
      "Mã này dành cho tài khoản khác ở {{host}}. Để đổi tài khoản trên điện thoại này, hãy đăng xuất ở đó trước.",
    failed: "Đăng nhập không được. Hãy thử lại.",
  },
  lock: {
    title: "Khóa ứng dụng",
    body: "Khi bạn quay lại, ứng dụng hỏi khuôn mặt, vân tay hoặc mật mã, và trình chuyển ứng dụng ẩn nội dung.",
    bodyAndroid:
      "Khi bạn quay lại, ứng dụng hỏi khuôn mặt, vân tay hoặc khóa màn hình. Trình chuyển ứng dụng ẩn nội dung, và không chụp màn hình ứng dụng được.",
    noPasscode: "Trước hết hãy đặt khóa màn hình trong cài đặt điện thoại.",
    locked: "Novogent đã khóa",
    unlock: "Mở khóa",
    ask: "Mở khóa Novogent",
  },
  files: {
    from: "Lấy từ đâu?",
    library: "Ảnh và video",
    camera: "Chụp ảnh",
    documents: "Tệp",
    paste: "Dán ảnh",
    noPicture: "Bộ nhớ tạm không có ảnh.",
    noCamera: "Ứng dụng không được dùng camera. Cho phép trong cài đặt điện thoại.",
    notRead: "Không đọc được tệp đó. Hãy thử lại.",
    sending: "{{percent}}%",
    share: "Lưu hoặc chia sẻ",
    shareNamed: "Lưu hoặc chia sẻ {{name}}",
    openElsewhere: "Mở bằng ứng dụng khác",
    noApp: "Không ứng dụng nào trên điện thoại này mở được {{name}}.",
    refused: "Bạn không được mở tệp này.",
    options: "Lọc và sắp xếp",
    seek: "Vị trí trong {{name}}",
    zoom: "Chụm hai ngón hoặc nhấn đúp để xem gần hơn.",
  },
  push: {
    blocked:
      "Điện thoại đang chặn thông báo của Novogent. Cho phép trong cài đặt điện thoại rồi bật mục này.",
    noPush: "Điện thoại này không đăng ký nhận thông báo được với Google Play. Thử lại sau.",
    general: "Bạn có tin mới. Mở Novogent để xem.",
    sending: "Đang gửi câu trả lời",
    failed: "Câu trả lời chưa được nhận. Mở Novogent để trả lời.",
    gone: "Nội dung của thông báo này không còn ở đây.",
    channel: {
      requests: "Yêu cầu và quyết định",
      messages: "Tin nhắn",
      calls: "Cuộc gọi nhỡ",
      routines: "Việc định kỳ",
      company: "Công việc và ngân sách",
    },
  },
  progress: {
    channel: "Bot đang làm việc",
    stopping: "Đang dừng",
    failed: "Không dừng được. Mở Novogent",
  },
  board: {
    choose: "Chọn",
  },
  chat: {
    select: "Chọn chữ",
    selectHint: "Nhấn giữ một từ rồi kéo đến từ cuối bạn muốn.",
    emojiHint: "Nhập emoji bất kỳ từ bàn phím.",
  },
  groups: {
    link: {
      title: "Điện thoại này không biết không gian làm việc đó",
      body: "Liên kết thuộc về {{host}}. Thêm không gian làm việc đó và đăng nhập, rồi mở lại liên kết.",
    },
  },
  cards: {
    frameAsks: "Cho trang này tiếp tục?",
    frameOpens: "Mở địa chỉ này?",
    frameSends: "Gửi nội dung này cho Bot?",
    frameYes: "Tiếp tục",
  },
  company: {
    moveUnder: "Chuyển xuống dưới người khác",
    moved: "{{name}} giờ báo cáo cho {{to}}.",
    movedToTop: "{{name}} giờ không báo cáo cho ai.",
  },
  abilities: {
    toApp: "Đang quay lại ứng dụng để hoàn tất đăng nhập {{service}}.",
    openApp: "Mở ứng dụng",
    shareCode: "Lưu hoặc chia sẻ mã",
    codeName: "mã",
    shareFailed: "Không chia sẻ được mã. Hãy thử lại.",
  },
  settings: {
    textSize: "Theo cỡ chữ trong cài đặt điện thoại.",
    otherPerson: "Người khác đã đăng nhập ở đó. Hãy đăng nhập bằng tài khoản của bạn.",
    passkeyInBrowser: "Mở không gian làm việc này trong trình duyệt điện thoại.",
    pairAnother: "Đăng nhập một điện thoại khác mà không cần nhập địa chỉ hay mật khẩu.",
    sendLink: "Gửi liên kết",
    openPhoneSettings: "Mở cài đặt điện thoại",
    notifyAlways:
      "Novogent báo cho bạn khi Bot làm xong, cần bạn hoặc có tin từ việc định kỳ, kể cả khi đã đóng.",
    notifyWhileOpen:
      "Novogent báo cho bạn khi Bot làm xong, cần bạn hoặc có tin từ việc định kỳ, khi ứng dụng đang mở. Sau khi đóng, sẽ không có gì đến đây.",
    notifyUnsupported:
      "Điện thoại này không có dịch vụ Google Play để chuyển thông báo nên không nhận được.",
    menuHint: "Chuyển trang hoặc nhóm bằng nút tùy chọn. Trang bị ẩn vẫn nằm trong Xem thêm.",
    menuEmpty: "Chưa có trang. Chuyển trang vào đây bằng nút tùy chọn.",
    menuAllShown: "Mọi trang đều ở trong menu.",
    moveTo: "Chuyển đến {{name}}",
    colour: {
      title: "Chọn màu",
      use: "Dùng màu này",
      hue: "Sắc độ",
      saturation: "Độ bão hòa",
      brightness: "Độ sáng",
    },
  },
  voice: {
    micDenied:
      "Ứng dụng không được dùng mic. Cho phép trong cài đặt điện thoại. Bạn vẫn nhập chữ được.",
    paused: "Thứ khác trên điện thoại đã chiếm âm thanh. Cuộc gọi đang được giữ.",
    resume: "Tiếp tục cuộc gọi",
    speed: "Tốc độ phát {{speed}}",
    tooLong: "Bản ghi âm này quá dài để phát ở đây. Mở từ Tệp.",
    gestures:
      "Nhấn để nhấp, giữ để nhấp chuột phải và kéo để chọn. Hai ngón để cuộn, chụm để phóng to.",
    whole: "Hiện toàn màn hình",
  },
  apps: {
    saves: "Lưu tệp này?",
    noMicrophone: "Ứng dụng không được dùng mic. Cho phép trong cài đặt điện thoại rồi thử lại.",
  },
  server: {
    workspaceThere:
      "Không gian làm việc này chỉ mở trên chính máy chủ. Thiết lập truy cập từ xa trong cài đặt ở đó để mở tại đây.",
    copyCode: "Sao chép mã",
    codeCopied: "Đã sao chép",
    sendThere: "Gửi sang thiết bị khác",
    leavingPhone:
      "Điện thoại này sẽ mất không gian làm việc ở {{address}}. Sau đó mở tại đây ở {{next}}.",
    leavingPhoneThere:
      "Điện thoại này sẽ mất không gian làm việc. Sau đó chỉ mở được trên chính máy chủ, tại http://localhost:{{port}}.",
    elsewhere: "Novogent đang chuyển sang địa chỉ mới. Mở ở đó sau giây lát.",
    onlyThere: "Novogent giờ chỉ mở trên chính máy chủ. Dùng địa chỉ này ở đó.",
    notThereYet: "Chưa có gì phản hồi ở địa chỉ mới từ điện thoại này. Thử lại sau giây lát.",
  },
  notFound: {
    title: "Trang này không tồn tại",
    home: "Về trang đầu",
  },
};
