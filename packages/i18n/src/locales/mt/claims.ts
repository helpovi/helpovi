import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "Ikkonfermat",
  script: "Magħmul minn script, mhux ikkonfermat mis-servizz",
  unconfirmed: "Mhux ikkonfermat",
  title: {
    proven: "Ir-rekord juri li sar",
    script: "Is-servizz ma kkonfermahx",
    unconfirmed: "Ir-rekord ma jurihx",
  },
  explain: {
    proven: "Il-Bot {{name}} għamel dawn is-sejħiet, u rnexxew kollha.",
    script:
      "Il-Bot {{name}} uża script jew paġna tal-web. Dan ħadem, iżda s-servizz innifsu ma qalx li sar.",
    unconfirmed: "Il-Bot {{name}} jgħid li dan sar, iżda l-ebda sejħa b’suċċess ma turih.",
  },
  said: "Dak li qal il-Bot {{name}}",
  open: "Iftaħ fuq {{site}}",
  number: "Numru: {{number}}",
  check: "Iċċekkjah",
  ask: "Iċċekkja fis-servizz innifsu jekk dan tassew sarx, u għidli x’issib. Terġax tagħmlu qabel ma tkun taf:\n\n{{words}}",
  nobodyChecked: "Ħadd ma ċċekkja dan.",
};
