import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Ghi chú cho {{company}}",
  notice:
    "Chào bạn, mình là trợ lý AI của {{company}} và ghi chú cuộc gọi này cho người đã nhờ mình. Mình đọc phụ đề của Google, không ghi âm hay ghi hình. Nếu không muốn ghi chú, hãy đưa mình ra khỏi cuộc gọi.",
  title: "Ghi chú cuộc họp",
  untitled: "Cuộc gọi Google Meet",
  intro:
    "Cử {{name}} vào một cuộc gọi Google Meet do bạn mở hoặc được mời. Sau đó bạn có bản tóm tắt, các quyết định và công việc ở đây.",
  loadError: "Không tải được các cuộc họp.",
  setUp: {
    title: "Chuẩn bị {{name}} cho cuộc gọi",
    body: "{{name}} cần tiện ích Google Meet cho Hermes Agent và một trình duyệt riêng. Tải về mất vài phút và không tốn phí.",
    action: "Thiết lập",
    working: "Đang chuẩn bị cho cuộc gọi. Mất vài phút, bạn có thể rời trang này.",
    failed: "Thiết lập chưa xong. Kiểm tra máy chủ có kết nối và còn chỗ trống rồi thử lại.",
    failedStart: "Không bắt đầu được việc thiết lập.",
    owner: "Chủ sở hữu phải thiết lập trước. Chỉ cần một lần nhấn trên trang này.",
  },
  unfit: {
    title: "{{name}} không tham gia cuộc gọi ở đây được",
    body: "Máy tính của Bot, hoặc phiên bản tiện ích Google Meet trên đó, không dùng được. Một bản cập nhật Novogent có thể giúp lại.",
  },
  away: "Máy tính của {{name}} hiện không phản hồi nên không tham gia cuộc gọi được.",
  noRight:
    "Bạn đọc được ghi chú của mình ở đây. Muốn cử {{name}} vào cuộc gọi, bạn cần quyền giao việc cho Bot.",
  start: {
    title: "Ghi chú một cuộc gọi",
    link: "Liên kết Google Meet",
    linkHint: "Mỗi lần một cuộc gọi, ví dụ meet.google.com/abc-defg-hij",
    language: "Ngôn ngữ nói trong cuộc gọi",
    action: "Ghi chú",
    failed: "Không cử được {{name}} vào cuộc gọi. Hãy thử lại.",
    refused: {
      link: "Đây không phải liên kết của một cuộc gọi Google Meet. Sao chép từ lời mời hoặc từ chính cuộc gọi.",
      busy: "Một Bot đang ở trong cuộc gọi cho ai đó ở đây. Mỗi lúc chỉ ghi chú được một cuộc gọi.",
      held: "{{name}} đang tạm dừng, hoặc đã hết ngân sách tháng.",
      notReady: "{{name}} chưa sẵn sàng cho cuộc gọi. Xem lại trang này sau giây lát.",
    },
  },
  upcoming: {
    title: "Từ lịch của bạn",
    footer: "Các cuộc gọi trong 24 giờ tới. Chọn một cuộc rồi nhấn “Ghi chú”.",
    none: "Không có cuộc gọi Google Meet nào trong 24 giờ tới.",
    failed: "Không đọc được lịch của bạn.",
    connect: "Kết nối Google Calendar",
    connectNote: "Sau đó bạn chọn cuộc gọi ở đây thay vì dán liên kết.",
  },
  facts: {
    title: "Trước khi bắt đầu",
    notice:
      "Trước hết {{name}} viết vào đoạn chat của cuộc gọi rằng mình đang ghi chú. Nếu không viết được, Bot rời đi và không ghi chú.",
    enters:
      "Bot tham gia với tên cho biết đang ghi chú, và người trong cuộc gọi phải cho vào. Sau {{minutes}} phút chờ ở cửa, Bot rời đi.",
    server:
      "Google Meet có thể từ chối máy chủ ở trung tâm dữ liệu. Nếu xảy ra, bạn sẽ thấy ở đây.",
    source:
      "Ghi chú lấy từ phụ đề của Google nên tên hoặc số có thể sai. Không ghi âm hay ghi hình.",
    kept: "Lời trong cuộc gọi được giữ {{days}} ngày, chỉ cho bạn, rồi bị xóa. Dịch vụ AI của {{name}} đọc một lần để viết ghi chú.",
  },
  list: {
    title: "Cuộc gọi của bạn",
    footer: "Chỉ bạn thấy. Ghi chú được giữ đến khi bạn xóa hoặc Bot bị xóa vĩnh viễn.",
    empty: "Chưa có cuộc gọi nào.",
  },
  stage: {
    starting: "Đang tham gia cuộc gọi",
    waiting: "Đang chờ được cho vào",
    joined: "Đang báo cho người trong cuộc gọi",
    noting: "Đang ghi chú",
    notingFor_one: "Đã ghi chú được {{count}} phút",
    notingFor_other: "Đã ghi chú được {{count}} phút",
    writing: "Đang viết ghi chú",
    done: "Ghi chú đã sẵn sàng",
    failed: "Chưa viết được ghi chú",
    empty: "Không ai nói nên không có ghi chú",
    ended: "Đã kết thúc",
  },
  hint: {
    waiting: "Hãy cho Bot vào từ cuộc gọi. Tên của Bot ở đó cho biết Bot đang ghi chú.",
    captions: "Phụ đề của Google chưa bật nên chưa ghi được gì.",
    language: "Phụ đề của Google vẫn ở ngôn ngữ khác với ngôn ngữ bạn chọn.",
  },
  reason: {
    nobody: "Không ai cho {{name}} vào trong {{minutes}} phút nên Bot đã rời đi.",
    refused:
      "Google Meet hoặc người chủ trì đã từ chối {{name}}. Điều này có thể xảy ra khi máy tính của Bot là máy chủ ở trung tâm dữ liệu.",
    notice: "{{name}} không viết được vào đoạn chat của cuộc gọi nên đã rời đi và không ghi chú.",
    over: "Mọi người đã rời cuộc gọi.",
    left: "{{name}} đã rời trước khi cuộc gọi kết thúc.",
    removed: "Có người đã đưa {{name}} ra khỏi cuộc gọi.",
    long: "{{name}} đã rời sau {{hours}} giờ, thời gian lâu nhất Bot ở trong cuộc gọi.",
    unfit:
      "Tiện ích Google Meet đã thay đổi và {{name}} không còn thông báo được sự có mặt của mình. Bot không tham gia.",
    failed: "Mất kết nối với cuộc gọi.",
  },
  trouble: {
    held: "{{name}} đang tạm dừng, hoặc đã hết ngân sách tháng. Lời nói được giữ lại để bạn thử lại.",
    signedOut:
      "Dịch vụ AI của {{name}} chưa đăng nhập cho việc này. Lời nói được giữ lại để bạn thử lại.",
    model: "Dịch vụ AI của {{name}} không đưa ra câu trả lời dùng được. Hãy thử lại.",
    interrupted: "Máy tính của {{name}} không phản hồi. Hãy thử lại.",
  },
  leave: "Rời ngay",
  leaveFailed: "{{name}} không nhận được tin. Nếu Bot vẫn ở lại, hãy tự đưa Bot ra khỏi cuộc gọi.",
  open: "Mở ghi chú",
  close: "Đóng",
  again: "Viết ghi chú",
  againFailed: "Không bắt đầu viết được. Hãy thử lại.",
  loadOne: "Không tải được cuộc gọi này.",
  gone: "Cuộc gọi này không còn ở đây nữa.",
  summary: "Tóm tắt",
  decisions: "Quyết định",
  tasks: {
    title: "Công việc",
    footer: "Thẻ trên bảng được mọi người làm ở đó nhìn thấy. Thẻ ghi ai nhận việc.",
    nobody: "Không nêu ai",
    outside: "{{who}}, không ở trong không gian làm việc này",
    add: "Thêm thẻ",
    added: "Đã có trên bảng",
    all_one: "Thêm {{count}} thẻ",
    all_other: "Thêm {{count}} thẻ",
    failed: "Không thêm được thẻ. Hãy thử lại.",
  },
  card: {
    who: "Người nhận: {{name}}",
    when: "Khi nào: {{when}}",
    from: "Từ ghi chú của cuộc gọi: {{title}}",
  },
  words: {
    title: "Những gì đã nói",
    footer: "Giữ đến {{date}}, chỉ cho bạn. Bản sao lưu làm trước đó vẫn chứa.",
    forget: "Xóa lời đã nói",
    ask: "Xóa những gì đã nói?",
    body: "Ghi chú vẫn còn. Sau đó không viết lại ghi chú được nữa.",
    failed: "Không xóa được lời đã nói.",
  },
  delete: {
    action: "Xóa cuộc gọi này",
    ask: "Xóa cuộc gọi này?",
    body: "Ghi chú và lời nói bị xóa vĩnh viễn. Các thẻ bạn đã thêm vẫn còn.",
    failed: "Không xóa được cuộc gọi.",
    done: "Đã xóa cuộc gọi",
  },
};
