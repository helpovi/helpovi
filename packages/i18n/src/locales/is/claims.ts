import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Staðfest",
  script: "Gert með skriftu, þjónustan staðfesti það ekki",
  unconfirmed: "Óstaðfest",
  title: {
    proven: "Færslan sýnir að þetta var gert",
    script: "Þjónustan staðfesti það ekki",
    unconfirmed: "Færslan sýnir það ekki",
  },
  explain: {
    proven: "{{name}} gerði þessi köll og þau tókust.",
    script:
      "{{name}} notaði skriftu eða vefsíðu. Hún keyrði, en þjónustan sjálf sagði ekki að þetta væri gert.",
    unconfirmed: "{{name}} segir að þetta sé gert, en ekkert kall sem tókst styður það.",
  },
  said: "Það sem {{name}} sagði",
  open: "Opna á {{site}}",
  number: "Númer: {{number}}",
  check: "Athuga",
  ask: "Kannaðu í þjónustunni sjálfri hvort þetta hafi virkilega verið gert og segðu mér hvað þú finnur. Ekki gera það aftur fyrr en þú veist það:\n\n{{words}}",
  nobodyChecked: "Enginn athugaði þetta.",
};
