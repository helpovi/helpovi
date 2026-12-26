import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Dihapus",
  intro: "Bot dan topik tersimpan di sini 30 hari. Setelah itu dihapus permanen.",
  restoreNote:
    "Bot kembali beserta chat, memori, keahlian, dan orang yang bisa memakainya. Rutinitasnya kembali dalam keadaan dijeda. Pekerjaan yang diambil alih Bot lain tetap di sana.",
  empty: "Tidak ada yang dihapus dalam 30 hari terakhir.",
  loadError: "Gagal membaca yang dihapus.",
  bots: "Bot",
  topics: "Topik",
  untitled: "Topik tanpa nama",
  deletedOn: "Dihapus pada {{date}}",
  deletedBy: "Dihapus oleh {{name}} pada {{date}}",
  goesOn: "Hilang permanen pada {{date}}",
  with: "Dengan {{name}}",
  botFirst: "Pulihkan {{name}} dulu. Setelah itu topik bisa dipulihkan di sini.",
  botFirstUnnamed: "Pulihkan Bot-nya dulu. Setelah itu topik bisa dipulihkan di sini.",
  notYours: "Yang memulai topik ini bisa memulihkannya.",
  failed: {
    unreachable: "Gagal dihapus permanen: komputernya tidak menjawab. Server akan mencoba lagi.",
    busy: "Gagal dihapus permanen: sebuah Bot sedang bekerja di dalamnya. Server akan mencoba lagi.",
    refused: "Gagal dihapus permanen. Server akan mencoba lagi.",
  },
  restore: "Pulihkan",
  restoreNamed: "Pulihkan {{name}}",
  undo: "Urungkan",
  botRestored: "{{name}} sudah kembali. Rutinitasnya dijeda.",
  topicRestored: "{{name}} sudah kembali.",
  restoreFailed: "Gagal memulihkan {{name}}. Masih ada di Pengaturan, Dihapus.",
  purge: "Hapus sekarang",
  options: "Opsi untuk {{name}}",
  confirm: {
    title: "Hapus {{name}} permanen?",
    bot: "Chat, memori, keahlian, pengaturan, dan catatan rapatnya dihapus sekarang, bagi semua orang. Tidak ada yang bisa mengembalikannya.",
    topic:
      "Pesannya dihapus sekarang, bagi semua yang membacanya. Tidak ada yang bisa mengembalikannya. Yang dipelajari Bot darinya tetap ada di memorinya.",
    cancel: "Biarkan",
    confirm: "Hapus permanen",
  },
  purged: "{{name}} dihapus permanen.",
  purgeLater: "{{name}} belum bisa dihapus permanen. Server akan mencoba lagi.",
  purgeFailed: "Gagal menghapus {{name}} permanen. Coba lagi.",
};
