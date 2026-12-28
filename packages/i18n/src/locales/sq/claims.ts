import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "U konfirmua",
  script: "Bërë nga një skript, e pakonfirmuar nga shërbimi",
  unconfirmed: "E pakonfirmuar",
  title: {
    proven: "Regjistrimi tregon se u bë",
    script: "Shërbimi nuk e konfirmoi",
    unconfirmed: "Regjistrimi nuk e tregon",
  },
  explain: {
    proven: "{{name}} bëri këto thirrje, dhe të gjitha kaluan.",
    script:
      "{{name}} përdori një skript ose një faqe interneti. Ai u ekzekutua, por vetë shërbimi nuk tha se u krye.",
    unconfirmed: "{{name}} thotë se kjo u bë, por pas saj nuk qëndron asnjë thirrje e suksesshme.",
  },
  said: "Çfarë tha {{name}}",
  open: "Hape te {{site}}",
  number: "Numri: {{number}}",
  check: "Kontrolloje",
  ask: "Shiko te vetë shërbimi nëse kjo u bë vërtet, dhe më thuaj çfarë gjen. Mos e bëj përsëri pa e ditur:\n\n{{words}}",
  nobodyChecked: "Këtë nuk e kontrolloi askush.",
};
