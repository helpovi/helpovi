import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Àwọn olùrànlọ́wọ́ AI",
  intro:
    "Olùrànlọ́wọ́ AI tí o ń lò níbòmíràn, bíi ChatGPT tàbí Claude, lè ṣiṣẹ́ fún ọ ní Helpovi. Ó lè ṣe gbogbo ohun tí o lè ṣe níbí.",
  loadFailed: "Àwọn olùrànlọ́wọ́ náà kò ṣeé ṣí.",
  address: {
    title: "Àdírẹ́sì fún àwọn olùrànlọ́wọ́",
    row: "Àdírẹ́sì Helpovi yìí",
    copy: "Ṣàdàkọ àdírẹ́sì",
    copied: "Ti ṣàdàkọ",
    footer:
      "Fún olùrànlọ́wọ́ tí ìwọ fúnra rẹ ń lò ní i. Olùrànlọ́wọ́ náà máa béèrè lọ́wọ́ rẹ níbí kó tó lè ṣe ohunkóhun.",
    localOnly:
      "Àdírẹ́sì yìí ń ṣiṣẹ́ fún áàpù olùrànlọ́wọ́ lórí kọ̀ǹpútà yìí nìkan. ChatGPT àti àwọn olùrànlọ́wọ́ mìíràn lórí ayélujára nílò àdírẹ́sì https tó dé Helpovi yìí láti ìta.",
    setUp: "Ṣètò ìwọlé láti òkèèrè",
    askOwner: "Olùdarí ló ń ṣètò èyí ní Ààtò, Ìwọlé láti òkèèrè.",
  },
  steps: {
    title: "Bí a ṣe ń so pọ̀",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "Nínú ààtò ChatGPT, fi asopọ̀ àkànṣe kan kún un, tí a tún ń pè ní sáfà MCP. Lẹ àdírẹ́sì tó wà lókè, kí o sì yan OAuth gẹ́gẹ́ bí ọ̀nà ìwọlé. ChatGPT á wá ṣí Helpovi yìí, níbi tí wàá ti wọlé tí wàá sì yan Gbà á láàyè.",
    othersTitle: "Claude, Cursor, Codex àti àwọn mìíràn",
    others:
      "Fi sáfà MCP òkèèrè kún un pẹ̀lú àdírẹ́sì tó wà lókè. Olùrànlọ́wọ́ náà máa ṣí Helpovi yìí, á sì béèrè lọ́wọ́ rẹ bákan náà.",
  },
  connected: {
    title: "Àwọn olùrànlọ́wọ́ tó so pọ̀",
    empty: "Kò tíì sí. Olùrànlọ́wọ́ máa hàn níbí tí o bá ti gbà á láàyè.",
    lastUsed: "A lò ó {{time}}",
    neverUsed: "A kò tíì lò ó",
    where: "{{host}} · {{used}}",
    disconnect: "Já ìsopọ̀",
    disconnectFailed: "Ìsopọ̀ rẹ̀ kò ṣeé já. Tún gbìyànjú.",
    footer: "Olùrànlọ́wọ́ tí a já ìsopọ̀ rẹ̀ máa dúró lójú ẹsẹ̀. Ó lè tún béèrè lọ́wọ́ rẹ.",
  },
  consent: {
    title: "So olùrànlọ́wọ́ pọ̀",
    signInFirst: "Kọ́kọ́ wọlé. Lẹ́yìn náà, pinnu bóyá olùrànlọ́wọ́ náà lè ṣiṣẹ́ níbí bí ìwọ.",
    body: "{{assistant}} ń béèrè láti ṣiṣẹ́ ní Helpovi gẹ́gẹ́ bí {{name}}.",
    unnamed: "Olùrànlọ́wọ́ kan",
    can: "Yóò lè ṣe gbogbo ohun tí o lè ṣe níbí: bá àwọn Bot rẹ sọ̀rọ̀, fún wọn ní iṣẹ́ kí ó sì tẹ̀lé e, ka fáìlì, kí ó sì yí ààtò padà.",
    returns:
      "Lẹ́yìn tí o bá yan, wàá padà sí {{host}}. Gbà á láàyè kìkì bí ìwọ fúnra rẹ bá bẹ̀rẹ̀ èyí níbẹ̀.",
    returnsToApp:
      "Lẹ́yìn tí o bá yan, wàá padà sí áàpù kan lórí kọ̀ǹpútà yìí. Gbà á láàyè kìkì bí ìwọ fúnra rẹ bá bẹ̀rẹ̀ èyí nínú áàpù náà.",
    undo: "O lè já ìsopọ̀ rẹ̀ nígbàkígbà ní Ààtò, Àwọn olùrànlọ́wọ́ AI.",
    allow: "Gbà á láàyè",
    deny: "Kọ̀",
    working: "Ń so pọ̀…",
    left: "Ó ti parí. O lè padà sọ́dọ̀ olùrànlọ́wọ́ rẹ.",
    nothing:
      "Kò sí ohun kankan láti fọwọ́ sí níbí. Bẹ̀rẹ̀ láti ọ̀dọ̀ olùrànlọ́wọ́ rẹ. Yóò ṣí ojú ìwé yìí nígbà tó bá nílò rẹ.",
    stale: "Ìbéèrè yìí kò ṣiṣẹ́ mọ́. Tún bẹ̀rẹ̀ láti ọ̀dọ̀ olùrànlọ́wọ́ rẹ.",
    failed: "Sáfà náà kò ṣeé kàn sí. Tún gbìyànjú.",
  },
};
