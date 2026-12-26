import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "Alamat email",
  open: "Alamat email {{name}}",
  none: "Belum ada",
  intro:
    "Teruskan email ke {{name}}, tulis di atasnya yang Anda inginkan, dan jawabannya datang di utas email yang sama, hanya untuk Anda. Pekerjaannya juga ada di aplikasi.",
  loadError: "Gagal memuat alamat email.",
  notSetUp: {
    title: "{{name}} belum punya alamat email",
    body: "Pemilik bisa menyiapkannya dengan kotak surat yang sudah Anda punya.",
  },
  address: {
    copy: "Salin alamat",
    copied: "Disalin",
    contact: "Simpan sebagai kontak",
    looked: "Diperiksa {{when}}",
    soon: "Kotak surat diperiksa dalam semenit.",
    behind: "Kotak surat: {{mailbox}}",
  },
  mine: {
    counts: "Email yang Anda kirim dari {{addresses}} memulai pekerjaan.",
    none: "Belum ada email Anda yang memulai pekerjaan. Konfirmasi dulu alamat yang Anda pakai untuk menulis.",
    open: "Alamat email Anda",
  },
  trouble: {
    signIn:
      "Kotak surat tidak lagi menerima kata sandinya. Email menunggu di sana sampai Anda memasukkan yang baru.",
    unreachable: "Kotak surat saat ini tidak bisa dijangkau. Email menunggu di sana.",
    channel:
      "Bot ini sekarang menjawab email sebagai aplikasi pesan. Nonaktifkan Email di sana, atau cabut alamat ini.",
    missing: "Login kotak surat sudah hilang. Siapkan alamat ini lagi.",
  },
  setUp: {
    title: "Pakai kotak surat yang Anda punya",
    change: "Ubah kotak surat",
    note: "Ambil yang memang milik Bot ini, misalnya kotak surat baru yang Anda buka untuknya. {{name}} hanya membaca email baru yang dikirim ke alamatnya dan membiarkan yang lain.",
    mailbox: "Kotak surat",
    mailboxHint: "Alamat yang Anda pakai untuk masuk ke sana",
    invalid: "Tulis alamat lengkap, misalnya ada@company.com.",
    password: "Kata sandinya",
    passwordHint:
      "Gmail, iCloud, Yahoo, dan kebanyakan layanan dengan login dua langkah meminta kata sandi aplikasi di sini. Anda membuatnya di pengaturan keamanan kotak surat.",
    imap: "Server email masuk (IMAP)",
    smtp: "Server email keluar (SMTP)",
    serverHint: "Layanan email Anda mencantumkan keduanya di halaman bantuannya.",
    other: "Orang menulis ke alamat lain",
    otherHint:
      "Hanya jika email untuk alamat itu masuk ke kotak surat ini, misalnya alamat penerusan dari domain Anda sendiri. Jika tidak, kosongkan.",
    submit: "Siapkan",
    working: "Masuk ke kotak surat. Ini bisa makan waktu semenit.",
    done: "{{name}} sekarang punya alamat email.",
    failed: "Gagal menyiapkannya. Coba lagi.",
  },
  refused: {
    signIn: "Kotak surat tidak menerima alamat dan kata sandi ini.",
    unreachable: "Server email tidak menjawab. Periksa nama kedua server.",
    channel:
      "Sebuah Bot sudah menjawab kotak surat ini sebagai aplikasi pesan. Nonaktifkan dulu Email di sana.",
    missing: "Login gagal disimpan. Coba lagi.",
    receiver:
      "Kotak surat ini belum menunjukkan siapa pengirim email sebenarnya, jadi pemalsu bisa memberi Bot tugas. Kirim setidaknya tiga email dari dua layanan email berbeda, lalu coba lagi. Jika tetap begini, pakai kotak surat dari layanan lain.",
    taken: "Bot lain sudah menerima email ini. Pilih alamat lain.",
  },
  turnOff: {
    action: "Cabut alamat",
    title: "Cabut alamat ini?",
    body: "{{name}} tidak lagi membaca atau menjawab email, dan kata sandi kotak surat dihapus di sini. Kotak surat tetap menyimpan emailnya.",
    confirm: "Cabut",
    done: "Alamat dicabut.",
    failed: "Gagal mencabutnya. Coba lagi.",
  },
  others: {
    title: "Email dari orang lain",
    note: "Email ini tidak memulai apa pun dan tidak ada yang mendapat jawaban. Tercantum selama 30 hari.",
    empty: "Tidak ada email lain yang masuk.",
    loadError: "Gagal memuat email lain.",
    noSubject: "Tanpa subjek",
    reason: {
      unknown: "Belum ada orang di sini yang mengonfirmasi alamat ini",
      automated: "Dikirim oleh mesin, misalnya balasan otomatis di luar kantor",
      unproven: "Pengirim tidak bisa diverifikasi",
      rights: "Orang ini tidak boleh memberi Bot tugas",
      large: "Lebih besar dari {{size}} MB",
      many: "Lebih dari {{count}} email dari orang ini dalam satu jam",
    },
    add: "Tambah pengirim",
    addTitle: "Alamat siapa ini?",
    addNote:
      "{{address}} mendapat email berisi tautan. Setelah orang itu membukanya di sini dalam keadaan sudah masuk, email dari sana memulai pekerjaan. Email ini tidak dikerjakan, jadi minta mereka mengirimnya lagi.",
    person: "Orang",
    choose: "Pilih orang",
    send: "Kirim tautan",
    sent: "Tautan sedang dikirim ke {{address}}.",
    delete: "Hapus",
    deleteLabel: "Hapus email “{{subject}}”",
    deleted: "Dipindahkan ke tempat sampah kotak surat.",
    onlyHere: "Dikeluarkan dari daftar ini. Emailnya sendiri masih ada di kotak surat.",
    deleteFailed: "Gagal menghapusnya. Coba lagi.",
  },
  my: {
    title: "Alamat email Anda",
    row: "Email yang Anda kirim ke Bot dari salah satu alamat ini memulai pekerjaan",
    intro:
      "Bot dengan alamat email mengerjakan yang Anda teruskan kepadanya. Bot menganggap email sebagai milik Anda hanya jika datang dari alamat yang Anda konfirmasi di sini. Isinya lalu tetap ada di chat Anda, dan pengirim serta subjeknya disimpan 90 hari agar email berikutnya di utas yang sama berlanjut di sana.",
    loadError: "Gagal memuat alamat Anda.",
    empty: "Anda belum mengonfirmasi alamat.",
    confirmed: "Dikonfirmasi",
    waiting: "Menunggu Anda membuka tautan",
    remove: "Hapus",
    removeLabel: "Hapus {{address}}",
    removed: "{{address}} tidak lagi memulai pekerjaan.",
    removeFailed: "Gagal menghapusnya. Coba lagi.",
    label: "Tambah alamat",
    hint: "Anda mendapat email berisi tautan yang berlaku sehari.",
    add: "Kirim tautan",
    sent: "Tautan sedang dikirim ke {{address}}.",
    again: "Kirim lagi",
    confirmTitle: "Konfirmasi alamat Anda",
    confirmBody:
      "Email dari alamat tujuan tautan ini akan memulai pekerjaan atas nama Anda. Konfirmasi hanya jika Anda meminta tautan ini atau pemilik mengirimkannya untuk Anda.",
    confirm: "Konfirmasi",
    done: "Email dari {{address}} sekarang memulai pekerjaan.",
    expired:
      "Tautan ini sudah lama, sudah dipakai, atau dikirim ke akun orang lain. Minta yang baru di bawah.",
    confirmFailed: "Gagal mengonfirmasi. Coba lagi.",
  },
  link: {
    noMailbox:
      "Belum ada Bot yang bisa Anda kirimi pesan yang punya alamat email, jadi tidak ada yang bisa mengirim tautan.",
    tooMany:
      "Alamat atau tautannya sudah terlalu banyak untuk saat ini. Coba lagi sejam lagi, atau hapus satu.",
    taken: "Alamat ini sudah dikonfirmasi untuk sebuah akun.",
    unsent: "Email gagal terkirim. Periksa alamatnya, lalu coba lagi.",
    failed: "Gagal mengirim tautan. Coba lagi.",
  },
  notice: {
    list: "Email atas nama Anda",
    title: {
      unproven: "Email atas nama Anda masuk dan tidak bisa diverifikasi",
      unknown: "Email atas nama Anda tidak memulai apa pun",
      automated: "Email otomatis atas nama Anda tidak memulai apa pun",
      rights: "Anda tidak bisa memberi {{name}} tugas lewat email",
      large: "Email Anda terlalu besar untuk {{name}}",
      many: "Anda mengirim {{name}} banyak email dalam satu jam",
      read: "{{name}} gagal membaca email Anda",
      work: "{{name}} tidak menyelesaikan pekerjaan dari email Anda",
      unsent: "Jawaban {{name}} untuk email Anda mungkin tidak sampai",
    },
    body: {
      unproven:
        "Tidak ada yang dimulai dan tidak ada yang mendapat jawaban. Jika Anda yang mengirimnya, taruh alamat {{name}} di Kepada lalu kirim lagi. Jika sudah ada di sana, layanan email Anda tidak memberi bukti bahwa itu Anda, jadi tulis dari alamat Anda yang lain. Jika bukan Anda yang mengirim, ada yang memakai alamat Anda.",
      unknown: "Kirim lagi dari alamat yang sudah Anda konfirmasi.",
      automated:
        "Tidak perlu apa-apa, kecuali Anda sendiri yang menulisnya. Kalau begitu, kirim lagi sebagai email baru.",
      rights: "Minta kepada pemilik hak untuk memberi Bot ini tugas, lalu kirim lagi.",
      large:
        "Email sampai {{size}} MB diterima. Kirim dengan file yang lebih kecil, atau tambahkan di chat.",
      many: "Email ini melebihi batas {{count}} per jam dan tidak dikerjakan. Kirim lagi nanti.",
      read: "Sudah tidak ada di kotak surat, atau pengirimnya tidak bisa diverifikasi lagi. Kirim sekali lagi.",
      work: "Buka chat untuk melihat sejauh mana, atau kirim email itu lagi.",
      unsent: "Tidak dikirim untuk kedua kalinya. Anda bisa membacanya di chat.",
    },
    line: "“{{subject}}” ke {{address}}, {{when}}",
    seen: "Selesai",
    seenFailed: "Gagal menyingkirkannya. Coba lagi.",
  },
  chat: {
    line: "Email dari {{name}}: {{subject}}",
    noSubject: "Email dari {{name}}",
    files: "Disertai: {{files}}",
  },
  letter: {
    answer: "{{name}} menjawab ini di Novogent. Seluruh percakapan: {{url}}",
    confirmSubject: "Konfirmasi alamat email Anda untuk Novogent",
    confirm:
      "Halo,\n\njika Anda mengonfirmasi {{address}}, Anda bisa meneruskan email ke {{name}} dari alamat itu dan mendapat jawabannya di sini.\n\nBuka tautan ini dalam keadaan sudah masuk ke akun Novogent Anda sendiri. Berlaku selama sehari:\n{{url}}\n\nJika Anda tidak tahu ini tentang apa, abaikan saja.",
  },
};
