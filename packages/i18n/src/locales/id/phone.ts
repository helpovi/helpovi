import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Masuk sebagai {{name}}",
    workspaces: "Ruang kerja Anda",
    remove: "Hapus dari ponsel ini",
    connected: "{{host}} adalah Novogent.",
    offline: "{{host}} tidak menjawab. Periksa koneksi Anda, atau apakah server menyala.",
    serverTooOld: {
      title: "Ruang kerja ini perlu diperbarui",
      body: "{{host}} menjalankan Novogent yang lebih lama daripada yang didukung aplikasi ini. Pemiliknya bisa memperbaruinya di web, di Pengaturan, Server.",
    },
    appTooOld: {
      title: "Aplikasi ini perlu diperbarui",
      reopen:
        "{{host}} menjalankan Novogent yang lebih baru dan menyediakan pembaruannya. Tutup aplikasi lalu buka lagi.",
      install:
        "{{host}} menjalankan Novogent yang lebih baru daripada yang didukung aplikasi ini. Instal aplikasi terbaru, lalu buka lagi.",
    },
  },
  signIn: {
    title: "Masuk ke {{host}}",
    waiting: "Masuk di sana dan setujui kode ini. Aplikasi masuk sendiri.",
    wrongPassword: "Email atau kata sandi salah.",
    tooMany: "Terlalu banyak percobaan. Tunggu semenit lalu coba lagi.",
    denied: "Login ditolak di browser.",
    expired: "Kode kedaluwarsa sebelum disetujui. Coba lagi.",
    failed: "Login gagal. Periksa koneksi lalu coba lagi.",
  },
  pair: {
    scan: "Pindai kode",
    where:
      "Di komputer tempat Anda sudah masuk, buka Pengaturan, Login dan keamanan, lalu tampilkan kode.",
    body: "Lanjutkan hanya jika Anda baru saja memindai kode dari Novogent milik Anda sendiri.",
    noCamera:
      "Aplikasi tidak boleh memakai kamera. Izinkan di pengaturan ponsel, atau masukkan alamatnya.",
    unreachable: "{{host}} tidak menjawab. Pastikan ponsel online dan bisa menjangkaunya.",
    used: "Kode ini sudah kedaluwarsa atau sudah dipakai. Tampilkan kode baru lalu pindai.",
    other:
      "Kode ini untuk akun lain di {{host}}. Untuk ganti akun di ponsel ini, keluar dulu di sana.",
    failed: "Login gagal. Coba lagi.",
  },
  lock: {
    title: "Kunci aplikasi",
    body: "Aplikasi meminta wajah, sidik jari, atau kode sandi saat Anda kembali, dan pengalih aplikasi menyembunyikan isinya.",
    bodyAndroid:
      "Aplikasi meminta wajah, sidik jari, atau kunci layar saat Anda kembali. Pengalih aplikasi menyembunyikan isinya, dan tangkapan layar aplikasi dinonaktifkan.",
    noPasscode: "Atur dulu kunci layar di pengaturan ponsel.",
    locked: "Novogent terkunci",
    unlock: "Buka kunci",
    ask: "Buka kunci Novogent",
  },
  files: {
    from: "Dari mana?",
    library: "Foto dan video",
    camera: "Ambil foto",
    documents: "File",
    paste: "Tempel gambar",
    noPicture: "Tidak ada gambar di papan klip.",
    noCamera: "Aplikasi tidak boleh memakai kamera. Izinkan di pengaturan ponsel.",
    notRead: "File itu gagal dibaca. Coba lagi.",
    sending: "{{percent}}%",
    share: "Simpan atau bagikan",
    shareNamed: "Simpan atau bagikan {{name}}",
    openElsewhere: "Buka di aplikasi lain",
    noApp: "Tidak ada aplikasi di ponsel ini yang membuka {{name}}.",
    refused: "Anda tidak boleh membuka file ini.",
    options: "Filter dan urutkan",
    seek: "Posisi di {{name}}",
    zoom: "Cubit atau ketuk dua kali untuk melihat lebih dekat.",
  },
  push: {
    blocked:
      "Ponsel Anda memblokir notifikasi Novogent. Izinkan di pengaturan ponsel, lalu aktifkan ini.",
    noPush: "Ponsel ini gagal mendaftar notifikasi ke Google Play. Coba lagi nanti.",
    general: "Ada kabar untuk Anda. Buka Novogent untuk melihatnya.",
    sending: "Mengirim jawaban Anda",
    failed: "Jawaban Anda tidak diterima. Buka Novogent untuk menjawab.",
    gone: "Hal yang dimaksud notifikasi ini sudah tidak ada.",
    channel: {
      requests: "Permintaan dan keputusan",
      messages: "Pesan",
      calls: "Panggilan tak terjawab",
      routines: "Rutinitas",
      company: "Pekerjaan dan anggaran",
    },
  },
  progress: {
    channel: "Bot yang bekerja",
    stopping: "Berhenti",
    failed: "Gagal menghentikan. Buka Novogent",
  },
  board: {
    choose: "Pilih",
  },
  chat: {
    select: "Pilih teks",
    selectHint: "Tahan satu kata lalu seret sampai kata terakhir yang diinginkan.",
    emojiHint: "Ketik emoji apa pun dari keyboard Anda.",
  },
  groups: {
    link: {
      title: "Ponsel ini tidak mengenal ruang kerja itu",
      body: "Tautan ini milik {{host}}. Tambahkan ruang kerja itu dan masuk, lalu buka tautannya lagi.",
    },
  },
  cards: {
    frameAsks: "Biarkan halaman ini lanjut?",
    frameOpens: "Buka alamat ini?",
    frameSends: "Kirim ini ke Bot?",
    frameYes: "Lanjutkan",
  },
  company: {
    moveUnder: "Pindah ke bawah orang lain",
    moved: "{{name}} sekarang melapor ke {{to}}.",
    movedToTop: "{{name}} sekarang tidak melapor ke siapa pun.",
  },
  abilities: {
    toApp: "Kembali ke aplikasi untuk menyelesaikan login ke {{service}}.",
    openApp: "Buka aplikasi",
    shareCode: "Simpan atau bagikan kode",
    codeName: "kode",
    shareFailed: "Kode gagal dibagikan. Coba lagi.",
  },
  settings: {
    textSize: "Mengikuti ukuran teks di pengaturan ponsel.",
    otherPerson: "Orang lain yang masuk di sana. Masuk sebagai diri sendiri.",
    passkeyInBrowser: "Membuka ruang kerja ini di browser ponsel.",
    pairAnother: "Masukkan ponsel lain tanpa mengetik alamat atau kata sandi.",
    sendLink: "Kirim tautan",
    openPhoneSettings: "Buka pengaturan ponsel",
    notifyAlways:
      "Novogent memberi tahu Anda saat Bot selesai, menunggu Anda, atau punya kabar dari rutinitas, meski aplikasi ditutup.",
    notifyWhileOpen:
      "Novogent memberi tahu Anda saat Bot selesai, menunggu Anda, atau punya kabar dari rutinitas, selama aplikasi terbuka. Setelah ditutup, tidak ada yang masuk di sini.",
    notifyUnsupported:
      "Ponsel ini tidak punya layanan Google Play yang mengantarkan notifikasi, jadi tidak ada yang masuk di sini.",
    menuHint:
      "Pindahkan halaman atau grup lewat tombol opsinya. Halaman tersembunyi tetap ada di Lainnya.",
    menuEmpty: "Belum ada halaman. Pindahkan satu ke sini lewat tombol opsinya.",
    menuAllShown: "Semua halaman ada di menu.",
    moveTo: "Pindah ke {{name}}",
    colour: {
      title: "Pilih warna",
      use: "Pakai warna ini",
      hue: "Rona",
      saturation: "Saturasi",
      brightness: "Kecerahan",
    },
  },
  voice: {
    micDenied:
      "Aplikasi tidak boleh memakai mikrofon. Izinkan di pengaturan ponsel. Anda tetap bisa mengetik.",
    paused: "Sesuatu di ponsel Anda mengambil suaranya. Panggilan ditahan.",
    resume: "Lanjutkan panggilan",
    speed: "Kecepatan putar {{speed}}",
    tooLong: "Rekaman ini terlalu panjang untuk diputar di sini. Buka dari File.",
    gestures:
      "Ketuk untuk klik, tahan untuk klik kanan, dan seret untuk memilih. Dua jari menggulir, dan cubit untuk zoom.",
    whole: "Tampilkan seluruh layar",
  },
  apps: {
    saves: "Simpan file ini?",
    noMicrophone:
      "Aplikasi tidak boleh memakai mikrofon. Izinkan di pengaturan ponsel, lalu coba lagi.",
  },
  server: {
    workspaceThere:
      "Ruang kerja ini hanya terbuka di komputer server itu sendiri. Siapkan akses jarak jauh di pengaturannya di sana agar bisa dibuka di sini.",
    copyCode: "Salin kode",
    codeCopied: "Disalin",
    sendThere: "Kirim ke perangkat lain",
    leavingPhone:
      "Ponsel ini akan kehilangan ruang kerja di {{address}}. Setelahnya, buka di sini lewat {{next}}.",
    leavingPhoneThere:
      "Ponsel ini akan kehilangan ruang kerja. Setelahnya ruang kerja hanya terbuka di komputer server itu sendiri, di http://localhost:{{port}}.",
    elsewhere: "Novogent pindah ke alamat baru. Buka di sana sebentar lagi.",
    onlyThere:
      "Novogent sekarang hanya terbuka di komputer server itu sendiri. Pakai alamat ini di sana.",
    notThereYet: "Belum ada yang menjawab di alamat baru dari ponsel ini. Coba lagi sebentar lagi.",
  },
  notFound: {
    title: "Halaman ini tidak ada",
    home: "Ke awal",
  },
};
