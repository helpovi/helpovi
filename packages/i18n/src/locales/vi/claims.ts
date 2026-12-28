import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Đã xác nhận",
  script: "Làm bằng script, dịch vụ chưa xác nhận",
  unconfirmed: "Chưa xác nhận",
  title: {
    proven: "Bản ghi cho thấy đã làm xong",
    script: "Dịch vụ không xác nhận",
    unconfirmed: "Bản ghi không cho thấy",
  },
  explain: {
    proven: "{{name}} đã thực hiện các lệnh gọi này và tất cả đều thành công.",
    script:
      "{{name}} đã dùng script hoặc trang web. Nó đã chạy, nhưng chính dịch vụ không báo là việc đã xong.",
    unconfirmed: "{{name}} nói đã làm xong, nhưng không có lệnh gọi thành công nào chứng minh.",
  },
  said: "Lời của {{name}}",
  open: "Mở trên {{site}}",
  number: "Số: {{number}}",
  check: "Kiểm tra",
  ask: "Xem ngay trong dịch vụ liệu việc này đã thật sự làm xong chưa, rồi cho tôi biết bạn thấy gì. Đừng làm lại trước khi biết chắc:\n\n{{words}}",
  nobodyChecked: "Chưa ai kiểm tra việc này.",
};
