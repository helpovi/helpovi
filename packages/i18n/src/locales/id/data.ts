import type { Translated } from "../../translation";

export const data: Translated = {
  title: "Data",
  intro:
    "Daftar dan data yang dikerjakan Bot Anda. Masing-masing punya Bot yang menjaganya tetap benar, dan saat sudah terlalu lama, Bot itu otomatis diberi tugasnya.",
  rowDetail: "Yang dikerjakan Bot Anda, dan siapa yang menjaganya tetap benar",
  count_other: "{{count}} kumpulan data",
  countStale_other: "{{count}} sudah usang",
  loadError: "Saat ini tidak bisa memuat data. Pastikan server berjalan, lalu coba lagi.",
  empty: "Belum ada data di sini",
  emptyDetail:
    "Beri tahu Bot daftar mana yang perlu dijaga tetap benar, misalnya harga pemasok atau stok. Bot akan menyiapkan daftarnya, mengisinya, dan menambahkannya di sini.",
  stale: "Usang",
  fresh: "Terbaru",
  staleFooter: "Bot masing-masing, atau Bot di atasnya, sudah diberi tugasnya.",
  line: "{{bot}} · {{when}}",
  asked: "Sedang dikerjakan",
  missing: "Belum ada isinya",
  sheet: {
    place: "Tempatnya",
    file: "{{file}} di File",
    app: "Entri aplikasi {{app}}",
    outside: "Di luar Novogent",
    source: "Asalnya",
    freshAt: "Terakhir benar",
    keeper: "Diurus oleh",
    valid: "Usang setelah",
    validHint: "Lalu Bot-nya membacanya lagi dari sumbernya.",
    never: "Tidak pernah",
    hours_other: "{{count}} jam",
    days_other: "{{count}} hari",
    wakes: "Beri tahu Bot-nya soal entri baru",
    wakesHint:
      "Saat ada yang menambah atau mengubah sesuatu, Bot memeriksanya dalam beberapa menit.",
    save: "Simpan",
    remove: "Keluarkan dari daftar",
    readOnly: "Siapa pun yang boleh memberi {{bot}} tugas bisa mengubahnya.",
  },
  saved: "Tersimpan",
  removed: "Dikeluarkan dari daftar. Datanya sendiri masih ada.",
  gone: "Ini sudah berubah sementara itu. Tutup lalu buka lagi.",
  failed: "Gagal menyimpan. Coba lagi.",
};
