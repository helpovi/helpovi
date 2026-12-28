import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Patvirtinta",
  script: "Atliko skriptas, paslauga nepatvirtino",
  unconfirmed: "Nepatvirtinta",
  title: {
    proven: "Įrašas rodo, kad tai atlikta",
    script: "Paslauga to nepatvirtino",
    unconfirmed: "Įrašas to nerodo",
  },
  explain: {
    proven: "Šias užklausas atliko {{name}}, ir visos pavyko.",
    script:
      "{{name}} naudojo skriptą arba puslapį. Jis suveikė, bet pati paslauga nepranešė, kad tai atlikta.",
    unconfirmed: "{{name}} teigia, kad tai atlikta, bet už to nėra nė vienos sėkmingos užklausos.",
  },
  said: "Ką sako {{name}}",
  open: "Atidaryti „{{site}}“",
  number: "Numeris: {{number}}",
  check: "Patikrinti",
  ask: "Pažiūrėk pačioje paslaugoje, ar tai tikrai padaryta, ir pasakyk, ką radai. Kol nežinai, nedaryk to dar kartą:\n\n{{words}}",
  nobodyChecked: "Šito niekas netikrino.",
};
