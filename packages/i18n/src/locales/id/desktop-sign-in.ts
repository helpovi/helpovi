import type { Translated } from "../../translation";

export const desktopSignIn: Translated = {
  withBrowser: "Masuk lewat browser",
  withBrowserHint: "Browser bisa memakai kunci sandi Anda.",
  starting: "Membuka browser…",
  waitingTitle: "Lanjutkan di browser",
  waitingBody:
    "Masuk di sana dan setujui kode ini. Setelah itu, Anda otomatis masuk di jendela ini.",
  code: "Kode",
  openAgain: "Buka browser lagi",
  cancel: "Batal",
  denied: "Permintaan login ditolak di browser.",
  expired: "Kode kedaluwarsa sebelum disetujui.",
  failed: "Gagal memulai login. Periksa koneksi, lalu coba lagi.",
  tryAgain: "Coba lagi",
  approval: {
    title: "Masuk ke aplikasi",
    signInFirst: "Masuk di sini dulu. Setelah itu, setujui kode yang ditampilkan aplikasi.",
    body: "Aplikasi Novogent meminta masuk sebagai {{name}}. Setujui hanya jika aplikasi Anda sedang menampilkan kode yang sama.",
    approve: "Setujui",
    deny: "Tolak",
    working: "Menyimpan…",
    approved: "Aplikasi sudah masuk. Halaman ini bisa ditutup.",
    denied: "Ditolak. Aplikasi tetap dalam keadaan keluar.",
    invalid: "Kode ini tidak berlaku. Mulai lagi di aplikasi.",
    expired: "Kode ini sudah kedaluwarsa. Mulai lagi di aplikasi.",
    used: "Kode ini sudah dipakai. Mulai lagi di aplikasi jika perlu.",
    enterCode: "Kode dari aplikasi",
    continue: "Lanjut",
    loadFailed: "Gagal memeriksa kode. Coba lagi.",
  },
};
