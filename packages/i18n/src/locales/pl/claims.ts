import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Potwierdzone",
  script: "Zrobione skryptem, usługa nie potwierdziła",
  unconfirmed: "Niepotwierdzone",
  title: {
    proven: "Zapis pokazuje, że to zrobiono",
    script: "Usługa tego nie potwierdziła",
    unconfirmed: "Zapis tego nie pokazuje",
  },
  explain: {
    proven: "Bot {{name}} wykonał te wywołania i wszystkie się powiodły.",
    script:
      "Bot {{name}} użył skryptu lub strony internetowej. Zadziałało, ale sama usługa nie potwierdziła, że to zrobiono.",
    unconfirmed:
      "Bot {{name}} twierdzi, że to zrobiono, ale nie stoi za tym żadne udane wywołanie.",
  },
  said: "Co mówi {{name}}",
  open: "Otwórz w {{site}}",
  number: "Numer: {{number}}",
  check: "Sprawdź",
  ask: "Sprawdź w samej usłudze, czy to naprawdę zostało zrobione, i powiedz mi, co znajdziesz. Nie rób tego ponownie, dopóki się nie dowiesz:\n\n{{words}}",
  nobodyChecked: "Nikt tego nie sprawdził.",
};
