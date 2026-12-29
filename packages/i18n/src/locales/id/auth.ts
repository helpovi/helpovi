import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Masuk",
  signOut: "Keluar",
  welcomeBack: "Selamat datang kembali",
  signInHint: "Baru di sini? Minta tautan undangan kepada orang yang menyiapkan Helpovi.",
  ownerTitle: "Siapkan Helpovi",
  ownerIntro:
    "Anda orang pertama di sini. Anda bisa mengelola ruang kerja ini dan mengundang orang lain.",
  dataMissing:
    "Jika Helpovi ini sudah punya perusahaan, berhenti di sini: datanya tidak tersambung ke server ini.",
  dataMissingCheck:
    "Kalau begitu, jangan buat akun di sini. Sambungkan lagi volume atau folder yang menyimpan data perusahaan di /opt/data, lalu mulai ulang Helpovi. Perusahaan Anda akan kembali seperti semula. Jika ini Helpovi baru, lanjutkan di bawah.",
  dataLost:
    "Server ini tidak menyimpan datanya. Semua isinya hilang saat server diperbarui atau diganti. Sambungkan volume bernama atau folder di /opt/data sebelum membuat akun.",
  ownerCode: "Kode penyiapan",
  ownerCodeHint: "Kode yang muncul di akhir instalasi, atau HELPOVI_OWNER_CODE di container.",
  ownerCodeMissing: "Masukkan kode penyiapan",
  invitedTitle: "Anda diundang",
  invitedIntro:
    "Buat akun untuk bekerja dengan Bot di ruang kerja ini. Pemilik ruang kerja bisa membaca yang Anda tulis kepada Bot.",
  createAccount: "Buat akun",
  toSignIn: "Ke halaman login",
  unreachable: "Saat ini tidak bisa terhubung ke Helpovi.",
  name: "Nama",
  email: "Email",
  password: "Kata sandi",
  submitting: "Memproses…",
  invalidEmail: "Masukkan alamat email yang valid",
  shortName: "Pakai setidaknya 2 karakter",
  shortPassword: "Pakai setidaknya 8 karakter",
  signInWithPasskey: "Masuk dengan kunci sandi",
  signInWithPassword: "Masuk dengan kata sandi",
  orPassword: "Atau pakai email dan kata sandi",
  passkeyWaiting: "Menunggu kunci sandi Anda…",
  createAccountWithPasskey: "Buat akun dengan kunci sandi",
  createAccountWithPassword: "Buat akun dengan kata sandi",
  usePasswordInstead: "Pakai kata sandi saja",
  usePasskeyInstead: "Pakai kunci sandi saja",
  code: {
    title: "Masukkan kode Anda",
    body: "Buka aplikasi autentikator, lalu masukkan enam angka yang ditampilkan untuk ruang kerja ini.",
    label: "Kode enam angka",
    backupTitle: "Masukkan kode cadangan",
    backupBody:
      "Pakai salah satu kode yang Anda simpan saat mengaktifkan aplikasi. Setiap kode hanya berlaku sekali.",
    backupLabel: "Kode cadangan",
    useBackup: "Pakai kode cadangan",
    useApp: "Pakai aplikasi autentikator",
    trust: "Jangan minta kode di perangkat ini selama 30 hari",
    submit: "Lanjutkan",
    checking: "Memeriksa…",
  },
  passkeyNotHere: "Kunci sandi tidak berfungsi di alamat ini, jadi akun ini memakai kata sandi.",
};
