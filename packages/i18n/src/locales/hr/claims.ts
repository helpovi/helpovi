import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Potvrđeno",
  script: "Odradila skripta, usluga nije potvrdila",
  unconfirmed: "Nije potvrđeno",
  title: {
    proven: "Zapis pokazuje da je napravljeno",
    script: "Usluga to nije potvrdila",
    unconfirmed: "Zapis to ne pokazuje",
  },
  explain: {
    proven: "Ove je pozive obavio Bot {{name}} i svi su prošli.",
    script:
      "{{name}} koristi skriptu ili web-stranicu. Izvršavanje je prošlo, ali sama usluga nije javila da je posao obavljen.",
    unconfirmed: "{{name}} tvrdi da je napravljeno, ali iza toga ne stoji nijedan uspješan poziv.",
  },
  said: "Što kaže {{name}}",
  open: "Otvori na {{site}}",
  number: "Broj: {{number}}",
  check: "Provjeri",
  ask: "Pogledaj u samoj usluzi je li ovo stvarno napravljeno i javi mi što nađeš. Nemoj to raditi ponovno dok ne znaš:\n\n{{words}}",
  nobodyChecked: "Ovo nitko nije provjerio.",
};
