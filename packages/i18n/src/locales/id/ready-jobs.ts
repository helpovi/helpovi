import type { Translated } from "../../translation";

export const readyJobs: Translated = {
  title: "Pekerjaan siap pakai",
  intro:
    "Pilih yang ingin dikerjakan. Setiap pekerjaan menunjukkan satu hasil dulu sebelum berjalan sendiri.",
  own: "Yang lain",
  ownIntro: "Pilih Bot dan tulis rutinitas sendiri, atau mulai dari contohnya.",
  loadError: "Saat ini tidak bisa memeriksa akun Bot Anda. Coba lagi.",
  open: "Siap",
  state: {
    ready: "Siap",
    needsMail: "Perlu akun Gmail",
    needsCalendar: "Perlu kalender Google",
    signInMail: "Akun Gmail perlu login baru",
    signInCalendar: "Kalender Google perlu login baru",
    askOwner: "Minta pemilik Helpovi ini untuk menghubungkannya.",
    unread: "Gagal memeriksa akun",
    done: "Sudah disiapkan dengan {{bots}}",
  },
  connect: "Hubungkan",
  choose: "Siapkan",
  show: "Tampilkan",
  jobs: {
    look: {
      name: "Tahu apa yang perlu Anda sebelum ditanya",
      example: "“Pemasok memindahkan pengiriman Kamis ke Senin. Balas?”",
    },
    "mail-important": {
      name: "Dapat kabar soal email penting",
      example: "“Lena Wolf menunggu persetujuan Anda atas kontrak sebelum Jumat.”",
      ask: "Seberapa sering diperiksa?",
    },
    "mail-answers": {
      name: "Siapkan balasan email sebagai draf",
      example: "“3 draf sudah siap. Satu email meminta diskon: putuskan itu dulu.”",
      ask: "Seberapa sering diperiksa?",
    },
    "mail-follow-up": {
      name: "Tindak lanjuti email yang belum dijawab",
      example: "“2 pengingat siap sebagai draf, untuk Marco dan percetakan.”",
      ask: "Setelah berapa hari tanpa jawaban?",
    },
    "mail-sort": {
      name: "Pilah email dengan label",
      example: "“12 email dipilah: 3 perlu dibalas, 9 untuk dibaca.”",
      ask: "Seberapa sering dipilah?",
    },
    "meeting-page": {
      name: "Dapat satu halaman sebelum setiap rapat dengan tamu luar",
      example:
        "“10.00 dengan Ana Ruiz, pembeli. Terakhir Anda menulis hari Selasa. Masih terbuka: daftar harga.”",
      ask: "Berapa lama sebelum rapat?",
    },
    "after-meeting": {
      name: "Ubah catatan rapat menjadi tugas dan draf email",
      example: "“4 tugas dibuat, dan draf untuk Ana berisi yang Anda sepakati.”",
    },
  },
  promise: {
    "mail-important": "Hanya membaca email Anda. Tidak mengirim dan tidak mengubah apa pun.",
    "mail-answers":
      "Menaruh draf di utas dan tidak pernah mengirimnya. Email yang perlu keputusan Anda tidak dibuatkan draf, dan Anda diberi tahu alasannya.",
    "mail-follow-up": "Menaruh draf di utas dan tidak pernah mengirimnya.",
    "mail-sort": "Hanya menambah label. Tidak menghapus, mengarsipkan, atau memindahkan apa pun.",
    "meeting-page":
      "Hanya membaca kalender dan email Anda. Tidak bergabung ke rapat atau merekamnya.",
  },
  every_other: "Setiap {{count}} menit",
  days_other: "{{count}} hari",
  before_other: "{{count}} menit sebelumnya",
  who: "Bot mana yang mengerjakan?",
  styleHint: "Bot menulis seperti yang dikatakan halaman Anda “Cara Anda menulis”.",
  styleOpen: "Buka",
  setup: {
    try: "Tunjukkan satu hasil",
    trying: "Mengerjakan hasil pertama",
    tryingNote:
      "Bot membaca seperti nanti. Tidak ada yang dikirim atau diubah. Ini bisa makan beberapa menit.",
    result: "Inilah yang ditemukan",
    nothing: "Saat ini tidak ada yang perlu dilaporkan. Itu juga hasil yang baik.",
    wouldDo: "Bot juga akan melakukan ini",
    keep: "Aktifkan",
    leave: "Jangan simpan",
    on: "{{name}} aktif.",
    failed: "Gagal menyiapkannya. Tidak ada yang disimpan. Coba lagi.",
    triedReason: "Hasil pertama gagal, jadi tidak ada yang disimpan. {{reason}}",
    triedFailed: "Hasil pertama gagal, jadi tidak ada yang disimpan. Coba lagi.",
    dropFailed:
      "Gagal menghapus rutinitas yang Anda coba. Rutinitas itu nonaktif dan ada di daftar.",
  },
  look: {
    question:
      "Biarkan Bot ini sesekali memeriksa akun yang terhubung dan menangani yang ditemukannya?",
    does: "Bot membaca email, kalender, dan layanan lain yang terhubung. Yang perlu dikerjakan diselesaikan di chat Anda: Bot membalas, memesan jadwal, mengoreksi, dan memberi tahu apa yang dilakukannya.",
    never:
      "Saat memeriksa, Bot hanya membaca, jadi isi email dari orang asing tidak bisa membuatnya bertindak. Sesudahnya Bot bekerja di chat Anda, dengan aturan yang sama seperti biasa.",
    cost: "Setiap pemeriksaan memakai sedikit akun AI Anda, setiap hari.",
    often: "Berapa kali sehari?",
    times_other: "{{count}} kali",
    yes: "Ya, periksa untuk saya",
    started: "Pemeriksaan pertama sudah dimulai. Hasilnya muncul di chat Anda.",
    startFailed: "Gagal mulai memeriksa. Coba lagi.",
    on: "{{bot}} memeriksa akun Anda yang terhubung untuk Anda.",
    stop: "Berhenti memeriksa",
    stopped: "Bot tidak lagi memeriksa akun Anda.",
    stopFailed: "Gagal menghentikan. Coba lagi.",
  },
  leftOut: {
    title_other: "Tidak diangkat ({{count}})",
    raise: "Angkat",
    raiseThis: "Angkat: {{title}}",
    raisedMark: "Diangkat",
    raised: "Sekarang sudah jadi kartu, dan Bot mencari yang serupa.",
    raiseFailed: "Gagal mengangkatnya. Coba lagi.",
    own: "Hanya Anda yang melihat ini",
  },
  after: {
    notes: "Catatan Anda atau transkripnya",
    notesHint: "Tempel di sini. Ini membuka chat tempat Bot langsung mulai.",
    send: "Mulai",
    message:
      "Ini catatan saya dari sebuah rapat. Buat tugas untuk semua yang harus dikerjakan seseorang, dengan siapa yang mengerjakan dan sampai kapan jika catatannya menyebutkan. Jika akun email terhubung, siapkan email tindak lanjut sebagai draf dan jangan kirim satu pun. Beri tahu saya apa yang kamu lewatkan karena catatannya tidak jelas.",
  },
  chatFailed: "Gagal memulai chat. Coba lagi.",
  style: {
    title: "Cara Anda menulis",
    row: "Gaya Anda, jawaban yang pernah Anda berikan, dan aturan Anda, untuk draf para Bot",
    intro:
      "Bot yang menyusun atau membalas email untuk Anda mengikuti halaman ini. Hanya Anda yang bisa membuka dan mengubahnya.",
    own: "Kata-kata Anda sendiri",
    label: "Bagaimana cara Anda menulis?",
    hint: "Cara menyapa, seberapa panjang, dan cara menutup, satu baris masing-masing.",
    save: "Simpan",
    saved: "Tersimpan.",
    failed: "Gagal menyimpan. Coba lagi.",
    loadError: "Saat ini tidak bisa memuat halaman ini. Coba lagi.",
    learn: {
      title: "Belajar dari email yang Anda kirim",
      text: "Helpovi membaca {{count}} percakapan yang sudah Anda jawab, berhenti, lalu menunjukkan yang dipelajarinya. Anda menyimpan, mengubah, atau menghapus tiap bagian. Tidak ada Bot yang memakai apa pun yang belum Anda simpan.",
      privacy:
        "Layanan AI yang dipakai {{bot}} membaca email ini. Helpovi lebih dulu menyembunyikan alamat, angka panjang, dan nama yang dikenalinya, dan tidak menyimpan email.",
      mailbox: "Kotak surat",
      by: "Percakapan yang mana?",
      byLabel: "Sebuah label",
      bySearch: "Sebuah pencarian",
      label: "Label",
      pickLabel: "Pilih label",
      noLabels: "Kotak surat ini tidak punya label. Pakai pencarian.",
      labelsFailed: "Gagal membaca label. Coba lagi atau pakai pencarian.",
      search: "Kata yang dicari",
      searchHint: "Pencarian dari layanan email Anda. Hanya enam bulan terakhir yang dihitung.",
      start: "Baca {{count}} percakapan",
      other: "Pilih percakapan lain",
      unread:
        "Sebagian Bot tidak menjawab, jadi mungkin ada kotak surat yang belum tampil di sini.",
      mailboxesFailed: "Saat ini tidak bisa memeriksa kotak surat Anda. Coba lagi.",
    },
    none: {
      connect: "Belum ada Bot Anda yang punya kotak surat. Hubungkan satu dulu.",
      ask: "Belum ada Bot Anda yang punya kotak surat. Minta hak mengelola salah satunya kepada pemilik, lalu hubungkan kotak surat Anda sendiri.",
      open: "Buka koneksi",
      notOwn:
        "Helpovi tidak bisa memastikan bahwa {{mailbox}} milik Anda, dan hanya orang yang masuk ke kotak surat yang boleh mengizinkannya dibaca. Jika milik Anda, hapus di Koneksi lalu masuk lagi sendiri.",
      notOwnAsk:
        "Orang lain yang masuk ke kotak surat yang dipakai Bot Anda, dan hanya orang itu yang boleh mengizinkannya dibaca. Minta hak mengelola satu Bot kepada pemilik, lalu hubungkan kotak surat Anda sendiri.",
      notOwnConnect:
        "Orang lain yang masuk ke kotak surat yang dipakai Bot Anda, dan hanya orang itu yang boleh mengizinkannya dibaca. Hubungkan kotak surat Anda sendiri di Koneksi.",
      nameless:
        "Bot Anda punya beberapa kotak surat. Beri {{mailbox}} nama di Koneksi, agar yang benar yang dibaca.",
      namelessAsk:
        "Bot Anda punya beberapa kotak surat, dan {{mailbox}} tidak punya nama. Hapus di bawah, lalu hubungkan lagi dengan nama.",
      signIn: "Login ke {{mailbox}} sudah berakhir. Masuk lagi di Koneksi.",
      signInAsk:
        "Login ke {{mailbox}} sudah berakhir. Untuk masuk lagi, Anda perlu hak mengelola Bot ini. Mintalah kepada pemilik.",
    },
    reading: "Membaca sampai {{count}} percakapan. Anda boleh meninggalkan halaman ini.",
    read_other: "{{count}} percakapan dibaca dari {{mailbox}}",
    more: "Baca lagi",
    allRead:
      "Tidak ada lagi yang bisa dibaca di sini. Batasnya {{most}} percakapan dari enam bulan terakhir.",
    nothing: "Tidak ada yang cukup sering muncul untuk dipelajari. Coba label atau pencarian lain.",
    kinds: {
      answer: "Jawaban untuk pertanyaan umum",
      tone: "Cara Anda menulis",
      rule: "Aturan yang disarankan",
    },
    ruleNote: "Aturan baru berlaku setelah Anda menyimpannya.",
    seen_other: "Dari {{count}} percakapan",
    kept: "Disimpan",
    keep: "Simpan",
    keepAll: "Simpan semua baris dan jawaban",
    change: "Ubah",
    drop: "Hapus",
    keepThis: "Simpan: {{text}}",
    changeThis: "Ubah: {{text}}",
    dropThis: "Hapus: {{text}}",
    question: "Pertanyaan",
    answer: "Jawaban",
    text: "Teks",
    cancel: "Batal",
    forget: "Lupakan semua ini",
    forgetNote:
      "Ini menghapus semua yang dipelajari dari email Anda, termasuk yang Anda simpan, dan Bot berhenti belajar dari draf Anda. Kata-kata Anda sendiri tetap ada. Tindakan ini tidak bisa diurungkan.",
    forgetConfirm: "Lupakan semuanya",
    forgotten: "Semua yang dipelajari dari email Anda sudah dihapus.",
    offer: {
      title: "Pelajari cara Anda membalas?",
      text: "Helpovi bisa membaca 30 percakapan yang sudah Anda jawab, agar draf terdengar seperti Anda. Anda memilih yang mana dan memeriksa yang dipelajari. Layanan AI Bot membaca email itu.",
      open: "Lihat caranya",
      notNow: "Nanti saja",
    },
    trouble: {
      signIn: "Login ke kotak surat ini sudah berakhir. Masuk lagi di Koneksi Bot.",
      unreadable: "Layanan email tidak memberi jawaban yang bisa dibaca Helpovi. Coba lagi.",
      account:
        "Yang menjawab adalah kotak surat lain dari yang Anda pilih, jadi Helpovi berhenti dan tidak menyimpan apa pun.",
      signedOut: "Akun AI Bot ini belum masuk. Masuk lagi di Pengaturan, Model.",
      model: "Layanan AI Bot tidak memberi jawaban yang bisa dipakai. Coba lagi.",
      interrupted: "Pembacaan terputus. Coba lagi.",
    },
    refused: {
      held: "Bot ini sekarang tidak bisa bekerja: dijeda atau anggarannya habis.",
      busy: "Sudah ada pembacaan yang berjalan.",
      mailbox: "Kotak surat ini sudah tidak tersedia untuk Anda.",
      limit: "Batas semua pembacaan sudah tercapai.",
    },
  },
  offer: {
    title: "{{bot}} menyarankan sebuah rutinitas",
    accounts: "Memakai {{accounts}}",
    trial:
      "Rutinitas ini menulis kepada seseorang, jadi dimulai dengan uji coba yang tidak mengirim apa pun.",
    what: "Yang akan dilakukan",
    setUp: "Siapkan",
    decline: "Tidak, terima kasih",
    done: "{{name}} sudah disiapkan.",
    declined: "Tidak akan disarankan lagi.",
    over: "Sudah ada yang menjawab ini.",
    failed: "Gagal menyimpan. Coba lagi.",
  },
};
