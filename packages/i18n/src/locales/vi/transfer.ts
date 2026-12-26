import type { Translated } from "../../translation";

export const transfer: Translated = {
  title: "Chuyển không gian làm việc",
  intro: "Đưa cài đặt và Bot sang Novogent khác, hoặc đưa vào từ một Novogent khác.",
  settings: {
    title: "Cài đặt không gian làm việc",
    explain:
      "Chính sách vận hành, mục tiêu và dự án, tuyến báo cáo và phần phụ trách của từng Bot, cùng ngân sách, tất cả trong một tệp. Khi nhập vào một Novogent khác, chúng được ghi là thay đổi của chủ sở hữu ở đó, mỗi thay đổi nằm trong nhật ký và hoàn tác được. Thành viên, chức danh và lịch sử vẫn ở lại đây.",
    export: "Xuất cài đặt",
    exporting: "Đang xuất…",
    exportFailed: "Không xuất được cài đặt. Hãy thử lại.",
    import: "Nhập cài đặt",
    importing: "Đang nhập…",
    ownerOnly:
      "Chỉ chủ sở hữu mới đưa cài đặt và Bot ra khỏi không gian làm việc này hoặc đưa vào.",
    notSettings: "Đây không phải là tệp cài đặt của Novogent.",
    tooLong: "Chính sách vận hành trong tệp đó quá dài so với hướng dẫn của Bot.",
    unreachable:
      "Hiện không đọc được thông tin các Bot nên chưa nhập gì. Hãy thử lại sau giây lát.",
    importFailed: "Không nhập được cài đặt. Hãy thử lại.",
    done: "Đã nhập cài đặt.",
    broughtIn: "Đã nhập: {{list}}.",
    nothing: "Không gian làm việc này đã có sẵn những cài đặt đó.",
    match:
      "Chưa có gì thay đổi. Với mỗi Bot trong tệp, hãy chọn một Bot ở đây, không chọn trùng. Bot có ID trùng khớp sẽ nhận cài đặt của mình trong tệp.",
    choose: "Chọn Bot",
    notEnough:
      "Không đủ Bot để ghép. Hãy kết nối máy tính của các Bot hoặc nhập những tệp Bot còn thiếu, rồi chọn lại tệp cài đặt.",
    cycle: "Các tuyến báo cáo này tạo thành vòng lặp. Kiểm tra lại Bot đã chọn và sơ đồ tổ chức.",
    summary: {
      policy: "chính sách vận hành",
      goals_one: "{{count}} mục tiêu",
      goals_other: "{{count}} mục tiêu",
      projects_one: "{{count}} dự án",
      projects_other: "{{count}} dự án",
      bots_one: "tuyến báo cáo và phần phụ trách của {{count}} Bot",
      bots_other: "tuyến báo cáo và phần phụ trách của {{count}} Bot",
      budgets_one: "{{count}} ngân sách",
      budgets_other: "{{count}} ngân sách",
    },
  },
  bots: {
    title: "Bot",
    explain:
      "Mỗi Bot được chuyển bằng một tệp riêng, kèm hướng dẫn, bộ nhớ, kỹ năng và việc định kỳ. Khóa và thông tin đăng nhập vẫn ở lại đây.",
    export: "Xuất",
    exportFailed: "Không xuất được {{name}}. Hãy thử lại.",
    import: "Nhập tệp Bot",
  },
  webhooks: {
    title: "Webhook cần đổi khóa",
    explain:
      "Có người không còn là chủ sở hữu nhưng vẫn biết khóa bí mật của những webhook này nên vẫn chạy được các việc định kỳ gắn với chúng. Mở từng webhook, tạo khóa bí mật mới rồi dán vào dịch vụ gọi webhook.",
    unknown: "Hiện không kiểm tra được webhook nào cần khóa bí mật mới.",
  },
};
