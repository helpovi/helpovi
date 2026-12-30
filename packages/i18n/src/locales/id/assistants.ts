import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Asisten AI",
  intro:
    "Asisten AI yang Anda pakai di tempat lain, seperti ChatGPT atau Claude, bisa bekerja di Helpovi untuk Anda. Asisten bisa melakukan semua yang bisa Anda lakukan di sini.",
  loadFailed: "Gagal memuat asisten.",
  address: {
    title: "Alamat untuk asisten",
    row: "Alamat Helpovi ini",
    copy: "Salin alamat",
    copied: "Disalin",
    footer:
      "Berikan hanya kepada asisten yang Anda pakai sendiri. Asisten akan meminta izin Anda di sini sebelum bisa melakukan apa pun.",
    localOnly:
      "Alamat ini hanya berfungsi untuk aplikasi asisten di komputer ini. ChatGPT dan asisten lain di internet memerlukan alamat https yang bisa menjangkau Helpovi ini dari luar.",
    setUp: "Siapkan akses jarak jauh",
    askOwner: "Pemilik menyiapkannya di Pengaturan > Akses jarak jauh.",
  },
  steps: {
    title: "Cara menghubungkan",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "Di pengaturan ChatGPT, tambahkan konektor kustom, disebut juga server MCP. Tempel alamat di atas dan pilih OAuth sebagai cara masuk. ChatGPT lalu membuka Helpovi ini. Masuk di sini dan pilih “Izinkan”.",
    othersTitle: "Claude, Cursor, Codex, dan lainnya",
    others:
      "Tambahkan server MCP jarak jauh dengan alamat di atas. Asisten membuka Helpovi ini dan meminta izin Anda dengan cara yang sama.",
  },
  connected: {
    title: "Asisten terhubung",
    empty: "Belum ada. Asisten muncul di sini setelah Anda mengizinkannya.",
    lastUsed: "Dipakai {{time}}",
    neverUsed: "Belum pernah dipakai",
    where: "{{host}} · {{used}}",
    disconnect: "Putuskan",
    disconnectFailed: "Gagal memutuskan. Coba lagi.",
    footer: "Asisten yang diputuskan langsung berhenti. Asisten bisa meminta izin lagi.",
  },
  consent: {
    title: "Hubungkan asisten",
    signInFirst: "Masuk dulu. Lalu putuskan apakah asisten boleh bekerja di sini atas nama Anda.",
    body: "{{assistant}} meminta untuk bekerja di Helpovi sebagai {{name}}.",
    unnamed: "Sebuah asisten",
    can: "Asisten akan bisa melakukan semua yang bisa Anda lakukan di sini: bicara dengan Bot Anda, memberi dan memantau tugas, membaca file, dan mengubah pengaturan.",
    returns:
      "Setelah memilih, Anda kembali ke {{host}}. Izinkan hanya jika Anda sendiri yang memulai ini di sana.",
    returnsToApp:
      "Setelah memilih, Anda kembali ke sebuah aplikasi di komputer ini. Izinkan hanya jika Anda sendiri yang memulai ini di aplikasi itu.",
    undo: "Anda bisa memutuskannya kapan saja di Pengaturan > Asisten AI.",
    allow: "Izinkan",
    deny: "Jangan izinkan",
    working: "Menghubungkan…",
    left: "Selesai. Anda bisa kembali ke asisten.",
    nothing:
      "Tidak ada yang perlu disetujui di sini. Mulai dari asisten Anda. Asisten akan membuka halaman ini saat memerlukan Anda.",
    stale: "Permintaan ini sudah tidak berlaku. Mulai lagi dari asisten Anda.",
    failed: "Gagal menghubungi server. Coba lagi.",
  },
};
