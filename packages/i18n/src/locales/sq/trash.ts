import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Të fshirat",
  intro: "Botët dhe temat qëndrojnë këtu për 30 ditë. Pastaj fshihen përgjithmonë.",
  restoreNote:
    "Një Bot kthehet me bisedat, kujtesën, aftësitë dhe njerëzit që mund ta përdornin. Rutinat e tij kthehen në pauzë. Puna që e mori një Bot tjetër mbetet atje.",
  empty: "Në 30 ditët e fundit nuk u fshi asgjë.",
  loadError: "Nuk u lexua çfarë është fshirë.",
  bots: "Botët",
  topics: "Temat",
  untitled: "Një temë pa emër",
  deletedOn: "Fshirë më {{date}}",
  deletedBy: "Fshirë nga {{name}} më {{date}}",
  goesOn: "Fshihet përgjithmonë më {{date}}",
  with: "Me {{name}}",
  botFirst: "Më parë restauro Botin {{name}}. Pastaj tema mund të restaurohet këtu.",
  botFirstUnnamed: "Më parë restauro Botin e saj. Pastaj tema mund të restaurohet këtu.",
  notYours: "Mund ta restaurojë ai që e nisi këtë temë.",
  failed: {
    unreachable:
      "Nuk u fshi dot përgjithmonë: kompjuteri i tij nuk u përgjigj. Serveri provon përsëri.",
    busy: "Nuk u fshi dot përgjithmonë: një Bot po punon në të. Serveri provon përsëri.",
    refused: "Nuk u fshi dot përgjithmonë. Serveri provon përsëri.",
  },
  restore: "Restauro",
  restoreNamed: "Restauro {{name}}",
  undo: "Zhbëj",
  botRestored: "{{name}} u kthye. Rutinat e tij janë në pauzë.",
  topicRestored: "{{name}} u kthye.",
  restoreFailed: "{{name}} nuk u restaurua. Ndodhet ende te Cilësimet > Të fshirat.",
  purge: "Fshi tani",
  options: "Opsionet për {{name}}",
  confirm: {
    title: "Të fshihet {{name}} përgjithmonë?",
    bot: "Bisedat, kujtesa, aftësitë, cilësimet dhe shënimet e takimeve të tij fshihen tani, për të gjithë. Asgjë nuk i kthen.",
    topic:
      "Mesazhet e saj fshihen tani, për të gjithë ata që e lexojnë. Asgjë nuk i kthen. Çfarë ka mësuar Boti prej saj mbetet në kujtesën e tij.",
    cancel: "Mbaje",
    confirm: "Fshi përgjithmonë",
  },
  purged: "{{name}} u fshi përgjithmonë.",
  purgeLater: "{{name}} nuk u fshi dot ende përgjithmonë. Serveri provon përsëri.",
  purgeFailed: "{{name}} nuk u fshi përgjithmonë. Provo përsëri.",
};
