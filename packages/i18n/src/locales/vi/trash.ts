import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Đã xóa",
  intro: "Bot và chủ đề ở đây 30 ngày. Sau đó bị xóa vĩnh viễn.",
  restoreNote:
    "Bot trở lại cùng đoạn chat, bộ nhớ, kỹ năng và những người được dùng Bot. Việc định kỳ trở lại ở trạng thái tạm dừng. Công việc Bot khác đã tiếp quản vẫn ở đó.",
  empty: "Không có gì bị xóa trong 30 ngày qua.",
  loadError: "Không đọc được những gì đã xóa.",
  bots: "Bot",
  topics: "Chủ đề",
  untitled: "Chủ đề không tên",
  deletedOn: "Xóa ngày {{date}}",
  deletedBy: "{{name}} xóa ngày {{date}}",
  goesOn: "Xóa vĩnh viễn ngày {{date}}",
  with: "Với {{name}}",
  botFirst: "Khôi phục {{name}} trước. Sau đó khôi phục được chủ đề ở đây.",
  botFirstUnnamed: "Khôi phục Bot của chủ đề trước. Sau đó khôi phục được chủ đề ở đây.",
  notYours: "Người bắt đầu chủ đề này khôi phục được.",
  failed: {
    unreachable:
      "Không xóa vĩnh viễn được: máy tính của mục này không phản hồi. Máy chủ sẽ thử lại.",
    busy: "Không xóa vĩnh viễn được: có Bot đang làm việc trong đó. Máy chủ sẽ thử lại.",
    refused: "Không xóa vĩnh viễn được. Máy chủ sẽ thử lại.",
  },
  restore: "Khôi phục",
  restoreNamed: "Khôi phục {{name}}",
  undo: "Hoàn tác",
  botRestored: "{{name}} đã trở lại. Việc định kỳ đang tạm dừng.",
  topicRestored: "{{name}} đã trở lại.",
  restoreFailed: "Không khôi phục được {{name}}. Mục vẫn ở trong Cài đặt > Đã xóa.",
  purge: "Xóa ngay",
  options: "Tùy chọn cho {{name}}",
  confirm: {
    title: "Xóa vĩnh viễn {{name}}?",
    bot: "Đoạn chat, bộ nhớ, kỹ năng, cài đặt và ghi chú cuộc họp bị xóa ngay, với mọi người. Không gì đưa lại được.",
    topic:
      "Tin nhắn bị xóa ngay, với mọi người đang đọc. Không gì đưa lại được. Những gì Bot học được từ đó vẫn ở trong bộ nhớ.",
    cancel: "Giữ lại",
    confirm: "Xóa vĩnh viễn",
  },
  purged: "Đã xóa vĩnh viễn {{name}}.",
  purgeLater: "Chưa xóa vĩnh viễn được {{name}}. Máy chủ sẽ thử lại.",
  purgeFailed: "Không xóa vĩnh viễn được {{name}}. Hãy thử lại.",
};
