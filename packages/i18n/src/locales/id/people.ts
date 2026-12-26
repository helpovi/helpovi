import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Orang",
  intro:
    "Siapa yang punya akun, Bot mana yang dipakai tiap orang, dan apa lagi yang boleh mereka lakukan.",
  introInviter:
    "Tautan undangan yang Anda buat. Setiap tautan memungkinkan satu orang membuat akun.",
  forbidden:
    "Hanya pemilik, atau orang yang diizinkan pemilik untuk mengundang, yang bisa membuka ini.",
  loadError: "Gagal memuat daftar orang.",
  list: "Akun",
  closed: "Akun ditutup",
  closedSince: "Ditutup pada {{date}}",
  you: "{{name}} (Anda)",
  everything: "Pemilik · semua Bot dan semua izin",
  role: {
    label: "Peran",
    owner: "Pemilik",
    member: "Anggota",
    ownerHint:
      "Melakukan semuanya di ruang kerja dan bekerja dengan setiap Bot. Chat pribadi orang lain tetap tertutup baginya.",
    memberHint: "Memakai Bot yang Anda berikan dan melakukan yang Anda aktifkan di bawah.",
    last: "Ruang kerja perlu satu pemilik, jadi jadikan dulu orang lain pemilik.",
    made: "{{name}} sekarang pemilik.",
    removed: "{{name}} sekarang anggota.",
    failed: "Gagal mengubahnya. Coba lagi.",
  },
  permissions: {
    title: "Di ruang kerja",
    makeBots: "Membuat Bot",
    files: "Folder kerja",
    budget: "Anggaran",
    invite: "Undang orang",
  },
  hints: {
    makeBots:
      "Bot mereka menjalankan perintah di container, tetapi langkah di browser berjalan di server itu sendiri. Aktifkan hanya untuk orang yang Anda percayai dengan server.",
    files: "Membuka, mengubah, dan menghapus setiap file yang dikerjakan Bot.",
    budget: "Melihat biaya, dan mengubah anggaran ruang kerja serta Bot yang mereka pakai.",
    invite: "Memberi orang baru tidak lebih dari yang mereka punya sendiri.",
  },
  switch: {
    makeBots: "{{name}} boleh membuat Bot",
    files: "{{name}} boleh memakai folder kerja",
    budget: "{{name}} boleh mengubah anggaran",
    invite: "{{name}} boleh mengundang orang",
  },
  changedMeanwhile: "Ada yang mengubah ini sementara itu. Lihat lagi, lalu ubah.",
  saveFailed: "Gagal menyimpan. Coba lagi.",
  close: {
    title: "Tutup akun",
    hint: "Mereka dikeluarkan di semua tempat dan tidak bisa masuk. Chat dan Bot mereka tetap ada untuk saat Anda membukanya lagi.",
    own: "Anda tidak bisa menutup akun sendiri. Pemilik lain bisa.",
    reopen: "Buka akun lagi",
    reopenHint: "Mereka masuk seperti dulu dan mendapat kembali Bot serta chatnya.",
    done: "Akun {{name}} ditutup.",
    undo: "Urungkan",
    reopened: "Akun {{name}} dibuka lagi.",
    failed: "Gagal mengubah akun. Coba lagi.",
  },
};
