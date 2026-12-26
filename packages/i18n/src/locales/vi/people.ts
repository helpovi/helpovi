import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Người",
  intro: "Ai có tài khoản, mỗi người dùng Bot nào và được làm gì thêm.",
  introInviter: "Các liên kết mời bạn đã tạo. Mỗi liên kết cho một người tạo tài khoản.",
  forbidden: "Chỉ chủ sở hữu, hoặc người được chủ sở hữu cho phép mời người, mới mở được.",
  loadError: "Không tải được danh sách người.",
  list: "Tài khoản",
  closed: "Tài khoản đã đóng",
  closedSince: "Đóng ngày {{date}}",
  you: "{{name}} (bạn)",
  everything: "Chủ sở hữu · mọi Bot và mọi quyền",
  role: {
    label: "Vai trò",
    owner: "Chủ sở hữu",
    member: "Thành viên",
    ownerHint:
      "Làm mọi việc trong không gian làm việc và làm việc với mọi Bot. Đoạn chat riêng của người khác vẫn đóng với chủ sở hữu.",
    memberHint: "Dùng các Bot bạn giao và làm những gì bạn bật bên dưới.",
    last: "Không gian làm việc cần một chủ sở hữu, hãy đặt người khác làm chủ sở hữu trước.",
    made: "{{name}} giờ là chủ sở hữu.",
    removed: "{{name}} giờ là thành viên.",
    failed: "Không đổi được. Hãy thử lại.",
  },
  permissions: {
    title: "Trong không gian làm việc",
    makeBots: "Tạo Bot",
    files: "Thư mục làm việc",
    budget: "Ngân sách",
    invite: "Mời người",
  },
  hints: {
    makeBots:
      "Bot của người này chạy lệnh trong container, nhưng các bước trên trình duyệt chạy trên chính máy chủ. Chỉ bật cho người bạn tin tưởng giao máy chủ.",
    files: "Mở, đổi và xóa mọi tệp Bot làm việc cùng.",
    budget: "Xem chi phí, và đổi ngân sách của không gian làm việc và của các Bot người này dùng.",
    invite: "Chỉ cấp cho người mới tối đa bằng quyền của chính mình.",
  },
  switch: {
    makeBots: "{{name}} được tạo Bot",
    files: "{{name}} được dùng thư mục làm việc",
    budget: "{{name}} được đổi ngân sách",
    invite: "{{name}} được mời người",
  },
  changedMeanwhile: "Có người đã thay đổi nội dung này. Xem lại rồi đổi.",
  saveFailed: "Không lưu được. Hãy thử lại.",
  close: {
    title: "Đóng tài khoản",
    hint: "Người này bị đăng xuất ở mọi nơi và không đăng nhập được. Đoạn chat và Bot vẫn được giữ để khi bạn mở lại.",
    own: "Bạn không tự đóng tài khoản của mình được. Chủ sở hữu khác làm được.",
    reopen: "Mở lại tài khoản",
    reopenHint: "Người này đăng nhập như trước và có lại Bot cùng đoạn chat.",
    done: "Đã đóng tài khoản của {{name}}.",
    undo: "Hoàn tác",
    reopened: "Tài khoản của {{name}} đã mở lại.",
    failed: "Không đổi được tài khoản. Hãy thử lại.",
  },
};
