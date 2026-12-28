import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Potvrđeno",
  script: "Uradila skripta, usluga nije potvrdila",
  unconfirmed: "Nije potvrđeno",
  title: {
    proven: "Zapis pokazuje da je urađeno",
    script: "Usluga to nije potvrdila",
    unconfirmed: "Zapis to ne pokazuje",
  },
  explain: {
    proven: "Ove pozive obavio je Bot {{name}} i svi su prošli.",
    script:
      "{{name}} koristi skriptu ili web stranicu. Izvršavanje je prošlo, ali sama usluga nije javila da je posao obavljen.",
    unconfirmed: "{{name}} tvrdi da je urađeno, ali iza toga ne stoji nijedan uspješan poziv.",
  },
  said: "Šta kaže {{name}}",
  open: "Otvori na {{site}}",
  number: "Broj: {{number}}",
  check: "Provjeri",
  ask: "Pogledaj u samoj usluzi je li ovo stvarno urađeno i javi mi šta nađeš. Nemoj to raditi ponovo dok ne znaš:\n\n{{words}}",
  nobodyChecked: "Ovo niko nije provjerio.",
};
