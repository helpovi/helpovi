import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Trợ lý AI",
  intro:
    "Trợ lý AI bạn đang dùng ở nơi khác, chẳng hạn ChatGPT hoặc Claude, có thể làm việc thay bạn trong Helpovi. Bạn làm được gì ở đây thì trợ lý cũng làm được.",
  loadFailed: "Không tải được các trợ lý.",
  address: {
    title: "Địa chỉ cho trợ lý",
    row: "Địa chỉ của Helpovi này",
    copy: "Sao chép địa chỉ",
    copied: "Đã sao chép",
    footer:
      "Chỉ đưa cho trợ lý do chính bạn dùng. Trợ lý sẽ hỏi bạn tại đây trước khi làm được bất cứ việc gì.",
    localOnly:
      "Địa chỉ này chỉ dùng được cho ứng dụng trợ lý trên máy tính này. ChatGPT và các trợ lý khác trên internet cần địa chỉ https truy cập được Helpovi này từ bên ngoài.",
    setUp: "Thiết lập truy cập từ xa",
    askOwner: "Chủ sở hữu thiết lập mục này trong Cài đặt > Truy cập từ xa.",
  },
  steps: {
    title: "Cách kết nối",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "Trong cài đặt của ChatGPT, thêm một trình kết nối tùy chỉnh, còn gọi là máy chủ MCP. Dán địa chỉ ở trên và chọn OAuth làm cách đăng nhập. Sau đó ChatGPT mở Helpovi này, bạn đăng nhập rồi chọn “Cho phép”.",
    othersTitle: "Claude, Cursor, Codex và các trợ lý khác",
    others:
      "Thêm một máy chủ MCP từ xa bằng địa chỉ ở trên. Trợ lý mở Helpovi này và hỏi bạn theo cách tương tự.",
  },
  connected: {
    title: "Trợ lý đã kết nối",
    empty: "Chưa có. Trợ lý sẽ hiện ở đây sau khi bạn cho phép.",
    lastUsed: "Dùng lần cuối {{time}}",
    neverUsed: "Chưa dùng",
    where: "{{host}} · {{used}}",
    disconnect: "Ngắt kết nối",
    disconnectFailed: "Không ngắt kết nối được. Hãy thử lại.",
    footer: "Trợ lý bị ngắt kết nối sẽ dừng ngay. Trợ lý có thể hỏi lại bạn.",
  },
  consent: {
    title: "Kết nối trợ lý",
    signInFirst:
      "Đăng nhập trước. Sau đó quyết định có cho trợ lý làm việc ở đây với tư cách của bạn hay không.",
    body: "{{assistant}} xin được làm việc trong Helpovi với tư cách {{name}}.",
    unnamed: "Một trợ lý",
    can: "Trợ lý sẽ làm được mọi việc bạn làm được ở đây: trò chuyện với các Bot của bạn, giao và theo dõi công việc, đọc tệp và thay đổi cài đặt.",
    returns:
      "Sau khi chọn, bạn quay lại {{host}}. Chỉ cho phép nếu chính bạn đã bắt đầu việc này ở đó.",
    returnsToApp:
      "Sau khi chọn, bạn quay lại một ứng dụng trên máy tính này. Chỉ cho phép nếu chính bạn đã bắt đầu việc này trong ứng dụng đó.",
    undo: "Bạn có thể ngắt kết nối bất cứ lúc nào trong Cài đặt > Trợ lý AI.",
    allow: "Cho phép",
    deny: "Không cho phép",
    working: "Đang kết nối…",
    left: "Xong. Bạn có thể quay lại trợ lý.",
    nothing:
      "Ở đây không có gì cần duyệt. Hãy bắt đầu từ trợ lý của bạn. Trợ lý sẽ mở trang này khi cần bạn.",
    stale: "Yêu cầu này không còn hiệu lực. Hãy bắt đầu lại từ trợ lý của bạn.",
    failed: "Không kết nối được với máy chủ. Hãy thử lại.",
  },
};
