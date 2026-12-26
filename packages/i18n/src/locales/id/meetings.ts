import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Catatan untuk {{company}}",
  notice:
    "Halo, saya asisten AI dari {{company}} dan saya mencatat panggilan ini untuk orang yang meminta saya. Saya membaca teks otomatis Google dan tidak merekam suara atau video. Jika tidak ingin dicatat, keluarkan saya dari panggilan.",
  title: "Catatan rapat",
  untitled: "Panggilan Google Meet",
  intro:
    "Kirim {{name}} ke panggilan Google Meet yang Anda mulai atau Anda diundang. Setelahnya Anda mendapat ringkasan, keputusan, dan tugas di sini.",
  loadError: "Gagal memuat rapat Anda.",
  setUp: {
    title: "Siapkan {{name}} untuk panggilan",
    body: "{{name}} memerlukan add-on Google Meet untuk Hermes Agent dan browser sendiri. Unduhannya perlu beberapa menit dan tidak dipungut biaya.",
    action: "Siapkan",
    working:
      "Bersiap untuk panggilan. Ini perlu beberapa menit, dan Anda boleh meninggalkan halaman ini.",
    failed:
      "Penyiapan tidak selesai. Pastikan server punya koneksi dan ruang kosong, lalu coba lagi.",
    failedStart: "Gagal memulai penyiapan.",
    owner: "Pemilik harus menyiapkannya dulu. Cukup sekali tekan di halaman ini.",
  },
  unfit: {
    title: "{{name}} tidak bisa bergabung ke panggilan di sini",
    body: "Komputernya, atau versi add-on Google Meet di komputer itu, tidak cocok dengan ini. Pembaruan Novogent mungkin mengembalikannya.",
  },
  away: "Komputer {{name}} saat ini tidak menjawab, jadi tidak bisa bergabung ke panggilan.",
  noRight:
    "Anda bisa membaca catatan Anda di sini. Untuk mengirim {{name}} ke panggilan, Anda perlu hak memberinya tugas.",
  start: {
    title: "Catat sebuah panggilan",
    link: "Tautan Google Meet",
    linkHint: "Satu panggilan sekali waktu, misalnya meet.google.com/abc-defg-hij",
    language: "Bahasa yang dipakai di panggilan",
    action: "Catat",
    failed: "Gagal mengirim {{name}} ke panggilan. Coba lagi.",
    refused: {
      link: "Ini bukan tautan panggilan Google Meet. Salin dari undangan atau dari panggilannya sendiri.",
      busy: "Sebuah Bot sudah berada di panggilan untuk seseorang di sini. Hanya satu panggilan yang dicatat sekali waktu.",
      held: "{{name}} dijeda, atau anggaran bulan ini sudah habis.",
      notReady: "{{name}} belum siap untuk panggilan. Lihat halaman ini lagi sebentar lagi.",
    },
  },
  upcoming: {
    title: "Dari kalender Anda",
    footer: "Panggilan dalam 24 jam ke depan. Pilih satu, lalu tekan “Catat”.",
    none: "Tidak ada panggilan Google Meet dalam 24 jam ke depan.",
    failed: "Gagal membaca kalender Anda.",
    connect: "Hubungkan Google Calendar Anda",
    connectNote: "Setelah itu Anda memilih panggilan di sini tanpa menempel tautannya.",
  },
  facts: {
    title: "Sebelum mulai",
    notice:
      "{{name}} lebih dulu menulis di chat panggilan bahwa panggilan sedang dicatat. Jika tidak bisa menulis, Bot ini keluar dan tidak mencatat.",
    enters:
      "Bot bergabung dengan nama yang menyatakan bahwa ada yang mencatat, dan seseorang di panggilan harus mengizinkannya masuk. Setelah {{minutes}} menit menunggu di pintu, Bot pergi.",
    server:
      "Google Meet bisa menolak server di pusat data. Jika itu terjadi, Anda melihatnya di sini.",
    source:
      "Catatan berasal dari teks otomatis Google sendiri, jadi nama atau angka bisa keliru. Suara atau video tidak direkam.",
    kept: "Kata-kata dari panggilan disimpan {{days}} hari, hanya untuk Anda, lalu dihapus. Layanan AI {{name}} membacanya sekali untuk menulis catatan.",
  },
  list: {
    title: "Panggilan Anda",
    footer:
      "Hanya Anda yang melihatnya. Catatan tetap ada sampai Anda menghapusnya atau Bot dihapus permanen.",
    empty: "Belum ada panggilan.",
  },
  stage: {
    starting: "Bergabung ke panggilan",
    waiting: "Menunggu diizinkan masuk",
    joined: "Memberi tahu peserta panggilan",
    noting: "Mencatat",
    notingFor_other: "Mencatat selama {{count}} menit",
    writing: "Menulis catatan",
    done: "Catatan sudah siap",
    failed: "Catatan gagal ditulis",
    empty: "Tidak ada yang bicara, jadi tidak ada catatan",
    ended: "Berakhir",
  },
  hint: {
    waiting: "Izinkan masuk dari panggilan. Namanya di sana menyatakan bahwa Bot ini mencatat.",
    captions: "Teks otomatis Google tidak aktif, jadi belum ada yang dicatat.",
    language: "Teks otomatis Google tetap dalam bahasa lain dari yang Anda pilih.",
  },
  reason: {
    nobody:
      "Tidak ada yang mengizinkan {{name}} masuk dalam {{minutes}} menit, jadi Bot ini pergi.",
    refused:
      "Google Meet atau tuan rumah menolak {{name}}. Ini bisa terjadi jika komputernya adalah server di pusat data.",
    notice: "{{name}} tidak bisa menulis di chat panggilan, jadi keluar dan tidak mencatat.",
    over: "Semua orang sudah meninggalkan panggilan.",
    left: "{{name}} keluar sebelum panggilan berakhir.",
    removed: "Ada yang mengeluarkan {{name}} dari panggilan.",
    long: "{{name}} keluar setelah {{hours}} jam, waktu terlama di sebuah panggilan.",
    unfit:
      "Add-on Google Meet berubah, dan {{name}} tidak bisa lagi mengumumkan dirinya, jadi tidak bergabung.",
    failed: "Koneksi ke panggilan terputus.",
  },
  trouble: {
    held: "{{name}} dijeda, atau anggaran bulan ini sudah habis. Kata-katanya disimpan, jadi Anda bisa mencoba lagi.",
    signedOut:
      "Layanan AI {{name}} belum punya login untuk ini. Kata-katanya disimpan, jadi Anda bisa mencoba lagi.",
    model: "Layanan AI {{name}} tidak memberi jawaban yang bisa dipakai. Coba lagi.",
    interrupted: "Komputer {{name}} tidak menjawab. Coba lagi.",
  },
  leave: "Keluar sekarang",
  leaveFailed: "{{name}} tidak menerima pesannya. Keluarkan sendiri dari panggilan jika masih ada.",
  open: "Buka catatan",
  close: "Tutup",
  again: "Tulis catatan",
  againFailed: "Gagal mulai menulis. Coba lagi.",
  loadOne: "Gagal memuat panggilan ini.",
  gone: "Panggilan ini sudah tidak ada.",
  summary: "Ringkasan",
  decisions: "Keputusan",
  tasks: {
    title: "Tugas",
    footer:
      "Kartu di papan dilihat semua yang bekerja di sana. Kartu menyebut siapa yang mengambil tugasnya.",
    nobody: "Tidak ada nama yang disebut",
    outside: "{{who}}, tidak di ruang kerja ini",
    add: "Tambah kartu",
    added: "Sudah di papan",
    all_other: "Tambah {{count}} kartu",
    failed: "Gagal menambah kartu. Coba lagi.",
  },
  card: {
    who: "Diambil oleh {{name}}",
    when: "Kapan: {{when}}",
    from: "Dari catatan panggilan: {{title}}",
  },
  words: {
    title: "Yang dibicarakan",
    footer:
      "Disimpan sampai {{date}} hanya untuk Anda. Cadangan yang dibuat sebelumnya masih memuatnya.",
    forget: "Hapus kata-katanya",
    ask: "Hapus yang dibicarakan?",
    body: "Catatan tetap ada. Setelah ini catatan tidak bisa ditulis ulang.",
    failed: "Gagal menghapus kata-katanya.",
  },
  delete: {
    action: "Hapus panggilan ini",
    ask: "Hapus panggilan ini?",
    body: "Catatan dan kata-katanya hilang permanen. Kartu yang Anda tambahkan tetap ada.",
    failed: "Gagal menghapus panggilan.",
    done: "Panggilan dihapus",
  },
};
