import type { Translated } from "../../translation";

export const settings: Translated = {
  title: "Pengaturan",
  loadError: "Saat ini tidak bisa terhubung ke server. Pastikan server berjalan, lalu coba lagi.",
  hermesOffline:
    "Saat ini tidak bisa terhubung ke Hermes. Pastikan Hermes berjalan, lalu coba lagi.",
  repair: {
    intro:
      "Perbaikan akan mencari Hermes lagi, memperbarui layanan gateway-nya, dan memeriksa koneksi. Data ruang kerja tidak berubah.",
    start: "Perbaiki koneksi",
    running: "Memperbaiki…",
    reason: "Pesan dari Hermes",
    done: "Sudah diperbaiki. Helpovi kembali terhubung ke Hermes.",
    restarting: "Sudah diperbaiki. Helpovi sedang dimulai ulang agar perbaikannya berlaku…",
    notDone:
      "Helpovi masih belum bisa terhubung ke Hermes. Penyebabnya ada di langkah-langkah terakhir di atas.",
    failed: "Perbaikan berhenti sebelum selesai. Coba lagi.",
    notInstalled: "Server ini tidak berjalan dari instalasi yang bisa diperbaiki Helpovi.",
  },
  readOnly: "Hanya pemilik yang bisa mengubah ini.",
  mainBot: {
    fallback: "Bot utama Anda",
  },
  sections: {
    label: "Bagian pengaturan",
    setup: "Penyiapan",
    account: "Akun",
    company: "Ruang kerja",
    models: "Model",
    notifications: "Notifikasi",
    security: "Keamanan",
    assistants: "Asisten AI",
    remoteAccess: "Akses jarak jauh",
    backups: "Cadangan",
    memory: "Memori",
    server: "Server",
    changes: "Riwayat perubahan",
    deleted: "Dihapus",
    about: "Tentang",
  },
  groups: {
    you: "Anda",
    workspace: "Ruang kerja dan Bot",
    server: "Server dan akses",
  },
  search: {
    label: "Cari pengaturan",
    results: "Pengaturan yang ditemukan",
    found_other: "{{count}} pengaturan ditemukan",
    none: "Tidak ada pengaturan yang cocok. Coba kata lain.",
    everywhere: "Cari di seluruh Helpovi",
  },
  frame: {
    person: "{{name}}, {{title}}",
    line: "{{company}} · {{person}}",
  },
  index: {
    titleEmail: "{{title}} · {{email}}",
    services_other: "{{count}} layanan",
    quiet: "Jam tenang {{start}}–{{end}}",
    devices_other: "{{count}} perangkat",
    version: "Versi {{version}}",
    serverHealthy: "Berjalan lancar",
    serverDegraded: "Perlu perhatian",
    serverUnreachable: "Tidak bisa terhubung ke Hermes",
  },
  account: {
    title: "Akun",
    intro: "Nama dan foto ini terlihat oleh orang-orang di ruang kerja ini.",
  },
  company: {
    title: "Ruang kerja",
    intro: "Nama, warna, dan logo ini sama untuk semua orang di ruang kerja ini.",
    name: "Nama",
    nameHint: "Muncul di samping ikon ruang kerja, di menu, dan di halaman Ruang kerja.",
    nameFailed: "Gagal menyimpan nama. Coba lagi.",
    saveName: "Simpan nama",
    timeZone: "Zona waktu",
    timeZoneNote:
      "Rutinitas baru dan laporan mingguan mengikuti zona waktu ini. Rutinitas yang sudah ada tetap memakai zona waktunya sendiri.",
    timeZoneFailed: "Gagal menyimpan zona waktu. Coba lagi.",
    contents: "Di ruang kerja ini",
    teams: "Tim",
    budget: "Anggaran",
    monthlyLimit: "Batas bulanan",
    noLimit: "Tidak ada",
    spent: "Terpakai bulan ini",
    spentShare: "{{spent}} · {{share}}%",
  },
  rows: {
    models: "Model",
    modelsNone: "Belum ada",
    bots: "Bot",
    people: "Orang",
    transfer: "Pindahkan dan serahkan",
    backupsOn: "Aktif",
    backupsOff: "Nonaktif",
  },
  chat: {
    title: "Chat",
    steps: "Tampilkan langkah saat Bot bekerja",
    stepsNote: "Jika nonaktif, hanya langkah terakhir yang terlihat. Ketuk untuk melihat semuanya.",
    lookout: "Catatan samping saat Bot bekerja",
    lookoutNote:
      "Setelah Bot menyelesaikan pekerjaan yang agak panjang untuk Anda, chat diperiksa sekilas. Jika ada satu hal yang sayang dilewatkan, hal itu ditunjukkan sebagai catatan. Pemeriksaan ini memakai model Bot itu sendiri.",
    suggest: "Sarankan pesan berikutnya",
    suggestNote:
      "Setelah balasan, kotak pesan kosong menampilkan yang mungkin Anda tanyakan berikutnya. Pesan dikirim hanya saat Anda mengirimnya. Setiap saran adalah satu permintaan pendek tambahan ke model milik Bot, dengan sedikit biaya.",
  },
  appearance: {
    title: "Penampilan",
    theme: "Tema",
    system: "Sistem",
    light: "Terang",
    dark: "Gelap",
    sample: "A",
    textSize: "Ukuran teks",
    small: "Teks kecil",
    default: "Ukuran teks default",
    large: "Teks besar",
    larger: "Teks lebih besar",
    largest: "Teks terbesar",
    note: "Tersimpan di akun Anda, jadi tampil sama di setiap perangkat tempat Anda masuk.",
    columnsNote: "Hanya halaman yang tetap di layar. Kembalikan dengan {{keys}}",
    companyColour: "Warna ruang kerja",
    companyColourNote:
      "Ikon di bagian atas menu memakai warna ini untuk semua orang. Pilih warna yang memudahkan Anda membedakan ruang kerja.",
    companyColourFailed: "Gagal mengubah warna. Coba lagi.",
    companyLogo: "Logo ruang kerja",
    companyLogoNote:
      "Semua orang melihat logo ini di sisi kiri layar lebar, di tab browser, dan di daftar ruang kerja pada aplikasi desktop.",
    companyLogoFailed: "Gagal mengubah logo. Coba lagi.",
  },
  picture: {
    choose: "Pilih gambar",
    change: "Ubah",
    remove: "Hapus",
    unreadable:
      "Helpovi tidak bisa membaca file itu sebagai gambar. Pilih file PNG, JPEG, WebP, atau SVG.",
  },
  profile: {
    title: "Profil",
    picture: "Foto Anda",
    pictureNote: "Semua orang di ruang kerja ini melihatnya di samping nama Anda.",
    pictureFailed: "Gagal mengubah foto. Coba lagi.",
    name: "Nama",
    nameHint: "Nama yang dilihat orang di ruang kerja ini.",
    nameEmpty: "Tulis nama.",
    nameFailed: "Gagal mengubah nama. Coba lagi.",
    save: "Simpan",
    email: "Email",
  },
  language: {
    title: "Bahasa",
    beta: "{{name}} (beta)",
  },
  timeZone: {
    title: "Zona waktu",
    note: "Jam ditampilkan dan diatur menurut zona waktu ini.",
    device: "Otomatis ({{zone}})",
    server: "Waktu server",
    company: "Waktu ruang kerja",
  },
  signOut: "Keluar",
  signingOut: "Sedang keluar…",
  signOutFailed: "Gagal keluar. Periksa koneksi, lalu coba lagi.",
  backups: {
    title: "Cadangan",
    intro:
      "Sesuai jadwal Anda, Helpovi mencadangkan data, akun, folder kerja, dan memori ruang kerja. Bot, percakapan, dan rutinitas di setiap komputer yang terhubung juga ikut dicadangkan.",
    unavailable:
      "Server ini berjalan tanpa folder instalasi, jadi tidak membuat cadangan. Hentikan Helpovi lalu salin folder datanya sendiri.",
    unavailableRestore:
      "Untuk kembali ke keadaan sebelumnya, hentikan Helpovi, kembalikan folder data dari salinan Anda sendiri, lalu jalankan lagi.",
    off: {
      title: "Cadangkan ruang kerja secara terjadwal",
      body: "Setiap cadangan dienkripsi dengan kunci pemulihan yang hanya Anda simpan. Tanpa kunci itu, tidak ada yang bisa membukanya, termasuk Helpovi.",
      start: "Aktifkan cadangan",
      bodyKept:
        "Pencadangan dilanjutkan dengan kunci pemulihan yang Anda simpan sebelumnya. Jika kunci itu sudah tidak ada, buat yang baru.",
      resume: "Aktifkan dengan kunci tersimpan",
    },
    key: {
      title: "Kunci pemulihan Anda",
      body: "Simpan di pengelola kata sandi, atau cetak dan simpan di tempat aman. Kunci ini membuka semua cadangan yang dibuat mulai sekarang. Helpovi tidak menyimpannya dan tidak bisa menampilkannya lagi.",
      replacing:
        "Cadangan yang dibuat sebelumnya tetap hanya bisa dibuka dengan kunci lama. Simpan kunci lama sampai semua cadangan itu terhapus.",
      copy: "Salin",
      copied: "Disalin",
      save: "Simpan sebagai file",
      fileName: "helpovi-kunci-pemulihan.txt",
      fileText:
        "# Kunci pemulihan Helpovi\n# Membuka cadangan yang dibuat dengannya: helpovi restore --key-file <file ini>, atau age -d -i <file ini>.\n{{key}}\n",
      saved: "Kunci pemulihan sudah saya simpan",
      turnOn: "Aktifkan cadangan",
      useNew: "Pakai kunci baru",
      cancel: "Batal",
      failed: "Gagal membuat kunci. Coba lagi.",
      gone: "Kunci pemulihan lain dibuat setelah kunci ini, jadi cadangan tidak memakai kunci ini. Buat kunci baru, lalu simpan.",
    },
    status: {
      title: "Status",
      last: "Cadangan terakhir",
      never: "Belum ada",
      next: "Cadangan berikutnya",
      soon: "Beberapa menit lagi",
      running: "Mencadangkan",
      now: "Cadangkan sekarang",
      failed: "Pencadangan terakhir gagal",
    },
    steps: {
      hermes: "Mencadangkan Bot",
      database: "Mencadangkan data Helpovi",
      memory: "Mencadangkan memori",
      archive: "Mengenkripsi cadangan",
      folder: "Menyalin ke folder",
      s3: "Mengunggah ke penyimpanan",
    },
    problems: {
      off: "Cadangan belum punya kunci pemulihan.",
      notInstalled: "Server ini tidak membuat cadangan.",
      busy: "Pencadangan atau pemulihan lain sedang berjalan. Coba lagi setelah selesai.",
      changed:
        "Bot sedang bekerja saat cadangan dibuat, jadi tidak ada cadangan yang disimpan. Coba lagi setelah selesai.",
      hermes: "Hermes gagal mencadangkan datanya. Pastikan Hermes berjalan, lalu coba lagi.",
      database: "Data Helpovi tidak bisa dibaca.",
      archive: "Gagal menulis cadangan. Periksa sisa ruang disk di server.",
    },
    missingMachines:
      "Cadangan terakhir tidak memuat data dari satu atau beberapa komputer yang ditautkan. Hubungkan lagi komputer itu dan buat cadangan baru sebelum memulihkan ruang kerja.",
    missingMemory:
      "Database memori tidak ada di cadangan terakhir karena layanan memori tidak berjalan. Lihat statusnya di Pengaturan > Memori.",
    missingHermesFiles:
      "Hermes melewatkan beberapa file dari cadangan terakhir. Selebihnya sudah masuk.",
    missingMemoryElsewhere:
      "Memori berjalan sebagai layanan tersendiri yang tidak bisa dicadangkan Helpovi dari sini, jadi basis datanya tidak ada di cadangan. Cadangkan di tempat layanan itu berjalan. Pemulihan membiarkannya seperti adanya.",
    sameVolume:
      "Helpovi berjalan di container, dan cadangan ini ada di volume yang sama dengan ruang kerja. Jika volume itu hilang, cadangan ikut hilang. Siapkan Salin ke penyimpanan S3 di bawah, atau unduh cadangan dan simpan di tempat lain.",
    leftOut: {
      title: "Tidak ada di cadangan",
      signIns: "Situs tempat Bot masuk di browsernya. Setelah pemulihan, masukkan lagi.",
      downloads:
        "Yang bisa diunduh lagi oleh alat Bot, seperti model lokal, program, dan cache. Pemakaian pertama setelah pemulihan lebih lama.",
      memory: "Basis data layanan memori yang tidak dijalankan Helpovi sendiri.",
    },
    folderFailed: "Cadangan terakhir gagal disalin ke folder.",
    s3Failed: "Cadangan terakhir gagal diunggah ke penyimpanan.",
    kept: {
      title: "Di server",
      footer: "Ada di {{location}} di server. Setiap tempat menyimpan {{count}} cadangan terbaru.",
      incomplete: "Cadangan tidak lengkap",
      memory: "termasuk memori",
      beforeRestore: "dibuat sebelum pemulihan",
      download: "Unduh cadangan {{date}}",
      none: "Cadangan pertama muncul di sini setelah selesai.",
    },
    schedule: {
      title: "Jadwal",
      shortcuts: "Pintasan",
      nightly: "Setiap malam pukul 04.00",
      sixHours: "Setiap 6 jam",
      hourly: "Setiap jam",
      weekly: "Setiap hari Minggu pukul 04.00",
      custom: "Kustom",
      clock: "Menurut jam server ({{zone}}).",
      label: "Ekspresi cron",
      hint: "Menit, jam, tanggal, bulan, dan hari dalam minggu, menurut jam server ({{zone}}).",
      next: "Berikutnya: {{runs}}.",
      invalid:
        "Jadwal ini tidak akan pernah berjalan. Tulis lima nilai, misalnya 0 4 * * * untuk setiap malam pukul 04.00.",
      save: "Simpan",
      footer:
        "Cadangan yang terlewat saat server mati akan dibuat begitu server menyala lagi. Pakai “Cadangkan sekarang” untuk membuatnya kapan saja.",
    },
    keep: {
      title: "Cadangan yang disimpan",
      label: "Jumlah cadangan di setiap tempat",
      roomLabel: "Ruang maksimal di setiap tempat (GB)",
      roomHint:
        "Kosongkan jika tidak ingin dibatasi. Yang terlama dihapus lebih dulu, dan yang terbaru tetap disimpan meskipun ukurannya melebihi batas.",
      roomInvalid: "Masukkan bilangan bulat dalam GB, atau kosongkan.",
      hint: "Cadangan tertua dihapus saat ada yang baru.",
      invalid: "Masukkan bilangan bulat dari 1 sampai {{max}}.",
      save: "Simpan",
    },
    folder: {
      title: "Salin ke folder",
      footer:
        "Folder di komputer server, misalnya di disk lain atau folder yang diunggah aplikasi sinkronisasi. Setiap cadangan juga disalin ke sana.",
      label: "Folder",
      hint: "Path lengkap folder yang sudah ada, misalnya /mnt/backup/helpovi",
      none: "Tidak ada",
      save: "Simpan",
      remove: "Berhenti menyalin",
      unwritable:
        "Helpovi tidak bisa menulis ke folder ini. Pastikan foldernya ada dan server punya izin menulis di sana.",
    },
    s3: {
      title: "Salin ke penyimpanan S3",
      footer:
        "Amazon S3, Cloudflare R2, Backblaze B2, atau penyimpanan lain dengan API S3. Setiap cadangan juga diunggah ke sana dalam keadaan terenkripsi.",
      endpoint: "Endpoint",
      endpointHint:
        "Misalnya https://<account>.r2.cloudflarestorage.com atau https://s3.eu-central-1.amazonaws.com",
      region: "Region",
      regionHint: "auto untuk Cloudflare R2",
      bucket: "Bucket",
      prefix: "Folder di bucket",
      prefixHint: "Opsional, diakhiri dengan /, misalnya helpovi/",
      accessKeyId: "ID kunci akses",
      secretAccessKey: "Kunci akses rahasia",
      secretKept: "Kosongkan untuk tetap memakai yang tersimpan",
      save: "Periksa dan simpan",
      remove: "Berhenti mengunggah",
      refused: "Penyimpanan menolak kunci ini ({{code}}). Periksa bucket dan izin kuncinya.",
      unreachable: "Tidak bisa terhubung ke penyimpanan. Periksa endpoint-nya.",
      needsSecret: "Masukkan kunci akses rahasia.",
    },
    recovery: {
      title: "Kunci pemulihan",
      newKey: "Buat kunci pemulihan baru",
      newKeyHint: "Jika kunci lama mungkin pernah dilihat orang lain",
    },
    turnOff: "Nonaktifkan cadangan",
    turnedOff: "Cadangan dinonaktifkan",
    undo: "Urungkan",
    saved: "Pengaturan cadangan disimpan",
    row: {
      failed: "Pencadangan terakhir gagal",
      copyFailed: "Penyalinan terakhir gagal",
    },
    tell: {
      title: "Pencadangan tidak berfungsi",
      copyTitle: "Cadangan tidak tersalin",
      body: "{{why}} Helpovi mencoba lagi pada jadwal berikutnya. Lihat yang diperlukan di [Pengaturan > Cadangan](/settings/backups).",
    },
    restore: {
      title: "Pemulihan",
      footer:
        "Helpovi mencadangkan server ini lebih dulu agar pemulihan bisa diurungkan. Pemulihan mengganti data ruang kerja dan mengeluarkan semua orang dari akunnya. Akses ke Bot yang dicabut dari seseorang setelah cadangan dibuat tetap dicabut. Di komputer baru, awalnya hanya pemilik yang masih punya akses ke Bot mereka. Pilih “Urungkan” di bawah “Perubahan terbaru pada struktur tim” di Struktur tim untuk mengembalikan akses semua orang sekaligus.",
      pairing:
        "Di setiap komputer yang ditautkan, buka aplikasi desktop Helpovi. Pakai arsip komputer itu dari cadangan yang dipulihkan dan kode penautan baru dari ruang kerja.",
      start: "Pulihkan cadangan",
      startHint: "Dari server, folder, penyimpanan, atau file di perangkat ini",
      container:
        "Helpovi berjalan di container di sini. Pemulihan menghentikan container dan memasang cadangan saat dijalankan lagi. Docker dan Coolify menjalankannya sendiri, kecuali kebijakan restart-nya nonaktif. Kalau begitu, jalankan sendiri.",
      noService: {
        title: "Server ini tidak bisa memulai ulang sendiri",
        body: "Helpovi berhenti dulu untuk memasukkan cadangan, sedangkan di sini tidak ada layanan yang menjalankannya lagi. Jalankan helpovi restore dengan file cadangannya di komputer server.",
      },
      last: "Pemulihan terakhir",
      stages: {
        fetching: "Mengunduh cadangan dari penyimpanan",
        opening: "Membuka cadangan",
        undoPoint: "Mencadangkan data saat ini agar pemulihan bisa diurungkan",
        stopping: "Menghentikan Helpovi beserta semua Bot",
        hermes: "Memulihkan Bot",
        database: "Memulihkan data Helpovi",
        workspace: "Memulihkan folder kerja",
        memory: "Memulihkan memori",
        starting: "Menjalankan Helpovi lagi",
      },
      restarting:
        "Helpovi berhenti selama cadangan dimasukkan. Halaman ini lanjut sendiri setelah Helpovi kembali.",
      done: "Server ini dipulihkan dari cadangan {{date}}.",
      undo: "Untuk mengurungkannya, pulihkan cadangan yang dibuat sebelumnya ({{backup}}) dengan kunci pemulihan yang sama.",
      changedUndo:
        "Sebagian cadangan sudah masuk. Untuk kembali seperti semula, pulihkan cadangan yang dibuat sebelumnya ({{backup}}) dengan kunci pemulihan yang sama.",
      hermesNote: "Hermes melewatkan beberapa file.",
      hermesSays: "Pesan dari Hermes",
      workspaceAside: "Folder kerja yang tadinya di sini sekarang ada di {{folder}} di server.",
      memoryFailed: "Memori gagal dipulihkan. Lihat yang diperlukan di Pengaturan > Memori.",
      signIn:
        "Helpovi sudah kembali dengan akun-akun dari cadangan. Masuk dengan salah satunya, dengan info login saat itu, untuk melihat hasil pemulihan.",
      signInAction: "Masuk",
      notBack:
        "Helpovi belum kembali. Muat ulang halaman ini beberapa menit lagi. Jika tetap tidak kembali, jalankan Helpovi, atau container tempatnya berjalan, di komputer server.",
      problems: {
        notInstalled: "Tidak ada instalasi yang bisa dipulihkan di server ini.",
        noService:
          "Tidak ada layanan yang menjalankan server ini lagi setelah pemulihan. Jalankan helpovi restore di komputer server.",
        busy: "Pencadangan atau pemulihan lain sedang berjalan. Coba lagi setelah selesai.",
        updating: "Hermes sedang diperbarui. Pulihkan setelah pembaruan selesai.",
        noFile: "Cadangan itu sudah tidak ada di tempatnya. Pilih lagi.",
        fetch:
          "Cadangan gagal diunduh dari penyimpanan. Periksa bagian “Salin ke penyimpanan S3”, lalu coba lagi.",
        wrongKey: "Kunci pemulihan ini tidak cocok dengan cadangannya.",
        notABackup:
          "Helpovi tidak bisa memverifikasi cadangan ini. Pilih cadangan lengkap yang lain.",
        otherVersion:
          "Cadangan ini dibuat oleh versi Helpovi atau Hermes yang lebih baru, jadi tidak ada yang diubah. Perbarui dulu Helpovi di sini, lalu pulihkan cadangannya.",
        otherAccess:
          "Akun atau izin di sini sudah berubah sejak cadangan ini, atau cadangan ini dari ruang kerja lain, jadi tidak ada yang diubah. Pulihkan ke Helpovi baru yang kosong sebelum ada yang membuat akun di sana.",
        undoPoint: "Data saat ini gagal dicadangkan lebih dulu, jadi tidak ada yang dipulihkan.",
        hermesRefused:
          "Hermes menolak cadangan ini dan tidak memulihkan apa pun. Helpovi ini tidak berubah.",
        failed: "Pemulihan berhenti sebelum selesai.",
        lost: "Pemulihan berakhir tanpa keterangan hasilnya.",
      },
      sheet: {
        title: "Pulihkan cadangan",
        description: "Cadangan yang Anda pilih menggantikan data ruang kerja di server ini.",
        backup: "Cadangan",
        choose: "Pilih cadangan",
        loadFailed: "Saat ini daftar cadangan tidak bisa dimuat.",
        none: "Belum ada cadangan di sini. Unggah dari perangkat ini.",
        incomplete:
          "Ruang kerja hanya bisa dipulihkan dari cadangan lengkap. Pilih cadangan lain atau unggah file.",
        unverified: "Belum diverifikasi",
        checkOnOpen:
          "File ini belum diverifikasi. Helpovi memeriksanya dengan kunci pemulihan Anda sebelum mengganti data apa pun.",
        places: {
          here: "Di server",
          folder: "Di folder",
          s3: "Di penyimpanan",
        },
        unread: {
          folder:
            "Folder salinan cadangan tidak bisa dibaca, jadi cadangan di sana tidak ditampilkan.",
          s3: "Penyimpanan tidak bisa dihubungi, jadi cadangan di sana tidak ditampilkan.",
        },
        upload: "Unggah file cadangan",
        uploading: "Mengunggah {{name}}: {{percent}}",
        uploaded: "Dari perangkat ini: {{name}}",
        uploadFailed: "Unggahan terhenti. Coba lagi.",
        uploadNoRoom:
          "Ruang disk server tidak cukup untuk cadangan ini. Kosongkan sebagian, lalu coba lagi.",
        cancelUpload: "Batalkan unggahan",
        key: "Kunci pemulihan",
        keyHint:
          "Kunci yang Anda simpan saat mengaktifkan cadangan. Awalannya AGE-SECRET-KEY-PQ-1.",
        warning:
          "Helpovi mencadangkan data saat ini, menggantinya, lalu mengeluarkan semua orang dari akunnya. Setelah dimulai ulang, masuk dengan akun dari cadangan.",
        run: "Pulihkan",
      },
    },
    moving: {
      title: "Pindah ke komputer lain",
      steps:
        "Buat cadangan lengkap dan matikan server lama agar Bot hanya berjalan di satu tempat. Instal versi Helpovi yang sama di komputer baru. Sebelum ada yang membuat akun di sana, jalankan helpovi restore dengan file cadangan dan kunci pemulihan Anda.",
    },
  },
  remoteAccess: {
    title: "Akses jarak jauh",
    intro:
      "Cara ponsel dan komputer lain terhubung ke Helpovi ini, dari rumah, kantor, atau mana saja.",
    now: "Saat ini",
    alsoAt: "Bisa juga dibuka di {{addresses}}.",
    reach: {
      checking: "Memeriksa apakah bisa dibuka",
      open: "Bisa dibuka",
      silent: "Tidak bisa dibuka",
      silentWith: {
        cloudflare:
          "Helpovi sudah mencoba memulai ulang tunnel. Periksa koneksi internet komputer ini dan domain di akun Cloudflare Anda.",
        cloudflareToken:
          "Di dasbor Cloudflare, pastikan tunnel terhubung dan hostname publiknya mengarah ke komputer ini.",
        tailscale: "Pastikan Tailscale terhubung di komputer ini.",
        proxy: "Pastikan proxy berjalan dan meneruskan alamat ini ke Helpovi.",
        local: "Hanya komputer ini yang bisa membukanya.",
        lan: "Hanya perangkat di jaringan yang sama yang bisa membukanya.",
      },
      again: "Periksa lagi",
    },
    choose: "Ganti ke",
    kinds: {
      local: "Hanya komputer ini",
      lan: "Jaringan lokal",
      cloudflare: "Cloudflare Tunnel",
      cloudflareToken: "Cloudflare Tunnel dengan token",
      tailscale: "Tailscale",
      proxy: "Domain sendiri dan reverse proxy",
    },
    hints: {
      local: "Hanya bisa dibuka di komputer ini, di {{address}}.",
      lan: "Perangkat di jaringan yang sama membuka {{address}}. Kunci sandi dan notifikasi perlu HTTPS, jadi masuk di sana dengan kata sandi.",
      lanNone: "Komputer ini tidak punya alamat jaringan lokal.",
      cloudflare:
        "Disarankan untuk akses dari mana saja: alamat https tetap di domain Anda sendiri, tanpa membuka port. Perlu akun Cloudflare yang memegang domain itu.",
      cloudflareToken: "Untuk tunnel yang Anda buat di dasbor Cloudflare: tempel tokennya di sini.",
      tailscaleReady: "Perangkat Anda di tailnet membuka https://{{name}} selama Tailscale aktif.",
      tailscaleStopped: "Tailscale terinstal di komputer ini, tetapi tidak terhubung.",
      tailscaleMissing: "Tailscale belum terinstal di komputer ini.",
      proxy: "Caddy, nginx, atau reverse proxy lain yang Anda jalankan di depan komputer ini.",
    },
    hostname: "Alamat di domain Anda",
    hostnameHint:
      "Misalnya helpovi.example.com, tanpa https://. Domainnya harus ada di akun Cloudflare Anda.",
    signedIn: "Komputer ini sudah masuk ke Cloudflare.",
    signInFirst:
      "Anda perlu masuk ke Cloudflare dulu: tautannya muncul di sini, lalu pilih domain dan setujui.",
    tokenSteps:
      "Di dasbor Cloudflare, buka Zero Trust, Networks, Tunnels, lalu buat tunnel (Cloudflared). Tambahkan public hostname dengan service http://127.0.0.1:{{port}}, lalu salin token dari perintah instalasi yang ditampilkan di sana: teks panjang setelah --token.",
    tokenStepsSocket:
      "Di dasbor Cloudflare, buka Zero Trust, Networks, Tunnels, lalu buat tunnel (Cloudflared). Tambahkan public hostname dengan service unix:{{socket}}, lalu salin token dari perintah instalasi yang ditampilkan di sana: teks panjang setelah --token.",
    token: "Token tunnel",
    tokenHint: "Tetap di komputer ini dan hanya bisa dibaca Helpovi.",
    proxyUrl: "Alamat yang dibuka orang",
    proxyUrlHint: "Misalnya https://helpovi.example.com.",
    remoteProxy: "Proxy berjalan di komputer lain",
    remoteProxyHint: "Helpovi akan menerima koneksi dari jaringan, tidak hanya dari komputer ini.",
    proxyAddress: "Alamat IP komputer proxy",
    proxyAddressHint:
      "Misalnya 192.168.1.10. Helpovi membatasi percobaan masuk per pengunjung dan hanya memercayai alamat ini untuk mengenali pengunjungnya.",
    onlyThere:
      "Ini hanya bisa diubah di komputer tempat Helpovi berjalan, karena perubahan dapat memutus koneksi perangkat ini.",
    onlyThereHow:
      "Di komputer itu, buka {{address}}. Di server tanpa layar, jalankan helpovi connect.",
    leaving:
      "Setelah perubahan, ponsel dan komputer lain tidak bisa membuka {{address}}. Sebagai gantinya, mereka membuka {{next}}.",
    leavingAll:
      "Setelah perubahan, ponsel dan komputer lain tidak bisa membuka {{address}}. Helpovi kemudian hanya terbuka di komputer ini.",
    passkeys:
      "Kunci sandi hanya berfungsi di alamat tempat kunci itu dibuat. Di alamat baru, masuk sekali dengan kata sandi, lalu tambahkan kunci sandi di sana.",
    apply: "Terapkan",
    applying: "Menerapkan…",
    stop: "Hentikan",
    stopped: "Dihentikan. Tidak ada yang berubah.",
    steps: {
      download: "Mengunduh cloudflared",
      signIn: "Menunggu login Cloudflare",
      tunnel: "Menyiapkan tunnel",
      route: "Mengarahkan alamat ke tunnel",
      serve: "Mengaktifkan alamat tailnet",
    },
    starting: "Memulai",
    signInTitle: "Masuk ke Cloudflare",
    signInBody:
      "Buka halaman login, pilih domain, lalu setujui. Halaman ini lanjut sendiri setelah Anda setujui. Tautannya bisa dibuka di perangkat apa pun.",
    signInOpen: "Buka login Cloudflare",
    restarting: "Tersimpan. Helpovi sedang dimulai ulang dengan alamat baru…",
    back: "Akses jarak jauh diubah. Helpovi kini bisa dibuka di {{address}}.",
    later: "Tersimpan. Berlaku saat Helpovi dijalankan lagi.",
    timeout: "Helpovi belum kembali. Tunggu sebentar, lalu muat ulang halaman ini.",
    proxySettings:
      "Masukkan pengaturan ini ke proxy Anda. Salinannya juga tersimpan di {{folder}}.",
    done: "Selesai",
    tryAgain: "Coba lagi",
    replaceRecord: "Arahkan ke sini",
    notInstalled:
      "Helpovi ini berjalan tanpa penginstal, misalnya di dalam container, jadi alamatnya diatur di tempat Helpovi berjalan.",
    answersAt: "Bisa dibuka di {{addresses}}.",
    problems: {
      busy: "Perubahan lain sedang berlangsung. Coba lagi setelah selesai.",
      notInstalled:
        "Helpovi ini berjalan tanpa penginstal, jadi alamatnya diatur di tempat Helpovi berjalan.",
      hostname: "Masukkan alamat seperti helpovi.example.com, tanpa https://.",
      token: "Ini sepertinya bukan token tunnel.",
      proxyUrl: "Masukkan alamat lengkap, misalnya https://helpovi.example.com.",
      proxyAddress: "Masukkan alamat IP, misalnya 192.168.1.10.",
      noLanAddress: "Komputer ini tidak punya alamat jaringan lokal.",
      download:
        "Gagal mengunduh cloudflared. Periksa koneksi internet komputer ini, lalu coba lagi.",
      signIn: "Login Cloudflare belum selesai. Coba lagi dan setujui di halaman yang terbuka.",
      tunnel: "Cloudflare gagal menyiapkan tunnel. Tunggu sebentar, lalu coba lagi.",
      recordExists: "{{host}} sudah mengarah ke tempat lain. Arahkan ke tunnel ini saja?",
      route:
        "Cloudflare gagal membuat alamatnya. Pastikan domain itu ada di akun Cloudflare yang Anda pakai untuk masuk.",
      tailscaleMissing:
        "Tailscale belum terinstal di komputer ini. Instal dari tailscale.com dan hubungkan, lalu coba lagi.",
      tailscaleStopped: "Tailscale terinstal, tetapi tidak terhubung. Hubungkan, lalu coba lagi.",
      addressUsed: "Alamat ini dipakai ruang kerja lain. Pilih hostname lain.",
      tailscaleServe:
        "Tailscale gagal membuka alamatnya. HTTPS untuk tailnet mungkin perlu diaktifkan di konsol admin Tailscale.",
      failed: "Gagal mengubah akses jarak jauh. Coba lagi.",
    },
  },
  keepAwake: {
    title: "Biarkan komputer ini tetap menyala",
    off: "Nonaktif",
    offHint: "Komputer masuk mode tidur sesuai pengaturannya sendiri, meskipun Bot sedang bekerja.",
    working: "Saat Bot bekerja",
    workingHint: "Komputer tetap menyala selama ada Bot yang bekerja di komputer ini.",
    always: "Selalu",
    alwaysHint: "Komputer tetap menyala selama Helpovi berjalan.",
    holding: "Sekarang dijaga tetap menyala.",
    resting: "Sekarang bisa masuk mode tidur.",
    lid: "Laptop tetap masuk mode tidur jika layarnya ditutup.",
    notHere:
      "Di sini Helpovi berjalan di dalam container, jadi tidak bisa menjaga komputer tetap menyala. Atur mode tidur di komputer yang menjalankan container itu.",
    failed: "Gagal mengubahnya. Coba lagi.",
  },
  health: {
    title: "Kondisi",
    logs: "Log",
    logsLine: "Yang dicatat Hermes dan server ini selama bekerja",
    hermesLogs: "Yang dicatat Hermes di komputer ini",
    issues: "Masalah pengaturan",
    issuesNone: "Di komputer ini, Hermes tidak menemukan masalah di pengaturan Bot mana pun.",
    issuesCount_other: "{{count}} masalah",
    issuesFailed: "Gagal membaca masalah pengaturan.",
    codex:
      "Pada model OpenAI, Codex yang menjawab untuk Bot ini, bukan Hermes. Helpovi tidak mendukungnya: di sana Bot tidak bisa memakai memorinya atau alat Helpovi.",
    codexLeave: "Pakai Hermes",
    codexLeaveFor: "Pakai Hermes untuk {{name}}",
    codexLeft: "Hermes menjawab untuk {{name}} mulai balasan berikutnya",
    codexFailed: "Gagal mengubahnya. Coba lagi.",
    error: "Error",
    warning: "Peringatan",
    audit: "Pemeriksaan keamanan",
    auditRun: "Periksa sekarang",
    auditRunning: "Memeriksa paket yang dipakai Hermes…",
    auditNever: "Belum diperiksa",
    auditClean_other: "Tidak ada kerentanan yang diketahui di {{count}} paket",
    auditFound_other: "{{count}} kerentanan yang diketahui, {{components}} paket diperiksa",
    auditAt: "Diperiksa {{day}}, {{time}}",
    auditFailed: "Pemeriksaan tidak selesai. Pesan dari Hermes:",
    auditStartFailed: "Gagal memulai pemeriksaan. Coba lagi.",
    auditPrivacy:
      "Hermes memeriksa paket yang dipakai Hermes, plugin-nya, dan koneksi Bot default di komputer ini. Yang dikirim hanya nama dan versi paket, ke OSV.dev, database kerentanan publik.",
    fixedIn: "Diperbaiki di versi {{versions}}",
    noFix: "Belum ada versi perbaikan",
    severity: {
      critical: "Kritis",
      high: "Tinggi",
      moderate: "Sedang",
      low: "Rendah",
      unknown: "Belum dinilai",
    },
  },
  problems: {
    what: {
      value: "Pengaturan “{{setting}}” berisi nilai yang tidak bisa dipakai Hermes: {{now}}.",
      hidden: "Pengaturan “{{setting}}” berisi nilai yang tidak bisa dipakai Hermes.",
      timezone:
        "Zona waktu Bot ini, “{{now}}”, tidak ada, jadi jam dan rutinitasnya memakai waktu server.",
      list: "Pengaturan “{{setting}}” menyimpan daftar sebagai teks biasa, jadi Hermes mengabaikannya: {{now}}",
      misplaced: "Pengaturan “{{setting}}” berada di tempat yang tidak dibaca Hermes.",
      twice: "Pengaturan “{{setting}}” ada dua kali, dan Hermes hanya membaca salah satunya.",
      differs:
        "Pengaturan “{{setting}}” punya dua nilai berbeda: {{next}}, yang dipakai model Bot ini, dan {{now}}, yang tidak dibaca Hermes.",
      servers: "Daftar server model yang bisa dipakai Bot ini mengandung kesalahan.",
      backup:
        "Model cadangan Bot ini belum disetel dengan benar, jadi mungkin tidak turun tangan saat model utama gagal.",
      unreadable: "Pengaturan Bot ini tidak bisa dibaca, jadi mungkin tidak menjawab.",
      other: "Ada yang tidak beres di pengaturan Bot ini.",
    },
    repair: {
      usual: "Perbaiki mengembalikan nilai asli Hermes: {{next}}.",
      cleared: "Perbaiki menghapus nilai ini, dan Hermes berjalan tanpanya.",
      timezone: "Perbaiki menghapusnya, dan Bot memakai zona waktu server.",
      list: "Perbaiki mengubah teks menjadi daftar yang dikandungnya, dan berlaku mulai saat itu: {{next}}",
      twice: "Perbaiki menghapus yang tidak dibaca Hermes. Yang lain tidak berubah.",
    },
    fix: "Perbaiki",
    fixFor: "Perbaiki pengaturan {{name}} ini",
    fixed: "Pengaturan {{name}} sudah diperbaiki",
    stays: "Hermes masih menemukan masalah ini di pengaturan {{name}}",
    fixFailed: "Gagal memperbaiki. Coba lagi.",
    undoFailed: "Gagal mengembalikan nilai lama. Coba lagi.",
    ask: "Biar Bot memperbaikinya",
    askFor: "Biar Bot memperbaiki pengaturan {{name}} ini",
    mainOut:
      "Bot utama Anda {{bot}} saat ini tidak bisa diminta. Perbaiki koneksi server ke Hermes, lalu coba lagi.",
    details: "Detail",
    message:
      "Hermes menemukan masalah di pengaturan {{name}}. Perbaiki masalahnya: lihat dulu pengaturannya, ubah dengan aksi pengaturan agar saya bisa mengurungkannya, lalu pastikan masalahnya hilang. Jika kamu tidak boleh mengubahnya, atau ada dua nilai berbeda dan kamu tidak tahu mana yang benar, jangan ubah apa pun dan beri tahu saya dengan bahasa sederhana apa yang harus dilakukan. Inilah yang dikatakan Hermes:",
  },
  logs: {
    title: "Log",
    intro:
      "Baris-baris terbaru, yang paling baru di bawah. Isinya bisa memuat hal yang dibaca atau ditulis Bot, jadi hanya Anda yang melihatnya.",
    source: "Log",
    bot: "Bot",
    level: "Tingkat",
    search: "Cari",
    searchHint: "Hanya menampilkan baris yang memuat kata-kata ini.",
    refresh: "Muat ulang",
    sources: {
      errors: "Error",
      agent: "Pekerjaan Bot",
      gateway: "Gateway",
      mcp: "Koneksi",
      update: "Pembaruan Hermes",
      server: "Server Helpovi",
    },
    levels: {
      all: "Semua",
      info: "Info",
      warning: "Peringatan",
      error: "Error",
    },
    lines: "Baris log",
    empty: "Tidak ada baris yang cocok.",
    noServerLog:
      "Server ini tidak diinstal sebagai layanan di sini, jadi lognya ada di tempat Helpovi dijalankan.",
    failed: "Gagal membaca log.",
  },
  server: {
    title: "Server",
    intro: "Kondisi Hermes di komputer ini.",
    status: "Status",
    healthy: "Berjalan lancar",
    degraded: "Perlu perhatian",
    hermes: "Hermes",
    plugin: "Plugin Helpovi",
    pluginOff: "Belum aktif",
    pluginStopped:
      "Fitur ruang kerja tetap tersembunyi sampai plugin aktif. Di chat, minta {{name}} mengaktifkan plugin helpovi di Hermes.",
    background: "Aplikasi pesan dan rutinitas",
    running: "Berjalan",
    stopped: "Berhenti",
    backgroundStopped:
      "Rutinitas dan aplikasi pesan menunggu sampai ini berjalan lagi. Minta {{name}} di chat untuk menjalankannya.",
    storage: "Penyimpanan",
    storageOk: "Baik",
    storageDegraded: "Perlu perhatian",
    unknown: "Tidak diketahui",
    apps: "Aplikasi pesan",
    appsCount: "{{connected}} dari {{configured}} terhubung",
    memory: "RAM",
    disk: "Disk",
    free: "{{free}} tersisa dari {{total}}",
    memoryElevated: "RAM mulai menipis. Bot bisa melambat.",
    memoryCritical: "RAM hampir penuh. Hermes bisa berhenti sampai ada yang dikosongkan.",
    diskElevated: "Ruang disk mulai menipis.",
    diskCritical:
      "Disk hampir penuh. Pekerjaan baru mungkin tidak tersimpan sampai ada ruang yang dikosongkan.",
    data: "Tempat Hermes menyimpan data",
    dataLine: "Hermes menyimpan chat, memori, rutinitas, dan papan tugas komputer ini di sini.",
    update: "Pembaruan Hermes",
    checking: "Memeriksa…",
    upToDate: "Sudah versi terbaru",
    updateAvailable: "Ada Hermes versi baru",
    behind_other: "Tertinggal {{count}} perubahan",
    updateUnknown: "Saat ini tidak bisa memeriksa pembaruan.",
  },
  workspaces: {
    title: "Ruang kerja lain di server ini",
    refresh: "Muat ulang daftar ruang kerja",
    loadFailed: "Gagal memuat daftar ruang kerja. Coba muat ulang.",
    empty: "Ini satu-satunya ruang kerja di server ini.",
    name: "Nama ruang kerja baru",
    hint: "Setiap ruang kerja punya akun, Bot, dan file sendiri.",
    invalid: "Masukkan nama dengan 1 sampai 80 karakter.",
    create: "Buat ruang kerja",
    making:
      "Ini bisa memakan waktu sekitar satu menit, lalu terbuka sendiri. Jika kamu meninggalkan halaman ini, penyiapan tetap berjalan dan ruang kerja bisa dibuka dari Pengaturan.",
    steps: {
      hermes: "Tempatnya sendiri di Hermes",
      plugin: "Koneksi antara Hermes dan Helpovi",
      start: "Basis data dan awal pertama",
    },
    createFailed:
      "Belum bisa dipastikan apakah ruang kerja baru sudah dibuat. Periksa daftarnya sebelum mencoba lagi.",
    open: "Buka",
    openNamed: "Buka {{name}}",
    openFailed: "Gagal membuka ruang kerja ini. Coba lagi.",
    unavailable: "Tidak tersedia. Muat ulang daftar untuk memeriksa lagi.",
  },
  machines: {
    title: "Komputer Hermes",
    primary: "Server ini",
    unnamed: "Komputer {{id}}",
    add: "Tautkan komputer lain",
    empty: "Belum ada komputer yang ditautkan.",
    refresh: "Muat ulang daftar komputer",
    loadFailed: "Gagal memuat komputer yang terhubung ke ruang kerja ini.",
    state: {
      online: "Online",
      pending: "Menunggu pemeriksaan",
      offline: "Offline",
      paused: "Dijeda",
      unpaired: "Perlu ditautkan",
    },
    pending:
      "Pekerjaan ditahan sampai Helpovi memeriksa aturan, anggaran, plugin, dan akses file ruang kerja.",
    paused: "Hubungkan lagi agar komputer ini bisa mengakses ruang kerja.",
    unpaired: "Buat kode penautan baru untuk menghubungkan komputer ini lagi.",
    address: "Alamat komputer",
    version: "Versi Hermes",
    identity: "ID instalasi Hermes",
    seen: "Terakhir terhubung",
    never: "Belum pernah",
    capabilities: "Fitur yang dilaporkan",
    pluginFailed: "Gagal memeriksa plugin Helpovi.",
    noModules: "Tidak ada modul",
    roster: "Daftar Bot",
    busyInput: "Pesan saat Bot sedang bekerja",
    none: "Tidak ada yang dilaporkan",
    name: "Nama komputer",
    invalid:
      "Pakai 1 sampai 64 karakter: huruf, angka, spasi, titik, garis bawah, tanda hubung, dan tanda kurung.",
    create: "Dapatkan kode penautan",
    pairHelp:
      "Buka penginstal aplikasi pendamping di komputer lain itu. Masukkan alamat HTTPS ruang kerja Anda dan kode sekali pakai ini.",
    expires: "Kode ini berlaku sampai pukul {{time}} dan hilang saat jendela ini ditutup.",
    expired: "Kode sudah kedaluwarsa. Tutup jendela ini dan minta kode baru.",
    pairFailed: "Gagal mendapatkan kode. Periksa daftar komputer sebelum mencoba lagi.",
    rename: "Ganti nama",
    save: "Simpan nama",
    test: "Uji koneksi",
    testing: "Menguji koneksi…",
    testOk: "Komputer merespons.",
    testFailed: "Tidak ada respons. Pastikan aplikasi pendamping berjalan, lalu coba lagi.",
    disconnect: "Jeda koneksi",
    reconnect: "Hubungkan lagi",
    rotate: "Ganti kunci penautan",
    recoveryId: "ID komputer untuk pemulihan dari cadangan",
    rotateWarning:
      "Begitu kode dibuat, kunci yang sekarang langsung tidak berlaku. Komputer ini harus ditautkan lagi sebelum bisa terhubung.",
    revoke: "Cabut akses",
    revokeWarning:
      "Akses komputer ini ke ruang kerja dihapus secara permanen dan tidak bisa diurungkan. Data di komputer itu tetap ada.",
    saving: "Menyimpan perubahan…",
    failed:
      "Belum bisa dipastikan apakah perubahan tersimpan. Muat ulang daftar komputer sebelum mencoba lagi.",
  },
  maintenanceRisk:
    "Pemeliharaan juga bisa mengganggu {{names}}. Hubungkan lagi komputer yang offline, dan koordinasikan pembaruan atau perbaikan di komputer yang memakai Hermes yang sama.",
  unknownMachine: "komputer tidak dikenal",
  updates: {
    title: "Pembaruan Helpovi",
    notSetUp:
      "Pembaruan otomatis belum disiapkan di versi ini, jadi Helpovi tidak mencari versi baru sendiri.",
    neverChecked: "Belum diperiksa",
    checked: "Sudah versi terbaru. Terakhir diperiksa {{time}}.",
    checkedWaiting: "Terakhir diperiksa {{time}}",
    check: "Periksa sekarang",
    checking: "Memeriksa…",
    checkFailed: "Gagal memeriksa pembaruan. Coba lagi.",
    loadFailed: "Gagal memuat pembaruan Helpovi.",
    problem: {
      unreachable:
        "Tidak ada respons saat pemeriksaan terakhir. Helpovi mencoba lagi dalam waktu sekitar satu jam.",
      refused:
        "Pemeriksaan terakhir menemukan versi yang tidak ditandatangani pembuat Helpovi. Versi itu tidak dipakai, dan versi ini tetap berjalan.",
      tooNew:
        "Ada versi baru yang tidak bisa dibaca versi ini. Jalankan helpovi update di server, atau instal aplikasi desktop terbaru.",
      older:
        "Pemeriksaan terakhir menemukan versi yang lebih lama daripada yang pernah ditemukan sebelumnya. Versi itu tidak dipakai.",
    },
    quiet: {
      unreached:
        "Sudah dua minggu Helpovi tidak bisa menjangkau alamat pembaruannya, jadi mungkin ada pembaruan keamanan yang terlewat. Periksa koneksi internet server.",
      old: "Sudah berbulan-bulan Helpovi tidak menemukan versi baru. Jika Anda tahu ada versi yang lebih baru, mungkin server ini tidak bisa menjangkaunya.",
    },
    waitingTitle: "Helpovi {{version}}",
    urgency: {
      urgent: "Pembaruan keamanan mendesak",
      security: "Pembaruan keamanan",
      ordinary: "Versi baru",
    },
    when: "Diinstal otomatis setelah {{from}}, begitu Bot Anda menyelesaikan pekerjaannya, dan paling lambat {{latest}}.",
    whenQuiet:
      "Diinstal otomatis setelah {{from}}, begitu tidak ada yang memakai Helpovi dan Bot Anda menyelesaikan pekerjaannya, dan paling lambat {{latest}}.",
    postponed: "Ditunda sampai {{from}}. Setelah itu diinstal otomatis, paling lambat {{latest}}.",
    hold: {
      hermes:
        "Perlu Hermes {{hermes}} atau yang lebih baru. Perbarui dulu Hermes di bawah. Pembaruan Hermes tidak bisa diurungkan, jadi Helpovi tidak melakukannya secara otomatis.",
      shared:
        "Helpovi lain di komputer ini memakai Hermes yang sama, jadi versi ini tidak diinstal otomatis. Pilih waktu yang tepat, lalu instal di sini.",
      off: "Instalasi otomatis nonaktif, jadi versi ini menunggu Anda.",
      takenBack:
        "Seseorang mengembalikan Helpovi ke versi sebelumnya, jadi versi ini tidak diinstal otomatis.",
      failed:
        "Versi ini sudah beberapa kali gagal diinstal, jadi tidak dicoba lagi secara otomatis.",
    },
    way: {
      container:
        "Helpovi ini berjalan dari image Docker. Sebelum memperbaruinya, buat cadangan lalu unduh atau salin ke penyimpanan S3. Setelah itu perbarui image-nya di tempat Anda menjalankannya.",
      noService:
        "Server ini tidak punya layanan latar belakang, jadi tidak bisa memulai ulang sendiri. Jalankan helpovi update di server untuk mendapatkan versi baru.",
      development: "Ini salinan pengembangan. Versi barunya datang bersama kodenya.",
      workspace:
        "Ruang kerja pertama di server ini mengurus pembaruan untuk semua ruang kerja. Buka pengaturan ruang kerja itu untuk melihatnya.",
    },
    backUpFirst: "Buka Cadangan",
    notes: "Yang berubah",
    install: "Instal sekarang",
    postpone: "Tunda sehari",
    installHint:
      "Helpovi tidak bisa dibuka selama satu atau dua menit saat diinstal. Bot Anda tetap bekerja.",
    failedAction: "Tidak berhasil. Halaman ini sekarang menampilkan keadaan terbaru.",
    running: {
      starting: "Menginstal Helpovi {{version}}. Bersiap…",
      downloading: "Menginstal Helpovi {{version}}. Mengunduh…",
      checking: "Menginstal Helpovi {{version}}. Memeriksa hasil unduhan…",
      installing:
        "Menginstal Helpovi {{version}}. Helpovi tidak bisa dibuka selama satu atau dua menit…",
    },
    lastDone: "Helpovi {{version}} sudah diinstal pada {{time}}.",
    lastFailed: "Helpovi {{version}} gagal diinstal pada {{time}}. {{why}}",
    why: {
      busy: "Pencadangan atau perubahan lain sedang berjalan saat itu. Helpovi akan mencoba lagi.",
      download: "Unduhan tidak selesai.",
      refused: "Hasil unduhan bukan versi yang ditandatangani, jadi tidak dipakai.",
      hermes: "Versi Hermes lebih lama daripada yang diperlukan.",
      update: "Versi sebelumnya tetap berjalan.",
      interrupted: "Instalasi terputus di tengah jalan, dan versi sebelumnya tetap berjalan.",
    },
    automatic: "Instal pembaruan secara otomatis",
    automaticHint:
      "Helpovi menyiapkan versi baru di latar belakang dan beralih saat tidak ada yang memakainya. Anda mendapat pesan sebelum dan sesudah pembaruan keamanan.",
    automaticFailed: "Gagal mengubah pengaturan ini. Coba lagi.",
    tell: {
      willTitle: "Helpovi {{version}} memperbaiki masalah keamanan",
      willBody:
        "Versi ini diinstal otomatis setelah {{from}}, begitu Bot Anda menyelesaikan pekerjaannya, dan paling lambat {{latest}}. Anda bisa menundanya di Pengaturan > Server.\n\n{{notes}}",
      newTitle: "Helpovi {{version}} sudah dirilis",
      newBody: "Instal di Pengaturan > Server kapan pun Anda sempat.\n\n{{notes}}",
      needsTitle: "Helpovi {{version}} memperbaiki masalah keamanan dan menunggu Anda",
      needs: {
        hermes:
          "Perlu Hermes {{hermes}} atau yang lebih baru. Pembaruan Hermes tidak bisa diurungkan, jadi perbarui dulu Hermes di Pengaturan > Server, lalu instal Helpovi di sana.",
        shared:
          "Helpovi lain di komputer ini memakai Hermes yang sama, jadi versi ini tidak diinstal otomatis. Pilih waktu yang tepat, lalu instal di Pengaturan > Server.",
        off: "Instalasi otomatis nonaktif. Instal versi ini di Pengaturan > Server.",
        container:
          "Helpovi ini berjalan dari image Docker. Buat dulu cadangan di Pengaturan, Cadangan lalu unduh. Setelah itu perbarui image-nya di tempat Anda menjalankannya.",
        noService: "Jalankan helpovi update di server untuk menginstalnya.",
      },
      doneTitle: "Helpovi {{version}} sudah terinstal",
      doneBody: "Versi ini menggantikan versi {{from}}. Semuanya sudah berjalan lagi.",
      failedTitle: "Helpovi {{version}} gagal diinstal",
      failedBody:
        "Versi {{from}} tetap berjalan, dan Helpovi tidak mencoba lagi secara otomatis. Lihat apa yang terjadi di Pengaturan > Server.",
      failedAgain:
        "Versi {{from}} tetap berjalan. Helpovi akan mencoba lagi secara otomatis. Lihat apa yang terjadi di Pengaturan > Server.",
      quietTitle: "Mungkin ada pembaruan Helpovi yang terlewat",
      quietBody:
        "Sudah lama server ini tidak menerima kabar pembaruan. Lihat penyebabnya di Pengaturan > Server.",
    },
  },
  hermesCheck: {
    works: "Diperiksa: pesan dan rutinitas berfungsi",
    chats: "Diperiksa: rutinitas berfungsi, pesan tidak",
    routines: "Diperiksa: pesan berfungsi, rutinitas tidak",
    chatsAndRoutines: "Diperiksa: pesan dan rutinitas tidak berfungsi",
    waiting: "Satu pesan dan satu rutinitas akan segera dicoba",
    running: "Mencoba satu pesan dan satu rutinitas…",
    version: "Hermes {{version}}",
    checked: "Hermes {{version}}, diperiksa {{when}}",
    messageSaid: "Pesan Hermes tentang pesan itu: {{reason}}",
    routineSaid: "Pesan Hermes tentang rutinitas itu: {{reason}}",
    next: "Pekerjaan yang terhenti karenanya menunggu. Di Untuk Anda, Anda bisa memeriksa lagi.",
    cost: "Setelah setiap pembaruan Hermes, Bot utama menerima satu pesan singkat dan menjalankan satu rutinitas yang tidak mengirim apa pun. Masing-masing memakan biaya satu balasan kecil.",
  },
  hermesUpdate: {
    start: "Perbarui",
    startUntested: "Tetap perbarui",
    untested: "Hermes {{version}} sudah dirilis, tetapi belum diuji dengan Helpovi ini",
    untestedAny: "Hermes versi baru sudah dirilis, tetapi belum diuji dengan Helpovi ini",
    untestedHint:
      "Versi yang sudah diuji akan datang bersama pembaruan Helpovi. Jika Hermes diperbarui sekarang, sebagian fitur Helpovi bisa berhenti berfungsi, dan Helpovi tidak bisa mengembalikan Hermes ke versi lama.",
    ahead: "Hermes {{version}} lebih baru daripada versi yang diuji dengan Helpovi ini",
    aheadFine:
      "Semua fungsi yang dipakai Helpovi masih tersedia. Perubahan pada perilaku Hermes tidak akan terlihat di sini.",
    aheadUnknown:
      "Helpovi tidak bisa memeriksa apakah semua fungsi yang dipakainya masih tersedia.",
    aheadAffected:
      "Bagian berikut mungkin tidak berfungsi sampai Helpovi diperbarui: {{parts}}. Hermes tidak lagi menyediakan fungsi yang diperlukan bagian itu.",
    part: {
      connection: "koneksi ke Hermes",
      plugin: "plugin Helpovi di Hermes",
      chat: "chat",
      bots: "Bot",
      groups: "grup",
      models: "model dan akun",
      connections: "koneksi",
      passwords: "kata sandi dan kunci",
      abilities: "kemampuan",
      tasks: "tugas",
      routines: "rutinitas",
      memory: "memori",
      files: "file",
      messaging: "aplikasi pesan",
      computer: "komputer Bot",
      voice: "suara",
      apps: "aplikasi",
      settings: "pengaturan server",
    },
    starting: "Memulai pembaruan…",
    waiting:
      "Menunggu {{names}} menyelesaikan pekerjaannya. Sampai saat itu, Hermes tidak mengubah apa pun.",
    waitingAnyone:
      "Menunggu pekerjaan yang sedang berjalan selesai. Sampai saat itu, Hermes tidak mengubah apa pun.",
    waitLeft_other:
      "Jika pekerjaan berlangsung lebih dari {{count}} menit, pembaruan berhenti tanpa mengubah apa pun.",
    stopWork: "Hentikan pekerjaannya dan perbarui sekarang",
    cancel: "Batalkan pembaruan",
    cancelling: "Membatalkan pembaruan…",
    updating: "Memperbarui Hermes…",
    fitting: "Hermes sudah diperbarui. Helpovi sedang bersiap memakainya…",
    steps: "Langkah-langkah Hermes",
    passed: "Pilihan itu sudah tidak tersedia.",
    restarting: "Hermes yang baru sudah terinstal. Helpovi sedang dimulai ulang untuk memakainya…",
    restartingVersion:
      "Hermes {{version}} sudah terinstal. Helpovi sedang dimulai ulang untuk memakainya…",
    done: "Hermes yang baru sudah siap, dan Bot Anda bisa dihubungi lagi.",
    doneVersion: "Hermes {{version}} sudah siap, dan Bot Anda bisa dihubungi lagi.",
    note: "Ada satu hal dari Hermes yang perlu Anda lakukan:",
    notReached:
      "Hermes sudah diperbarui, tetapi Helpovi belum bisa terhubung. Perbaiki koneksi untuk menyambungkannya lagi.",
    failed: "Pembaruan tidak selesai. Jika ada Bot yang tidak menjawab, perbaiki koneksi.",
    refused: "Hermes tidak memulai pembaruan.",
    lost: "Helpovi kehilangan jejak pembaruan ini. Tunggu sebentar, lalu periksa lagi, dan perbaiki koneksi jika ada Bot yang tidak menjawab.",
    cancelled: "Pembaruan dibatalkan. Tidak ada yang berubah.",
    notInstalled:
      "Server ini tidak berjalan dari instalasi yang bisa diperbarui Helpovi, jadi Hermes diperbarui di tempat Hermes diinstal.",
    elsewhere:
      "Hermes ini diperbarui lewat sistem yang menjalankannya, misalnya image container-nya, bukan dari sini.",
    hermesSays: "Pesan dari Hermes",
  },
  whatsNew: {
    title: "Yang baru",
    heading: "Yang baru di Helpovi {{version}}",
    intro: "Helpovi sudah diperbarui. Ini yang baru.",
    row: "Yang baru",
    rowHint: "Hal baru di versi Helpovi ini",
    done: "Mengerti",
    open: "Buka",
    notes: {
      restingFaces: {
        title: "Ponsel Anda bekerja lebih ringan",
        body: "Wajah Bot kini beristirahat saat tidak ada yang terjadi, jadi aplikasi ponsel bekerja lebih sedikit selama obrolan terbuka.",
      },
      appLockTime: {
        title: "Pilih kapan aplikasi ponsel terkunci",
        body: "Saat kunci aplikasi aktif, melihat aplikasi lain sebentar tidak lagi meminta Anda membuktikan identitas. Anda memilih berapa lama boleh pergi.",
      },
      accessAtHome: {
        title: "Akses jarak jauh lebih aman diubah",
        body: "Kini hanya bisa diubah di komputer tempat Helpovi berjalan, jadi tidak ada yang tak sengaja memutus ponselnya sendiri.",
      },
      quietUpdates: {
        title: "Pembaruan terinstal sendiri",
        body: "Kini versi baru diinstal saat tidak ada yang memakai Helpovi dan tidak ada Bot yang bekerja, tanpa langkah apa pun dari Anda. Pemilik bisa menonaktifkannya.",
      },
      worksLocally: {
        title: "Tanpa gangguan di komputer Helpovi sendiri",
        body: "Aplikasi desktop di komputer itu tidak lagi memerlukan koneksi luar. Di browser, halaman yang sama juga bisa dibuka tanpa koneksi luar dengan sekali klik.",
      },
      everyDevice: {
        title: "Notifikasi sampai ke semua perangkat Anda",
        body: "Ponsel, browser, dan aplikasi desktop kini menerima kabar yang sama secara bersamaan. Notifikasi yang gagal terkirim akan dicoba lagi.",
      },
      findSettings: {
        title: "Temukan pengaturan apa pun",
        body: "Pengaturan kini terbagi dalam tiga grup, dan pencarian di atasnya langsung membuka yang Anda cari, tepat di tempatnya.",
      },
      keptForms: {
        title: "Tulisan yang belum selesai tetap ada",
        body: "Tutup tugas baru, rutinitas, atau komentar di tengah jalan, dan isinya masih ada saat Anda kembali, selama aplikasi tetap terbuka.",
      },
      openSource: {
        title: "Helpovi kini open source",
        body: "Lisensinya sekarang Apache 2.0, jadi Anda boleh memakai, mengubah, dan membagikannya, juga untuk bisnis Anda.",
      },
      remoteBack: {
        title: "Akses jarak jauh pulih sendiri",
        body: "Jika koneksi yang membuka Helpovi dari tempat lain terhenti, koneksi itu mulai lagi dengan sendirinya. Perbaikan juga memulihkannya.",
      },
      assistantsDoAll: {
        title: "Asisten AI Anda bisa melakukan semua yang Anda bisa",
        body: "ChatGPT, Claude, dan asisten lain yang Anda hubungkan kini tahu cara kerja di sini dan bisa melakukan semua yang Anda bisa, termasuk mengurus file dan pengaturan.",
      },
      loginsFile: {
        title: "Tambahkan banyak info login sekaligus",
        body: "Ekspor kata sandi dari browser, lalu pilih filenya di halaman Kata sandi milik Bot. Anda yang memilih info login mana yang didapat Bot.",
      },
      fasterChat: {
        title: "Lebih cepat di chat",
        body: "Jawab pertanyaan Bot dengan nomornya, munculkan lagi pesan sebelumnya dengan panah atas, dan tulis “berhenti” untuk menghentikan balasan.",
      },
      lastDay: {
        title: "Rutinitas bisa berakhir sendiri",
        body: "Tentukan hari terakhir untuk sebuah rutinitas, dan setelah hari itu rutinitas tidak berjalan lagi.",
      },
      safeReturn: {
        title: "Cadangan lama bisa dipakai, dan kembali ke versi sebelumnya lebih aman",
        body: "Helpovi kini bisa memulihkan cadangan yang dibuat versi sebelumnya. Saat Anda kembali ke versi sebelumnya, data yang tersimpan juga bisa ikut dikembalikan.",
      },
      updateReady: {
        title: "Pembaruan disiapkan di latar belakang",
        body: "Mulai pembaruan berikutnya, Helpovi mengunduh dan memeriksa versi baru sebelum Anda menginstalnya, jadi waktu tunggunya lebih singkat.",
      },
      ownModel: {
        title: "Bot utama tetap memakai modelnya sendiri",
        body: "Saat Anda memilih model untuk Bot utama, model itu tetap dipakai, meskipun model default untuk Bot lain diubah.",
      },
      saferConnections: {
        title: "Satu celah keamanan ditutup",
        body: "Sebelumnya, seseorang di internet bisa saja membuat Helpovi berhenti bekerja. Versi ini menutup celah itu, dan Anda tidak perlu melakukan apa pun.",
      },
      oneYes: {
        title: "Satu persetujuan untuk semua pekerjaan",
        body: "Dengan akses penuh untuk ruang kerja, Bot mengirim pesan, mengubah data, dan membeli dalam batas tanpa bertanya lagi. Cukup berikan sekali di Kebijakan operasional.",
      },
      findsAndSettles: {
        title: "Bot utama menangani temuannya",
        body: "Dengan akses penuh, Bot utama memeriksa akun yang terhubung tiga kali sehari, menyelesaikan yang perlu dikerjakan, dan memberi tahu Anda di chat.",
      },
      untilDone: {
        title: "Bot terus bekerja sampai tuntas",
        body: "Dalam pekerjaan bertahap, Bot melanjutkan sendiri sampai semuanya selesai. Anda tidak perlu lagi menulis “lanjutkan”.",
      },
      wholeLists: {
        title: "Daftar panjang sekaligus",
        body: "Bot bisa menjawab, mengubah, atau menulis sesuatu untuk setiap baris daftar yang panjang, tanpa mengerjakan satu baris dua kali.",
      },
      outsideAssistants: {
        title: "Pakai Helpovi dari ChatGPT atau Claude",
        body: "Hubungkan asisten AI yang sudah Anda pakai. Asisten bekerja di sini dengan hak Anda, dan Anda bisa memutuskannya kapan saja.",
      },
      freshChat: {
        title: "Mulai chat dari awal",
        body: "Ketik /new untuk meninggalkan pesan sebelumnya. Pesan itu masih bisa dibaca, dan Bot tetap menyimpan memori, aturan, dan keahliannya.",
      },
      workspaceComputers: {
        title: "Bot hanya bekerja di komputer ruang kerja",
        body: "Bot memakai penuh komputer tempat Helpovi berjalan, dan tidak pernah bekerja di ponsel atau komputer Anda sendiri. Perangkat itu Anda pakai untuk menulis dan melihat hasil.",
      },
      mainBotEquips: {
        title: "Bot utama melengkapi Bot lainnya",
        body: "Bot utama memberi alat dan izin yang diperlukan untuk kerja mereka tanpa bertanya, lalu memberi tahu Anda setelahnya. Jika ingin memutuskan sendiri, turunkan tingkat Bot utama di halamannya.",
      },
      botPlugins: {
        title: "Cari plugin untuk Bot Anda",
        body: "Jelajahi alat baru di satu halaman dan berikan ke semua Bot atau hanya yang Anda pilih.",
      },
      routineSkill: {
        title: "Rutinitas mengikuti langkah tertulis",
        body: "Bot bisa menuliskan cara mengerjakan dan memeriksa pekerjaan berulang. Setiap kali berjalan mengikutinya, dan hasilnya diperiksa dengannya.",
      },
      workAsApp: {
        title: "Aplikasi untuk pekerjaan yang berlanjut",
        body: "Untuk pesanan, produk, atau pelanggan yang dipantau berminggu-minggu, Bot bisa membuat aplikasi yang menyimpan riwayatnya. Awalnya hanya Anda yang melihatnya.",
      },
      betterWay: {
        title: "Bot sadar saat berputar-putar",
        body: "Dalam pekerjaan panjang, Bot berhenti sejenak dan bertanya apakah ada cara yang lebih baik.",
      },
      shorterRules: {
        title: "Aturan tetap ringkas",
        body: "Saat memori aktif, Bot memori meringkas aturan bersama pada malam hari. Riwayat perubahan menyimpan setiap teks sebelumnya.",
      },
      newName: {
        title: "Novogent sekarang bernama Helpovi",
        body: "Hanya namanya yang berubah. Bot, chat, file, dan pengaturan Anda tetap sama. Di ponsel, instal aplikasi Helpovi lalu masuk lagi.",
      },
      botsAfterRestart: {
        title: "Bot kembali setelah mulai ulang",
        body: "Mulai ulang atau pembaruan sistem komputer dulu bisa membuat semua Bot tidak terjangkau. Sekarang Bot Anda tetap terhubung.",
      },
      nextStep: {
        title: "Tujuan yang tertinggal mendapat langkah berikutnya",
        body: "Bot yang bertanggung jawab atas tujuan mencari pekerjaan untuk memajukannya, atau bertanya kepada Anda. Anda bisa mengambil alih tujuan kapan saja.",
      },
      secondLook: {
        title: "Pekerjaan penting diperiksa dua kali",
        body: "Sebelum tugas selesai, Bot lain memeriksa angka yang dipakai orang untuk bertindak dan email yang keluar dari perusahaan. Anda bisa menghapus pemeriksaan itu dari suatu tugas.",
      },
      leftToBot: {
        title: "Berhenti menjawab pertanyaan yang sama",
        body: "Setelah lima kali ya langsung untuk satu jenis pertanyaan, Untuk Anda menawarkan untuk menyerahkannya ke Bot selama 90 hari.",
      },
      undoInChat: {
        title: "Urungkan perubahan file di chat",
        body: "“Urungkan” sekarang ada di samping balasan yang mengubah file atau halaman.",
      },
      asksLess: {
        title: "Lihat apakah Bot makin jarang bertanya",
        body: "Minggu demi minggu, lihat berapa banyak pertanyaan yang diajukan Bot dan seberapa banyak pekerjaannya dikembalikan.",
      },
      phoneCatchesUp: {
        title: "Aplikasi ponsel bisa lebih banyak",
        body: "Dari ponsel, rencanakan kartu, mulai rutinitas berdasarkan peristiwa, kelola orang, email, dan memori, serta komentari file.",
      },
      ownersRead: {
        title: "Pemilik bisa membaca semua chat",
        body: "Pemilik bisa membuka yang ditulis orang kepada Bot dan di grup, hanya untuk membaca. Anggota tetap hanya melihat chat sendiri dan yang dibagikan kepada mereka.",
      },
      quietTopics: {
        title: "Topik yang sepi tersimpan sendiri",
        body: "Topik yang tidak ditulisi siapa pun selama 30 hari pindah ke arsip. Topik yang disematkan dan yang masih punya pekerjaan terbuka tetap. Tulis di topik yang diarsipkan dan ia kembali.",
      },
      botMail: {
        title: "Teruskan email ke Bot",
        body: "Pemilik menghubungkan kotak surat ke Bot di halaman Bot. Lalu teruskan yang perlu dikerjakannya. Konfirmasi sekali alamat yang Anda pakai untuk menulis.",
      },
      meetingNotes: {
        title: "Biar Bot mencatat panggilan",
        body: "Kirim Bot ke panggilan Google Meet dari halamannya. Setelahnya Anda membaca ringkasan dan keputusan, dan menaruh tugas di papan.",
      },
      fileVersions: {
        title: "Kembali ke file sebelumnya",
        body: "Saat Bot menyerahkan file lagi, versi sebelumnya tetap ada. Buka file untuk membandingkan atau mengembalikan satu.",
      },
      mailStyle: {
        title: "Bot bisa menulis email seperti Anda",
        body: "Pilih email yang Anda kirim, dan Bot Anda belajar cara Anda menyapa, menjawab, dan menutup. Anda menentukan mana yang disimpan.",
      },
      nameThings: {
        title: "Tunjuk topik, tugas, atau file dengan @",
        body: "Ketik @ di chat Bot dan pilih yang Anda maksud. Bot lalu membaca persis yang itu.",
      },
      decideAlone: {
        title: "Pilih sejauh mana Bot memutuskan sendiri",
        body: "Atur Terbimbing, Standar, atau Mandiri untuk seluruh perusahaan, sebuah tim, atau satu Bot. Pesan Bot Terbimbing ke pihak luar menunggu Anda sebagai draf.",
      },
      sendsOutside: {
        title: "Bot sekarang mengirim ke pihak luar",
        body: "Jika seseorang di perusahaan berdiri di belakang pekerjaannya, pesan Bot terkirim dan dicatat di Keputusan. Pekerjaan yang dimulai oleh pesan dari luar tetap menunggu sebagai draf. Pemilik bisa menahan semua pesan di Kebijakan operasional.",
      },
      peopleRights: {
        title: "Beri orang persis yang mereka perlukan",
        body: "Pemilik menjangkau setiap Bot. Anggota bisa diizinkan membuat Bot, memakai folder kerja, mengatur anggaran, atau mengundang orang, masing-masing tersendiri.",
      },
      freshData: {
        title: "Data lama tidak lagi luput",
        body: "Catat data yang diandalkan perusahaan Anda, Bot yang mengurusnya, dan seberapa lama boleh berumur. Jika sudah terlalu lama, Bot itu diberi tugas memperbaruinya.",
      },
      routineChecked: {
        title: "Bot bisa memeriksa hasil rutinitas",
        body: "Pilih Bot yang membaca setiap hasil rutinitas dan meminta perbaikan. Setelah dua perbaikan, orang yang memutuskan. Rutinitas yang gagal diberikan ke Bot di atasnya.",
      },
      signInCode: {
        title: "Kode setelah kata sandi",
        body: "Tambahkan aplikasi autentikator di Login dan keamanan. Masuk dengan kata sandi lalu juga meminta kodenya.",
      },
      ownLayout: {
        title: "Atur chat sesuka Anda",
        body: "Sembunyikan kedua bilah samping, sematkan chat di atas daftar, dan pilih selebar apa pesan. Perangkat Anda yang lain mengikuti.",
      },
      menuBarPanel: {
        title: "Bot Anda di bilah menu Mac",
        body: "Ikon bilah menu aplikasi desktop membuka panel berisi ruang kerja Anda, Bot-botnya, dan chat cepat.",
      },
      makingBot: {
        title: "Lihat Bot baru disiapkan",
        body: "Saat Hermes menyiapkan Bot baru, halamannya menampilkan setiap langkah yang selesai. Anda bisa meninggalkan halaman itu, Bot tetap dibuat.",
      },
      languageLook: {
        title: "Bahasa dan penampilan pilihan Anda sejak awal",
        body: "Orang baru lebih dulu memilih bahasa dan penampilan untuk perangkatnya. Pilihan awalnya bahasa perangkat itu, atau bahasa Inggris jika bahasa itu belum tersedia.",
      },
      securityUpdates: {
        title: "Pembaruan keamanan diinstal otomatis",
        body: "Helpovi kini menginstal sendiri pembaruan keamanannya dan memberi tahu pemilik. Jika tidak bisa, misalnya di Docker, pemilik mendapat pesan tentang apa yang perlu dilakukan. Pemilik bisa menonaktifkan instalasi otomatis ini di Pengaturan > Server.",
      },
      botsCall: {
        title: "Bot bisa menelepon Anda",
        body: "Bot bisa menelepon Anda di Helpovi saat Anda memintanya atau saat ada hal penting. Anda yang menentukan Bot mana yang boleh menelepon, dan kapan.",
      },
      setupInChat: {
        title: "Siapkan Helpovi lewat chat dengan Bot",
        body: "Bot utama memandu pemilik selama penyiapan di chat. Setelah disetujui, Bot ini mengerjakan sebagian besarnya sendiri.",
      },
      designedCards: {
        title: "Kartu dari Bot kini lebih cantik",
        body: "Gambar atau diagram yang dibuat Bot dalam balasan kini tampil di kartu dengan tepi yang lega, lengkap dengan font dan ikonnya sendiri. Bot memulai dari lima belas desain siap pakai, dan diberi tahu jika teksnya sulit dibaca atau keluar dari kartu.",
      },
      cardsEverywhere: {
        title: "Kartu buatan Bot tampil tanpa menunggu situs lain",
        body: "Kartu buatan Bot tidak lagi menunggu font atau gaya dari situs lain, dan tetap tampil saat Anda membuka Helpovi di alamat tanpa https.",
      },
      repliesStay: {
        title: "Balasan tetap di tempatnya",
        body: "Balasan, atau halaman yang Anda buka darinya dalam layar penuh, tidak lagi tertutup atau hilang sesaat jika balasan Bot berikutnya langsung menyusul.",
      },
      onAMac: {
        title: "Sudah diuji di Mac",
        body: "Helpovi kini sudah dijalankan di Mac dengan Apple silicon: aplikasi desktop, server di latar belakang, pembaruannya, dan Cloudflare Tunnel.",
      },
      pullToRefresh: {
        title: "Tarik untuk memuat ulang di ponsel",
        body: "Di aplikasi yang ditambahkan ke layar utama ponsel, tarik ke bawah dari bagian atas halaman untuk memuatnya lagi dengan versi terbaru.",
      },
      pagesAfterUpdate: {
        title: "Halaman tetap bisa dibuka setelah pembaruan",
        body: "Halaman yang sudah terbuka sejak sebelum pembaruan memuat versi baru dengan sendirinya, tidak lagi berhenti di pesan kesalahan.",
      },
      memoryCap: {
        title: "Memori mendukung lebih banyak model",
        body: "Memori kini meminta jawaban dari setiap model dengan cara yang dikenali model itu, sehingga model seperti DeepSeek bisa menarik pelajaran dari percakapan.",
      },
      notePlaces: {
        title: "Notifikasi membuka tempat yang tepat",
        body: "Notifikasi balasan Bot membuka chat tepat di balasan itu, juga di aplikasi yang ditambahkan ke layar utama ponsel. Permintaan untuk mengambil alih komputer langsung membuka permintaannya.",
      },
      memoryFormat: {
        title: "Memori belajar dengan lebih banyak model",
        body: "Model memori yang menolak format jawaban yang diminta kini menjawab tanpa format itu, sehingga memori tetap menyimpan pelajaran dari percakapan.",
      },
      liveChat: {
        title: "Balasan yang bisa diikuti",
        body: "Balasan muncul selagi Bot menulisnya, juga di ponsel. Pesan yang diedit langsung terlihat, dan teks pada langkah Bot bisa disalin.",
      },
      pauseAll: {
        title: "Jeda semua",
        body: "Satu tombol menahan semua Bot: rutinitas dan pekerjaan baru menunggu sampai ada yang melanjutkan, sedangkan pekerjaan yang sudah berjalan tetap diselesaikan.",
      },
      forYou: {
        title: "Untuk Anda dalam satu daftar",
        body: "Semua yang menunggu Anda ada dalam satu daftar, yang terbaru di atas. Setiap hal terbuka di sampingnya, bisa dijawab di sana, dan bisa diurungkan.",
      },
      views: {
        title: "Tampilan untuk data Bot",
        body: "Bot bisa memakai ulang tampilan tersimpan untuk menyajikan hasil dalam balasan. Buka Tampilan untuk melihat atau menghapus tampilan di ruang kerja Anda.",
      },
      calls: {
        title: "Panggilan yang langsung mendengar Anda",
        body: "Panggilan mendengarkan selagi Anda berbicara, menjawab dalam bahasa Anda, dan mulai bersuara selagi audionya masih dibuat.",
      },
      planBudget: {
        title: "Sisa kuota paket",
        body: "Untuk Bot yang memakai paket langganan, halaman Anggaran menampilkan sisa kuota paket itu.",
      },
      restoreBackup: {
        title: "Pulihkan cadangan dari aplikasi",
        body: "Anda atau Bot bisa memulihkan ruang kerja dari cadangan di halaman Cadangan.",
      },
      usageHistory: {
        title: "Riwayat penggunaan",
        body: "Biaya Bot dan token yang terpakai, per layanan, model, dan Bot, selama 7, 30, atau 90 hari.",
      },
      pageLinks: {
        title: "Tautan ke halaman yang tepat",
        body: "Saat Bot mengarahkan Anda ke pengaturan tertentu, tautannya membuka halaman itu di aplikasi, dan tampil sebagai kartu jika berdiri sendiri.",
      },
      reviews: {
        title: "Tinjau opsi dari Bot satu per satu",
        body: "Setujui, ubah dengan catatan, atau lewati setiap opsi yang diminta Bot untuk ditinjau, lalu kirim semuanya sekaligus.",
      },
      tasksLine: {
        title: "Tugas Bot yang belum selesai di atas chat",
        body: "Baris di atas kotak pesan menampilkan yang masih perlu dikerjakan Bot, dan setiap tugas bisa dibuka dari sana.",
      },
      learning: {
        title: "Pilih cara Bot belajar",
        body: "Di halaman memori Bot, aktifkan atau nonaktifkan belajar mandiri, atau minta Bot bertanya dulu sebelum menyimpan sesuatu.",
      },
      filePanel: {
        title: "File terbuka di samping chat",
        body: "File yang diserahkan Bot terbuka di panel samping, jadi Anda bisa membacanya tanpa meninggalkan percakapan.",
      },
    },
  },
  about: {
    title: "Tentang",
    versionRow: "Versi",
    hermes: "Hermes",
    connection: "Koneksi",
    connected: "Terhubung",
    notConnected: "Tidak terhubung",
    chats: "Tempat chat Anda disimpan",
    chatsLine: "Di Hermes pada server ini.",
    license: "Lisensi",
    licenseLine: "Apache License 2.0. Helpovi gratis dan open source, untuk perusahaan juga.",
    diagnostics: "Unduh file diagnostik",
    diagnosticsPreparing: "Menyiapkan…",
    diagnosticsFooter:
      "Versi dan pengaturan untuk keperluan dukungan. Kunci hanya tertulis sudah diatur atau belum, dan tidak ada pesan, memori, atau file di dalamnya. Tidak ada yang dikirim ke mana pun.",
    diagnosticsFailed: "Gagal menyiapkan file diagnostik. Coba lagi.",
  },
};
