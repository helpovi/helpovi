import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Terkonfirmasi",
  script: "Dikerjakan lewat script, tidak dikonfirmasi layanan",
  unconfirmed: "Belum terkonfirmasi",
  title: {
    proven: "Data menunjukkan sudah dikerjakan",
    script: "Layanan tidak mengonfirmasinya",
    unconfirmed: "Data tidak menunjukkannya",
  },
  explain: {
    proven: "{{name}} melakukan panggilan ini, dan semuanya berhasil.",
    script:
      "{{name}} memakai script atau halaman web. Script itu berjalan, tetapi layanannya sendiri tidak menyatakan bahwa hal ini sudah dikerjakan.",
    unconfirmed:
      "{{name}} mengatakan ini sudah dikerjakan, tetapi tidak ada panggilan berhasil yang mendukungnya.",
  },
  said: "Yang dikatakan {{name}}",
  open: "Buka di {{site}}",
  number: "Nomor: {{number}}",
  check: "Periksa",
  ask: "Periksa di layanannya sendiri apakah ini benar sudah dikerjakan, dan beri tahu saya temuanmu. Jangan kerjakan lagi sebelum tahu pasti:\n\n{{words}}",
  nobodyChecked: "Belum ada yang memeriksanya.",
};
