import type { Translated } from "../../translation";

export const installer: Translated = {
  common: {
    yes: "có",
    no: "không",
    cancelled: "Đã dừng. Những bước đã xong được giữ nguyên; chạy lại lệnh để tiếp tục.",
    needsAnswer:
      "Chưa có câu trả lời cho “{{question}}”. Chạy lệnh trong cửa sổ dòng lệnh, hoặc trả lời bằng tùy chọn (helpovi help).",
  },
  companion: {
    title: "Kết nối Hermes với không gian làm việc đã có",
    origin:
      "Nhập địa chỉ HTTPS của không gian làm việc. Ngay trên máy chủ, bạn có thể dùng http://127.0.0.1 kèm cổng của máy chủ.",
    name: "Đặt tên cho bản cài đặt Hermes trên máy tính này. Dùng lại đúng tên đó khi kết nối lại.",
    invalidName:
      "Dùng 1–32 ký tự gồm chữ thường a đến z, chữ số hoặc dấu gạch nối. Bắt đầu bằng chữ cái hoặc chữ số.",
    invalidOrigin: "Chỉ nhập địa chỉ của không gian làm việc. Kết nối từ xa cần HTTPS.",
    secret: "Nhập mã ghép nối dùng một lần trong Cài đặt > Máy chủ của không gian làm việc.",
    code: "Nhập đầy đủ mã ghép nối.",
    restore:
      "Khôi phục một bản cài đặt Hermes đã mất từ bản sao lưu không gian làm việc trên máy tính này?",
    renewCode:
      "Trong Cài đặt > Máy chủ, tạo mã mới cho bản cài đặt đã mất rồi nhập vào đây. Mã này cho biết đó là không gian làm việc nào.",
    backupFile: "Nhập đường dẫn đầy đủ đến bản sao lưu .age của chủ sở hữu trên máy tính này.",
    invalidFile: "Nhập đường dẫn đầy đủ đến một tệp .age có trên máy.",
    installation: "Sao chép ID của bản cài đặt đã mất trong Cài đặt > Máy chủ rồi nhập vào đây.",
    invalidInstallation: "Nhập đầy đủ ID của bản cài đặt, kể cả dấu gạch nối.",
    restoring: "Đang khôi phục bản cài đặt Hermes đã chọn",
    restoreFailed:
      "Không khôi phục được bản cài đặt này. Kiểm tra bản sao lưu, không gian làm việc và ID của bản cài đặt. Muốn khôi phục vào chỗ khác, hãy dùng tên mới.",
    incomplete:
      "Thư mục này đã có dữ liệu. Để khôi phục bản sao lưu, hãy bắt đầu lại với một tên chưa dùng.",
    retry:
      "Bản cài đặt này đang chờ ghép nối. Mở trình cài đặt, dùng đúng tên và địa chỉ không gian làm việc cũ, rồi tạo mã mới cho bản cài đặt này trong Cài đặt > Máy chủ.",
    foreign: "Tên này thuộc về một không gian làm việc khác. Chọn tên mới.",
    busy: "Bản cài đặt Hermes này đang được ghép nối hoặc bảo trì. Hãy đợi đến khi xong.",
    protected:
      "Thư mục này chứa các bản cài đặt Hermes riêng. Hãy gỡ Helpovi mà không xóa dữ liệu.",
    options:
      "Bảo trì kết nối này không cần cập nhật Hermes hay xóa dữ liệu. Hãy bỏ --hermes và --purge.",
    missing:
      "Không tìm thấy bản cài đặt nào đã ghép nối với tên đó. Kiểm tra lại tên hoặc ghép nối lại Hermes.",
    incompatible:
      "Bản cài đặt này cần Hermes {{min}} trở lên và phần kết nối gateway của Hermes. Kiểm tra phiên bản đang có trên máy tính này.",
    working:
      "Không xác nhận được là các Bot đang rảnh. Kiểm tra Hermes và đợi những việc đang chạy hoàn tất.",
    older: "Gói này cũ hơn phiên bản đang cài. Hãy dùng rollback với đúng tên bản cài đặt.",
    affected: "Thay đổi này ảnh hưởng đến {{bots}} trên {{name}}.",
    maintained: "{{name}} đã kết nối lại với không gian làm việc, chạy Helpovi {{version}}.",
    removed:
      "Đã gỡ dịch vụ kết nối và các phiên bản đã cài. Thư mục dữ liệu Hermes, thông tin ghép nối và không gian làm việc vẫn nguyên vẹn.",
    maintenanceFailed:
      "Bảo trì không thành công. Kiểm tra tệp của bản cài đặt này và kết nối với không gian làm việc trước khi thử lại.",
    recovered: "Đã khôi phục phiên bản trước. Chạy lại lệnh để thử lại thay đổi.",
    recoveryFailed:
      "Chưa khôi phục xong. Kiểm tra Hermes và kết nối với không gian làm việc, rồi chạy repair với đúng tên đó.",
    unavailable: "Máy tính này không chạy được dịch vụ nền.",
    pairing: "Đang kiểm tra không gian làm việc và bản cài đặt Hermes",
    failed:
      "Không xác minh được kết nối. Kiểm tra địa chỉ và lấy mã mới từ chủ sở hữu không gian làm việc.",
    done: "Đã ghép nối Hermes. Xem kết quả kiểm tra quyền truy cập trong Cài đặt > Máy chủ.",
  },
  help: {
    companion: "Kết nối một bản cài đặt Hermes riêng với không gian làm việc đã có",
    usage: "Cách dùng: helpovi <command> [tùy chọn]",
    onboard: "Cài đặt Helpovi trên máy tính này, hoặc chạy lại quá trình cài đặt",
    doctor: "Kiểm tra máy tính, Hermes và bản cài đặt mà không thay đổi gì",
    repair: "Tìm lại Hermes và khắc phục thứ khiến Helpovi không kết nối được",
    status: "Hiện thông tin bản cài đặt và cho biết máy chủ có phản hồi không",
    control: "Khởi động, dừng hoặc khởi động lại máy chủ (và tunnel)",
    logs: "Hiện nhật ký của máy chủ; -f để theo dõi liên tục, --tunnel để xem nhật ký của tunnel",
    update:
      "Cài đặt phiên bản này rồi khởi động lại; cập nhật Hermes trước nếu phiên bản này cần hoặc khi có --hermes",
    updateCheck:
      "Thử bản cập nhật trên một bản sao dữ liệu và cho biết kết quả sẽ ra sao; phiên bản đang chạy giữ nguyên",
    rollback:
      "Quay lại phiên bản đã cài ngay trước phiên bản này; thêm --data để đưa cả dữ liệu đã lưu trước khi cập nhật trở lại",
    connect: "Đổi cách mọi người truy cập Helpovi",
    quick: "Mở địa chỉ công khai tạm thời đến khi nhấn Ctrl+C, không cần tài khoản Cloudflare",
    serve: "Chạy máy chủ trong cửa sổ dòng lệnh này (dịch vụ dùng lệnh này)",
    uninstall: "Gỡ dịch vụ và các phiên bản đã cài; --purge xóa cả dữ liệu",
    backup: "Sao lưu ngay toàn bộ bản cài đặt, giống như sao lưu theo lịch",
    restore: "Thay dữ liệu của bản cài đặt này bằng một bản sao lưu; cần khóa khôi phục",
    options: "Tùy chọn:",
    home: "Thư mục của bản cài đặt (mặc định là ~/.helpovi)",
    lang: "Ngôn ngữ của các thông báo này",
    yes: "Không hỏi gì, dùng câu trả lời mặc định cho mọi câu hỏi",
    access: "Cách mọi người truy cập Helpovi, không hỏi lại",
    memory: "Chuẩn bị hoặc không chuẩn bị Honcho cho bộ nhớ trong Docker, không hỏi lại",
  },
  system: {
    title: "Máy tính này",
    checking: "Đang kiểm tra máy tính này",
    checked: "Đã kiểm tra máy tính",
    lowMemory: "Máy tính này có chưa đến 2 GB RAM. Bot có thể chạy chậm hoặc bị dừng.",
    lowDisk: "Ổ đĩa còn trống chưa đến 5 GB.",
    inContainer:
      "Có vẻ đây là một container. Trong container, dùng image của Helpovi (deploy/docker) sẽ đơn giản hơn.",
  },
  node: {
    looking: "Đang tìm Node để chạy máy chủ Helpovi",
    hermes: "Node {{version}} của Hermes",
    system: "Node {{version}} trên máy tính này ({{path}})",
    installing: "Đang để Hermes cài đặt Node riêng",
    installFailed: "Hermes không cài đặt được Node (mã thoát {{code}}).",
    missing:
      "Cả Hermes lẫn máy tính này đều không có Node {{min}} trở lên, và Hermes không cài đặt được.",
  },
  report: {
    os: "{{name}} ({{arch}})",
    memory: "RAM: còn trống {{free}} GB trên {{total}} GB",
    disk: "Ổ đĩa: còn trống {{free}} GB",
    service: "Dịch vụ nền: {{manager}}",
    serviceNone: "Không có trình quản lý dịch vụ nền; Helpovi chỉ chạy khi cửa sổ dòng lệnh còn mở",
    linger:
      "Dịch vụ của {{user}} sẽ dừng khi đăng xuất. Để Helpovi tiếp tục chạy, hãy chạy một lần: sudo loginctl enable-linger {{user}}",
    container: "Đang chạy trong container",
    root: "Đang chạy bằng tài khoản root. Dùng tài khoản thường sẽ an toàn hơn cho Bot.",
    tools: "Đã tìm thấy: {{tools}}",
    hermesNone: "Máy tính này chưa có Hermes",
    hermesWsl:
      "Có một Hermes cài trong Linux trên máy tính này (WSL): {{path}}. Helpovi cần Hermes trên chính Windows. Để chuyển các tác nhân sang, chạy hermes backup trong Linux, và khi Hermes đã cài trên Windows, chạy hermes import ở đó với tệp vừa tạo.",
    hermesBroken: "không chạy được: {{error}}",
    hermesMethod: "được cài đặt bằng {{method}} trong {{dir}}",
    hermesOld: "cũ hơn {{min}}, phiên bản Hermes cũ nhất mà Helpovi hỗ trợ",
    hermesNoClient: "bản Hermes này không có phần kết nối gateway cho Node; hãy cập nhật",
    hermesDesktop: "Đã cài đặt ứng dụng Hermes cho máy tính: {{path}}",
    hermesContainer: "Có một container Hermes đang chạy: {{name}}",
    homeMissing: "Chưa có {{path}}",
    home: "{{path}}",
    homeProfiles_one: "{{count}} tác nhân: {{names}}",
    homeProfiles_other: "{{count}} tác nhân: {{names}}",
    homeModel: "Mô hình: {{model}} ({{provider}})",
    homeNoModel: "Chưa chọn mô hình",
    homeGatewayUp: "Gateway đang chạy (v{{version}})",
    homeGatewayDown: "Gateway không chạy",
    homePluginOn: "Plugin của Helpovi đang bật ({{target}})",
    homePluginOff: "Plugin của Helpovi đã được liên kết nhưng đang tắt ({{target}})",
    homeBotMode: "Đã có sẵn Bot của Helpovi",
  },
  hermes: {
    title: "Hermes",
    looking: "Đang tìm Hermes",
    shared:
      "Đã dừng vì thay đổi Hermes có thể làm gián đoạn công việc trên {{names}}. Kiểm tra xem những bản cài đặt nào dùng chung Hermes trước khi cập nhật hoặc khắc phục.",
    unknown: "một bản cài đặt trên máy chưa xác định được",
    found_one: "Đã tìm thấy {{count}} bản cài đặt Hermes",
    found_other: "Đã tìm thấy {{count}} bản cài đặt Hermes",
    oldQuestion: "Hermes {{version}} cũ hơn {{min}}. Bạn muốn làm gì?",
    update: "Cập nhật bản Hermes này",
    install: "Cài đặt Hermes mới bằng trình cài đặt chính thức",
    folder: "Hermes nằm trong thư mục khác",
    folderQuestion: "Hermes của bạn ở thư mục nào?",
    folderEmpty: "Thư mục này không có Hermes. Chọn thư mục có tệp config.yaml của Hermes.",
    folderTaken: "Thư mục này thuộc một Helpovi đã cài trên máy tính này. Hãy chọn thư mục khác.",
    folderNoProgram:
      "Thư mục này chứa tác nhân của một Hermes, nhưng không có chương trình chạy chúng. Hãy chọn thư mục khác. Để giữ các tác nhân này, hủy, bắt đầu lại, cài Hermes mới và nêu thư mục này khi được hỏi Bot nằm ở đâu.",
    stop: "Dừng tại đây",
    stopHint: "Tự cài đặt Hermes rồi chạy lại lệnh này",
    missingQuestion: "Máy tính này chưa có Hermes mà Helpovi dùng được. Cài đặt ngay?",
    namedBroken:
      "Bản Hermes đã chọn cho Helpovi không chạy được ({{bin}}: {{problem}}). Chưa có gì thay đổi. Hãy khắc phục bản Hermes đó hoặc chọn bản khác rồi chạy lại.",
    namedNoClient:
      "Bản Hermes đã chọn cho Helpovi ({{bin}}) không có phần kết nối gateway mà Helpovi cần. Chưa có gì thay đổi. Hãy cập nhật bản Hermes đó hoặc chọn bản khác rồi chạy lại.",
    stopped: "Đã dừng. Cài đặt Hermes ({{url}}) rồi chạy lại helpovi onboard.",
    stopped_app: "Đã dừng. Cài đặt Hermes ({{url}}) rồi cài đặt lại Helpovi trên máy tính này.",
    updating: "Đang cập nhật Hermes bằng trình cập nhật của Hermes",
    updateFailed: "Cập nhật Hermes kết thúc với mã {{code}}.",
    installing: "Đang chạy trình cài đặt Hermes ({{url}})",
    installFailed: "Trình cài đặt Hermes kết thúc với mã {{code}}.",
    installerChanged:
      "Bản tải trình cài đặt Hermes không đúng như Helpovi mong đợi ({{url}}). Chưa chạy gì cả.",
    installerUnreachable:
      "Không tải được trình cài đặt Hermes ({{url}}). Chưa chạy gì cả. Kiểm tra kết nối internet của máy tính này.",
    retry: "Thử lại",
    installed: "Đã cài đặt Hermes",
    notSettled:
      "Đã cài đặt và cập nhật nhưng vẫn chưa có Hermes mà Helpovi dùng được. Chạy helpovi doctor để xem chi tiết.",
    notSettled_app:
      "Đã cài đặt và cập nhật nhưng vẫn chưa có Hermes mà Helpovi dùng được. Trong menu, mở Helpovi trên máy tính này > Kiểm tra máy tính này.",
    preparing: "Đang chuẩn bị Hermes cho không gian làm việc",
    prepared: "Hermes đã sẵn sàng",
  },
  home: {
    title: "Thư mục dữ liệu Hermes",
    question: "Đặt các Bot của không gian làm việc ở đâu?",
    separate: "Trong thư mục dữ liệu Hermes riêng (đề xuất)",
    separateHint: "{{path}}; Hermes của bạn được giữ nguyên",
    existing: "Trong Hermes của bạn",
    existingHint_one: "{{path}}; {{count}} tác nhân trong đó sẽ thành Bot",
    existingHint_other: "{{path}}; {{count}} tác nhân trong đó sẽ thành Bot",
    existingNew: "{{path}}, sẽ được tạo ngay",
    folder: "Trong một Hermes ở thư mục khác",
    sharedGateway: "Gateway của Hermes trên máy đang chạy; Helpovi cũng dùng gateway này.",
  },
  workspace: {
    question: "Thư mục cho tệp và dự án của Bot",
    absolute: "Nhập đường dẫn đầy đủ: bắt đầu bằng /, hoặc bằng chữ cái ổ đĩa trên Windows.",
    inRepository:
      "{{repository}} là một kho git. Bot làm việc trong đó sẽ coi kho này là dự án của mình.",
  },
  port: {
    invalid: "{{port}} không phải là số cổng hợp lệ (1 đến 65535).",
    moved: "Cổng {{from}} đã có chương trình khác dùng; Helpovi dùng cổng {{to}}.",
    busy: "Một chương trình khác đang dùng cổng {{port}}.",
  },
  access: {
    question: "Mọi người sẽ truy cập Helpovi bằng cách nào?",
    addressUsed: "Một không gian làm việc khác đang dùng địa chỉ này. Chọn hostname khác.",
    invalidHostname: "Nhập hostname như helpovi.example.com, không kèm https://.",
    local: {
      label: "Chỉ máy tính này",
      hint: "http://localhost; khi cần truy cập từ nơi khác, thêm cách truy cập trong Cài đặt > Truy cập từ xa hoặc bằng helpovi connect",
      hint_app:
        "http://localhost; khi cần truy cập từ nơi khác, thêm cách truy cập trong menu Helpovi trên máy tính này",
    },
    lan: {
      label: "Mạng nội bộ",
      hint: "Điện thoại trong cùng mạng mở {{address}}",
      none: "Máy tính này không có địa chỉ mạng nội bộ.",
      passkeys:
        "Trình duyệt chỉ cho dùng khóa truy cập và thông báo qua HTTPS hoặc trên localhost. Với địa chỉ mạng nội bộ, hãy đăng nhập bằng mật khẩu.",
    },
    cloudflare: {
      label: "Cloudflare Tunnel (đề xuất khi truy cập từ nơi khác)",
      hint: "Địa chỉ https cố định trên tên miền của bạn, không phải mở cổng; cần tài khoản Cloudflare có tên miền đó",
      hostname: "Địa chỉ trên tên miền của bạn",
      downloading: "Đang tải cloudflared xuống",
      downloaded: "Đã tải cloudflared xuống",
      needsLogin:
        "Đăng nhập Cloudflare cần có trình duyệt. Chạy helpovi connect trong cửa sổ dòng lệnh, hoặc chọn cách dùng token (cloudflare-token).",
      loginNote:
        "Trang Cloudflare sẽ mở trong trình duyệt: đăng nhập, chọn tên miền rồi cho phép. Nếu trình duyệt không mở, hãy mở liên kết mà cloudflared in ra.",
      loginFailed: "Chưa đăng nhập xong Cloudflare.",
      downloadFailed: "Không tải được cloudflared xuống.",
      creating: "Đang thiết lập tunnel",
      tunnelFailed: "Không thiết lập được tunnel.",
      routing: "Đang trỏ địa chỉ đến tunnel",
      recordExists: "{{host}} đang trỏ đến nơi khác. Chuyển sang trỏ đến tunnel này?",
      routeFailed: "Không tạo được bản ghi DNS.",
    },
    cloudflareToken: {
      label: "Cloudflare Tunnel bằng token",
      hint: "Tạo tunnel trong bảng điều khiển Cloudflare rồi dán token; không cần trình duyệt trên máy này",
      steps:
        "1. Trong bảng điều khiển Cloudflare: Zero Trust > Networks > Tunnels > Create a tunnel (Cloudflared).\n2. Thêm một public hostname và đặt service là {{service}}\n3. Sao chép token trong lệnh cài đặt hiện ở đó (chuỗi dài sau --token).",
      token: "Token của tunnel",
      invalid: "Có vẻ đây không phải là token của tunnel.",
    },
    tailscale: {
      label: "Tailscale (mạng riêng)",
      ready: "Các thiết bị trong tailnet của bạn mở https://{{name}}",
      stopped: "Đã cài đặt Tailscale nhưng chưa kết nối. Chạy tailscale up trước.",
      missing: "Chưa cài đặt Tailscale (tailscale.com/download).",
      serving: "Đang bật địa chỉ tailnet",
      serveFailed:
        "tailscale serve không chạy được. Có thể cần bật HTTPS cho tailnet trong trang quản trị Tailscale; nếu không dùng sudo, hãy chạy một lần: sudo tailscale set --operator=$USER",
    },
    proxy: {
      address:
        "Địa chỉ IP của máy chạy proxy (Helpovi chỉ tin proxy này khi xác định ai đang truy cập)",
      invalidAddress: "Nhập địa chỉ IP, ví dụ 192.168.1.10.",
      label: "Tên miền và reverse proxy của riêng bạn",
      hint: "Caddy, nginx, Traefik hoặc proxy khác đứng trước máy tính này",
      url: "Địa chỉ mọi người sẽ mở",
      invalid: "Nhập địa chỉ đầy đủ, ví dụ https://helpovi.example.com.",
      remote:
        "Proxy có chạy trên máy khác không? Nếu có, Helpovi sẽ nhận kết nối từ mạng, không chỉ từ máy tính này.",
      snippet: "Cấu hình proxy (cũng được lưu trong {{folder}})",
    },
  },
  app: {
    installing: "Đang cài đặt Helpovi",
    installed: "Đã cài đặt Helpovi {{folder}}",
  },
  plugin: {
    enabling: "Đang bật plugin Hermes của Helpovi",
    enabled: "Đã bật plugin",
    keptFolder: "Thư mục plugin được giữ nguyên",
    keptFolderNote:
      "Hermes đã có sẵn thư mục plugins/helpovi riêng nên thư mục đó được giữ nguyên. Muốn dùng plugin của phiên bản này, hãy xóa thư mục đó rồi chạy lại.",
    reloading: "Đang nạp plugin mới vào Hermes",
    reloaded_one: "Hermes đang chạy plugin mới cho {{count}} Bot",
    reloaded_other: "Hermes đang chạy plugin mới cho {{count}} Bot",
    noGateway: "Gateway của Hermes không chạy; plugin mới sẽ được nạp khi gateway khởi động",
    notReloaded: "Hermes vẫn dùng plugin cũ",
    reloadFailed:
      "Hermes vẫn dùng plugin cũ cho {{bots}} đến khi gateway khởi động lại (hermes gateway restart).",
    reloadFailed_app:
      "Hermes vẫn dùng plugin cũ cho {{bots}} đến khi gateway khởi động lại, chẳng hạn khi khởi động lại máy tính này.",
  },
  gateway: {
    installing: "Đang thiết lập gateway của Hermes thành dịch vụ",
    installed: "Dịch vụ gateway của Hermes đã sẵn sàng",
    failed:
      "Không thiết lập được dịch vụ gateway của Hermes; máy chủ Helpovi sẽ khởi động gateway khi cần",
    stopping: "Đang dừng gateway Hermes của các Bot Helpovi",
    stopped: "Đã dừng gateway của Hermes",
    notStopped: "Gateway của Hermes chưa dừng; các Bot vẫn làm việc cho đến khi gateway tắt",
    checking: "Đang kiểm tra kết nối giữa Helpovi và Hermes",
    reachable: "Helpovi đã kết nối được với Hermes",
    unreachable: "Helpovi không kết nối được với Hermes",
    reasonTitle: "Hermes báo gì",
    repairLater:
      "Bot chưa trả lời được khi Helpovi chưa kết nối được với Hermes. Sau khi xử lý nguyên nhân ở trên, chạy helpovi repair để kiểm tra và khắc phục kết nối.",
    repairLater_app:
      "Bot chưa trả lời được khi Helpovi chưa kết nối được với Hermes. Sau khi xử lý nguyên nhân ở trên, mở menu Helpovi trên máy tính này > Khắc phục kết nối với Hermes để kiểm tra và khắc phục.",
  },
  service: {
    installing: "Đang thiết lập dịch vụ nền",
    installed: "Dịch vụ đã sẵn sàng ({{manager}})",
    starting: "Đang khởi động Helpovi",
    started: "Đã khởi động Helpovi",
    unavailable: "Máy tính này không có trình quản lý dịch vụ nền; hãy tự khởi động Helpovi.",
    linger:
      "Dịch vụ của {{user}} sẽ dừng khi đăng xuất. Để Helpovi tiếp tục chạy, hãy chạy một lần: sudo loginctl enable-linger {{user}}",
    lingerOn: "Helpovi vẫn chạy sau khi bạn đăng xuất",
    runYourself: "Khởi động Helpovi bằng",
  },
  health: {
    waiting: "Đang đợi máy chủ phản hồi",
    up: "Máy chủ đã phản hồi (v{{version}})",
    timeout: "Máy chủ không phản hồi trong 90 giây",
    failed: "Helpovi không khởi động được.",
    logsTitle: "Xem nguyên nhân bằng",
  },
  done: {
    title: "Helpovi đã sẵn sàng",
    open: "Mở {{url}}",
    addresses: "Bạn cũng có thể mở tại:",
    ownerLink:
      "Tạo tài khoản chủ sở hữu của không gian làm việc tại liên kết này; liên kết đã có sẵn mã thiết lập:",
    ownerCode: "Mã thiết lập, nếu bạn tự nhập địa chỉ: {{code}}",
    model: "Sau đó ứng dụng sẽ hỏi tài khoản mô hình, và Bot đầu tiên đợi bạn trong đoạn chat.",
    connectLater: "Để truy cập từ điện thoại hoặc nơi khác: helpovi connect",
    outro: "Xong.",
  },
  onboard: {
    title: "Helpovi {{version}}",
    again:
      "Helpovi {{version}} đã được cài đặt trong {{home}}. Lần chạy này giữ dữ liệu của không gian làm việc và chỉ thay đổi những gì bạn chọn.",
    applying: "Đang cài đặt",
    stopped: "Đã dừng cài đặt.",
  },
  doctor: {
    title: "Kiểm tra Helpovi",
    noInstall: "Chưa cài đặt Helpovi trong {{home}} (helpovi onboard).",
    noInstall_app: "Chưa cài đặt Helpovi trong {{home}}.",
    done: "Đã kiểm tra xong; không có gì thay đổi.",
  },
  status: {
    title: "Bản cài đặt",
    version: "Phiên bản {{version}} ({{root}})",
    address: "Địa chỉ: {{url}}",
    access: "Cách truy cập: {{kind}}",
    workspace: "Thư mục làm việc: {{path}}",
    hermes: "Hermes: {{bin}}, thư mục dữ liệu {{home}}",
    server: "Dịch vụ máy chủ: {{state}}",
    tunnel: "Dịch vụ tunnel: {{state}}",
    noService: "Không có dịch vụ nền; được khởi động thủ công",
    up: "Có phản hồi (v{{version}})",
    down: "Không phản hồi",
    ownerLink: "Tạo tài khoản chủ sở hữu (đến khi có tài khoản đầu tiên): {{link}}",
    memory: "Bộ nhớ (Honcho): {{url}}, {{state}}",
    memoryUp: "đang chạy",
    memoryDown: "đã dừng",
    memoryUnknown: "Docker không phản hồi",
    kinds: {
      local: "chỉ máy tính này",
      lan: "mạng nội bộ",
      cloudflare: "Cloudflare Tunnel",
      "cloudflare-token": "Cloudflare Tunnel bằng token",
      tailscale: "Tailscale",
      proxy: "tên miền và reverse proxy riêng",
    },
  },
  manage: {
    notInstalled: "Chưa cài đặt Helpovi trong {{home}} (helpovi onboard).",
    notInstalled_app: "Chưa cài đặt Helpovi trong {{home}}.",
    noService: "Bản cài đặt này không có dịch vụ nền; hãy chạy bằng helpovi serve.",
    noService_app:
      "Bản cài đặt này chạy không có dịch vụ nền nên ứng dụng không khởi động hay dừng được.",
    started: "Đã khởi động",
    stopped: "Đã dừng",
    restarted: "Đã khởi động lại",
    restartYourself: "Khởi động lại helpovi serve đang chạy để dùng phiên bản mới.",
    restartYourself_app: "Khởi động lại Helpovi tại nơi đang chạy để dùng phiên bản mới.",
  },
  memory: {
    ask: "Thiết lập bộ nhớ trên máy tính này? Helpovi sẽ tải Honcho, dịch vụ bộ nhớ, xuống Docker ngay bây giờ và khởi động khi bạn chọn mô hình cho bộ nhớ trong ứng dụng.",
    preparing: "Đang tải Honcho cho bộ nhớ xuống (lần đầu mất vài phút)",
    prepared: "Đã tải Honcho cho bộ nhớ xuống",
    turnOn:
      "Để bật bộ nhớ, mở Cài đặt > Bộ nhớ trong ứng dụng, chọn mô hình cho bộ nhớ rồi nhấn “Thiết lập bộ nhớ”.",
    elsewhere:
      "Bộ nhớ chạy trên Honcho. Helpovi tự thiết lập được Honcho trên Linux và macOS; ở đây, hãy mở Cài đặt > Bộ nhớ trong ứng dụng để kết nối một Honcho bạn đang chạy.",
    docker: {
      missing:
        "Bộ nhớ chạy trên Honcho trong Docker, nhưng máy tính này chưa có Docker. Cài đặt Docker kèm Compose, rồi thiết lập bộ nhớ trong Cài đặt > Bộ nhớ của ứng dụng.",
      stopped:
        "Bộ nhớ chạy trên Honcho trong Docker, nhưng Docker không chạy. Khởi động Docker, rồi thiết lập bộ nhớ trong Cài đặt > Bộ nhớ của ứng dụng.",
      denied:
        "Bộ nhớ chạy trên Honcho trong Docker, nhưng Docker từ chối tài khoản này. Thêm tài khoản vào nhóm docker, rồi thiết lập bộ nhớ trong Cài đặt > Bộ nhớ của ứng dụng.",
    },
    problems: {
      unsupported: "Helpovi chỉ tự thiết lập Honcho cho bộ nhớ trên Linux và macOS.",
      noDocker: "Chưa có Docker kèm Compose.",
      dockerStopped: "Docker không chạy.",
      dockerDenied: "Docker từ chối tài khoản này.",
      portsBusy: "Một chương trình khác đang chiếm các cổng mà Honcho của bộ nhớ cần.",
      download:
        "Không tải được Honcho cho bộ nhớ xuống; hãy thử lại trong Cài đặt > Bộ nhớ của ứng dụng.",
      start: "Honcho của bộ nhớ không khởi động được.",
      timeout: "Honcho của bộ nhớ không phản hồi kịp.",
      database: "Không đọc hoặc ghi được cơ sở dữ liệu của bộ nhớ.",
    },
    failed:
      "Không chuẩn bị được Honcho cho bộ nhớ; hãy thử lại trong Cài đặt > Bộ nhớ của ứng dụng.",
    updating: "Đang cập nhật Honcho của bộ nhớ",
    updated: "Honcho của bộ nhớ đã là bản mới nhất",
    updateFailed: "Chưa cập nhật được Honcho của bộ nhớ",
    updateFailedNote:
      "Honcho của bộ nhớ vẫn chạy phiên bản cũ. Kiểm tra xem Docker có đang chạy không rồi cập nhật lại.",
  },
  update: {
    title: "Đang cập nhật Helpovi",
    done: "Đã cập nhật.",
    same: "Helpovi {{version}} đang chạy đúng bản này rồi.",
    older:
      "Gói này là phiên bản {{version}}, cũ hơn phiên bản {{installed}} đang cài. Để quay lại phiên bản trước, dùng helpovi rollback.",
    older_app:
      "Ứng dụng này là phiên bản {{version}}, cũ hơn phiên bản {{installed}} đang cài. Để quay lại, mở menu Helpovi trên máy tính này > Quay lại phiên bản trước.",
    busy: "Đang sao lưu hoặc khôi phục. Hãy cập nhật sau khi xong.",
    checkTitle: "Đang kiểm tra bản cập nhật lên Helpovi {{version}}",
    checkInstalled: "Cài đặt được các gói phần mềm của phiên bản mới",
    checkBefore: "Trước khi cập nhật",
    checkOneWay:
      "Bản cập nhật này cấp danh tính mới cho các Bot, và khi đã cập nhật xong thì helpovi rollback không hoàn tác được. Hãy tạo một bản sao ổ đĩa của máy tính này trước.",
    checkHermes: "Bản cập nhật cũng đưa Hermes lên phiên bản mới nhất và không quay lại được.",
    checkUntried:
      "Lần kiểm tra này không thử được việc khởi động phiên bản mới. Nếu phiên bản mới không khởi động được, quá trình cập nhật sẽ đưa phiên bản hiện tại trở lại.",
    checkDone:
      "Bản cập nhật chạy tốt trên bản sao dữ liệu của bạn. Không có gì thay đổi: Helpovi {{version}} vẫn chạy bình thường. Chạy helpovi update để cài đặt.",
    checkFailed:
      "Nếu cập nhật thật, quá trình sẽ dừng ở đây. Không có gì thay đổi: Helpovi {{version}} vẫn chạy bình thường.",
    diskFilled:
      "Ổ đĩa bị đầy trong lúc lưu cơ sở dữ liệu của bộ nhớ. Hãy giải phóng dung lượng rồi cập nhật lại.",
    noRoom: "Bản cập nhật cần {{needed}} trống trên ổ đĩa này, hiện chỉ còn {{free}}.",
    hermesNeeded:
      "Phiên bản này cần Hermes {{min}} trở lên, trong khi máy đang có {{version}}. Hermes sẽ được cập nhật sau khi phiên bản mới được thử trên một bản sao dữ liệu của bạn.",
    hermesOld:
      "Hermes vẫn ở phiên bản {{version}}, trong khi phiên bản Helpovi này cần {{min}} trở lên. Helpovi chưa thay đổi gì. Hãy cập nhật Hermes rồi cập nhật lại Helpovi.",
    hermesUntested:
      "Phiên bản Helpovi này chưa được thử với Hermes {{version}}; bản mới nhất đã thử là {{tested}}. Xem phần nào của Helpovi bị ảnh hưởng trong Cài đặt > Máy chủ.",
    stopping: "Đang dừng máy chủ",
    stopped: "Đã dừng máy chủ",
    saving: "Đang lưu nguyên trạng cơ sở dữ liệu",
    saved: "Đã lưu cơ sở dữ liệu vào {{file}}",
    savingMemory: "Đang lưu cơ sở dữ liệu của bộ nhớ",
    memorySaved: "Đã lưu cơ sở dữ liệu của bộ nhớ vào {{file}}",
    memoryNotSaved:
      "Không lưu được cơ sở dữ liệu của bộ nhớ nên lần này bộ nhớ giữ phiên bản hiện tại.",
    memoryKept: "Bộ nhớ giữ phiên bản hiện tại vì chưa lưu được cơ sở dữ liệu trước đó.",
    trying: "Đang thử các thay đổi cơ sở dữ liệu của phiên bản mới trên một bản sao",
    tried_one: "{{count}} thay đổi cơ sở dữ liệu áp dụng được, không có lỗi",
    tried_other: "{{count}} thay đổi cơ sở dữ liệu áp dụng được, không có lỗi",
    noChanges: "Phiên bản này không thay đổi gì trong cơ sở dữ liệu",
    transferring: "Đang xác minh danh tính Bot và dữ liệu của không gian làm việc",
    transferred: "Đã xác minh dữ liệu của không gian làm việc và liên kết với Bot",
    incompatible: "Bản này không mở được một số không gian làm việc. Hãy chọn bản hỗ trợ tất cả.",
    protected:
      "Bản cài đặt này còn chứa các không gian làm việc khác. Hãy gỡ mà không xóa dữ liệu của chúng.",
    savedTransfer:
      "Đã có một cơ sở dữ liệu trước đó cho bản này. Các tệp khôi phục được giữ nguyên.",
    uncertain:
      "Có dữ liệu không xác minh được. Hãy dùng đúng bản cài đặt Hermes, lịch sử Bot và thư mục làm việc ban đầu.",
    unverified: {
      home: "{{subject}} không giống như lúc thiết lập bản cài đặt này. Hãy đưa thư mục dữ liệu Hermes, liên kết plugin và thư mục làm việc ban đầu về chỗ cũ rồi cập nhật lại.",
      renamed:
        "Bot {{subject}} trước đây có tên khác nên không phân biệt được bản ghi cũ của Bot này với bản ghi của Bot khác.",
      older:
        "{{subject}} cũ hơn Bot mang tên đó nên có thể thuộc về một Bot trước đây. Thư mục dữ liệu Hermes được sao chép hoặc khôi phục cũng trông mới hơn các bản ghi bên trong.",
      history:
        "Những thao tác được ghi cho Bot {{subject}} nằm trong lịch sử của một Bot khác nên có thể thuộc về Bot đó.",
      folder:
        "{{subject}} là một liên kết. Hãy thay liên kết bằng chính thư mục đó rồi cập nhật lại.",
      database: "Cơ sở dữ liệu này không phải do một phiên bản đã phát hành tạo ra ({{subject}}).",
      record: "Không đọc được bản ghi này: {{subject}}.",
      changed: "{{subject}} đã thay đổi trong lúc cập nhật. Hãy cập nhật lại.",
    },
    deletedBots: "Bản ghi và tệp của các Bot đã xóa được giữ lại dưới danh tính riêng: {{names}}.",
    severalPeople:
      "Giờ mỗi người có đoạn chat riêng. Chủ sở hữu đầu tiên giữ các đoạn chat từ trước đến nay, còn mọi tài khoản khác được chat với mọi Bot và giao việc cho Bot. Thay đổi trong Cài đặt > Thành viên.",
    unclaimed_one:
      "Không rõ ai đã đặt {{count}} việc định kỳ hoặc thẻ nên tạm thời chúng chỉ đọc chứ không thay đổi gì. Mở từng mục rồi lưu lại để chúng làm việc thay bạn.",
    unclaimed_other:
      "Không rõ ai đã đặt {{count}} việc định kỳ hoặc thẻ nên tạm thời chúng chỉ đọc chứ không thay đổi gì. Mở từng mục rồi lưu lại để chúng làm việc thay bạn.",
    trialFailed: "Các thay đổi cơ sở dữ liệu của phiên bản mới bị lỗi trên bản sao",
    stoppedBy: "Nguyên nhân dừng cập nhật",
    unchanged: "Không có gì thay đổi: Helpovi {{version}} đã chạy lại, dữ liệu vẫn như cũ.",
    stillDown:
      "Không có gì thay đổi, nhưng Helpovi {{version}} không phản hồi khi khởi động lại. Xem nguyên nhân bằng helpovi logs.",
    stillDown_app:
      "Không có gì thay đổi, nhưng Helpovi {{version}} không phản hồi khi khởi động lại. Xem nguyên nhân trong menu Helpovi trên máy tính này > Nhật ký máy chủ.",
    waiting: "Đang đợi Helpovi {{version}} phản hồi",
    noAnswer: "Helpovi {{version}} không phản hồi",
    didNotStart: "Helpovi {{version}} không khởi động được.",
    serverOutput: "Những dòng nhật ký cuối của máy chủ:",
    reverting: "Đang quay lại {{version}} cùng cơ sở dữ liệu trước khi cập nhật",
    reverted:
      "Helpovi {{version}} đã chạy lại, dữ liệu như trước khi cập nhật. Bản cập nhật chưa được áp dụng.",
    revertFailed:
      "Helpovi {{version}} cũng không khởi động được. Cơ sở dữ liệu trước khi cập nhật nằm trong {{file}}. Xem nguyên nhân bằng helpovi logs.",
    revertFailed_app:
      "Helpovi {{version}} cũng không khởi động được. Cơ sở dữ liệu trước khi cập nhật nằm trong {{file}}. Xem nguyên nhân trong menu Helpovi trên máy tính này > Nhật ký máy chủ.",
    cannotRevert: "Không có phiên bản nào trước đó để quay lại. Xem nguyên nhân bằng helpovi logs.",
    cannotRevert_app:
      "Không có phiên bản nào trước đó để quay lại. Xem nguyên nhân trong menu Helpovi trên máy tính này > Nhật ký máy chủ.",
  },
  connect: {
    title: "Cách mọi người truy cập Helpovi",
    address: "Địa chỉ mới",
    done: "Giờ mọi người truy cập Helpovi tại {{url}}.",
  },
  quick: {
    starting: "Đang mở địa chỉ tạm thời",
    ready: "Địa chỉ tạm thời (đến khi nhấn Ctrl+C)",
    temporary:
      "Ai có địa chỉ này cũng mở được trang đăng nhập. Mỗi lần chạy, địa chỉ lại khác; muốn địa chỉ cố định, dùng helpovi connect.",
    closed: "Đã đóng địa chỉ tạm thời.",
  },
  backup: {
    title: "Đang sao lưu Helpovi",
    off: "Sao lưu chưa có khóa khôi phục. Bật trong Cài đặt > Sao lưu của ứng dụng; khóa chỉ hiện một lần.",
    steps: {
      hermes:
        "Đang sao lưu Hermes: mọi Bot cùng cuộc trò chuyện, bộ nhớ, kỹ năng, việc định kỳ và thông tin đăng nhập",
      database: "Đang sao lưu cơ sở dữ liệu và thông tin bí mật của Helpovi",
      memory: "Đang sao lưu cơ sở dữ liệu của bộ nhớ",
      archive: "Đang mã hóa bản sao lưu bằng khóa khôi phục, gồm cả thư mục làm việc",
      folder: "Đang sao chép vào thư mục sao lưu",
      s3: "Đang tải lên kho lưu trữ",
    },
    problems: {
      off: "Sao lưu chưa có khóa khôi phục.",
      notInstalled: "Helpovi chưa được cài đặt ở đây.",
      busy: "Đang có một lần sao lưu hoặc khôi phục khác.",
      changed: "Bot đang làm việc khi sao lưu. Hãy thử lại khi các Bot xong.",
      hermes: "Hermes không tự sao lưu được.",
      database: "Không đọc được cơ sở dữ liệu của Helpovi.",
      archive: "Không ghi được tệp sao lưu. Kiểm tra dung lượng ổ đĩa còn trống.",
    },
    done: "Đã sao lưu: {{file}} ({{size}})",
    missingMachines:
      "Bản sao lưu này thiếu dữ liệu của ít nhất một bản cài đặt Hermes. Kiểm tra kết nối trong Cài đặt > Máy chủ rồi sao lưu lại.",
    missingMemory: "Bản sao lưu này không có cơ sở dữ liệu của bộ nhớ vì Honcho không chạy.",
    missingHermesFiles:
      "Hermes đã bỏ qua một số tệp trong phần của mình; phần còn lại có trong bản sao lưu.",
    missingMemoryElsewhere:
      "Cơ sở dữ liệu của bộ nhớ không nằm trong bản sao lưu này: dịch vụ của bộ nhớ chạy tách khỏi Helpovi. Hãy sao lưu ở nơi dịch vụ đó chạy.",
    otherUser:
      "Lệnh này phải chạy bằng tài khoản hệ thống mà Helpovi đang chạy, nếu không sẽ để lại các tệp Helpovi không đọc được. Trong container, thêm --user hermes ngay sau docker exec hoặc docker compose exec.",
    folderFailed: "Không sao chép được vào thư mục sao lưu.",
    s3Failed: "Không tải được lên kho lưu trữ.",
  },
  restore: {
    title: "Đang khôi phục bản sao lưu",
    noFile: "Không có tệp nào tại {{file}}.",
    askKey: "Khóa khôi phục của bản sao lưu",
    notAKey: "Khóa khôi phục bắt đầu bằng AGE-SECRET-KEY-PQ-1.",
    fetching: "Đang tải xuống bản sao lưu từ kho lưu trữ",
    opening: "Đang mở bản sao lưu",
    opened: "Đã mở bản sao lưu tạo {{date}}",
    wrongKey: "Khóa khôi phục này không mở được bản sao lưu.",
    notABackup: "Tệp này không phải là bản sao lưu của Helpovi, hoặc đã bị hỏng.",
    otherVersion:
      "Bản sao lưu này do một phiên bản Helpovi hoặc Hermes mới hơn tạo nên không thay đổi gì. Hãy cập nhật Helpovi ở đây trước, rồi khôi phục.",
    otherAccess:
      "Helpovi này đã có tài khoản và khác với tài khoản trong bản sao lưu nên không thay đổi gì. Khôi phục bản sao lưu vào một Helpovi mới, trống trước khi có người tạo tài khoản ở đó.",
    nextStart:
      "Bản sao lưu đã được kiểm tra và sẵn sàng. Helpovi dừng ngay và sẽ đưa bản sao lưu vào khi container khởi động lại. Nếu sau một phút container không tự khởi động, hãy tự khởi động. Nhật ký của container cho biết khi khôi phục xong.",
    nextStartUndo: "Để hoàn tác sau này, khôi phục {{file}} bằng cùng khóa khôi phục.",
    summaryTitle: "Trong bản sao lưu",
    summary: "Tạo {{date}} bằng Helpovi {{helpovi}} với Hermes {{hermes}}.",
    summaryMemory: "Có cơ sở dữ liệu của bộ nhớ.",
    summaryNoMemory: "Không có cơ sở dữ liệu của bộ nhớ.",
    undoPoint: "Đang sao lưu bản cài đặt này trước để có thể hoàn tác",
    undoPointMade: "Bản cài đặt này đã được sao lưu vào {{file}}",
    stopping: "Đang dừng Helpovi và các Bot",
    steps: {
      hermes: "Đang khôi phục Hermes: mọi Bot cùng cuộc trò chuyện, bộ nhớ và thông tin đăng nhập",
      database: "Đang khôi phục cơ sở dữ liệu và khóa bí mật của Helpovi",
      workspace: "Đang khôi phục thư mục làm việc",
      memory: "Đang khôi phục cơ sở dữ liệu của bộ nhớ và khởi động Honcho",
    },
    hermesNote: "Hermes đã bỏ qua một số tệp:",
    hermesRefused:
      "Hermes từ chối bản sao lưu và chưa khôi phục gì. Bản cài đặt này không thay đổi.",
    unchanged: "Helpovi đã chạy lại như trước.",
    startYourself:
      "Hãy tự khởi động lại Helpovi: bản cài đặt này không có dịch vụ để tự khởi động.",
    workspaceAside: "Thư mục làm việc cũ ở đây giờ là {{folder}}.",
    memoryFailed:
      "Không khôi phục được Honcho của bộ nhớ: {{problem}} Bot không dùng được bộ nhớ đến khi Honcho chạy lại.",
    done: "Đã khôi phục. Để hoàn tác, khôi phục {{file}} bằng cùng khóa khôi phục.",
    failed: "Quá trình khôi phục dừng giữa chừng.",
    undo: "Mới khôi phục được một phần bản sao lưu. Để quay lại như trước, khôi phục {{file}} bằng cùng khóa khôi phục.",
  },
  rollback: {
    incompatible:
      "Phiên bản này không đọc được ID Bot của không gian làm việc. Hãy khôi phục phiên bản trước cùng cơ sở dữ liệu và thư mục làm việc của phiên bản đó.",
    newerData:
      "Không thay đổi gì. Phiên bản bạn đang chạy đã đổi dữ liệu nên phiên bản trước không dùng được dữ liệu ở dạng hiện tại.",
    askData:
      "Phiên bản này đã đổi dữ liệu, nên khi quay lại phiên bản trước, dữ liệu cũng trở về như lúc {{at}}. Những gì ghi trong Helpovi từ đó đến nay sẽ bị mất. Một bản sao của cơ sở dữ liệu hôm nay được giữ lại. Quay lại phiên bản trước?",
    askMemory:
      "Phiên bản này đã đổi bộ nhớ của Bot, nên khi quay lại phiên bản trước, bộ nhớ cũng trở về như lúc {{at}}. Những gì Bot học được từ đó đến nay sẽ bị mất. Quay lại phiên bản trước?",
    askBoth:
      "Phiên bản này đã đổi dữ liệu và bộ nhớ của Bot, nên khi quay lại phiên bản trước, cả hai cũng trở về như lúc {{at}}. Những gì ghi trong Helpovi và những gì Bot học được từ đó đến nay sẽ bị mất. Một bản sao của cơ sở dữ liệu hôm nay được giữ lại. Quay lại phiên bản trước?",
    withData:
      "Để vẫn quay lại phiên bản trước với dữ liệu như lúc {{at}}, chạy helpovi rollback --data. Những gì ghi từ đó đến nay sẽ bị mất; dữ liệu đang dùng hôm nay được cất riêng.",
    stopFirst: "Không thay đổi gì. Hãy dừng Helpovi trước, rồi chạy lại lệnh này.",
    dataBack: "Dữ liệu trước khi cập nhật đã trở lại. Cơ sở dữ liệu vừa dùng được giữ ở {{kept}}",
    dataFailed:
      "Không đưa được dữ liệu trước khi cập nhật trở lại nên phiên bản này được giữ nguyên.",
    memory: "Đang đưa bộ nhớ trước khi cập nhật trở lại",
    memoryBack: "Bộ nhớ đã trở lại như trước khi cập nhật",
    memoryFailed:
      "Không đưa được bộ nhớ về phiên bản trước. Bot vẫn làm việc khi không có bộ nhớ; dữ liệu bộ nhớ trước khi cập nhật nằm ở {{file}}",
    none: "Không có phiên bản nào trước đó để quay lại.",
    done: "Đã quay lại {{folder}}.",
  },
  repair: {
    title: "Đang khắc phục kết nối giữa Helpovi và Hermes",
    noVersion:
      "Bản cài đặt này không còn phiên bản nào để khắc phục; chạy helpovi onboard để cài đặt lại.",
    noVersion_app:
      "Bản cài đặt này không còn phiên bản nào để khắc phục; để cài đặt lại, mở menu Helpovi trên máy tính này > Chạy lại quá trình cài đặt.",
    moved: "Helpovi giờ chạy Hermes từ {{to}} (trước đây là {{from}})",
    gateway: "Đang cập nhật dịch vụ gateway của Hermes",
    gatewayStarted: "Dịch vụ gateway của Hermes đã được cập nhật và đang chạy",
    gatewayFailed: "Dịch vụ gateway của Hermes không khởi động được",
    noGatewayService:
      "Thư mục dữ liệu Hermes này không có dịch vụ gateway; máy chủ Helpovi sẽ khởi động gateway",
    memory: "Đang khởi động lại bộ nhớ",
    memoryStarted: "Bộ nhớ đã chạy lại",
    memoryFailed: "Không khởi động được bộ nhớ. {{reason}}",
    done: "Đã khắc phục: Helpovi kết nối được với Hermes.",
    notDone:
      "Helpovi vẫn không kết nối được với Hermes; xem nguyên nhân trong phần Hermes báo ở trên.",
    stopped: "Đã dừng khắc phục.",
  },
  uninstall: {
    purgeQuestion:
      "Xóa {{home}} cùng cơ sở dữ liệu của không gian làm việc, khóa bí mật và thư mục dữ liệu Hermes của Helpovi? Bạn sẽ không hoàn tác được.",
    keptData:
      "Đã gỡ. Dữ liệu của không gian làm việc vẫn nằm trong {{home}}; chạy helpovi onboard để dùng lại.",
    keptData_app:
      "Đã gỡ. Dữ liệu của không gian làm việc vẫn nằm trong {{home}}; cài đặt lại Helpovi trên máy tính này để dùng lại.",
    purged: "Đã gỡ cùng toàn bộ dữ liệu.",
  },
};
