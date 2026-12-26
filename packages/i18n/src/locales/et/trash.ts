import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Kustutatud",
  intro: "Botid ja teemad püsivad siin 30 päeva. Pärast seda kustutatakse need jäädavalt.",
  restoreNote:
    "Bot tuleb tagasi koos vestluste, mälu, oskuste ja inimestega, kes teda kasutada said. Tema rutiinid tulevad tagasi pausil. Teisele Botile üle läinud töö jääb sinna.",
  empty: "Viimase 30 päeva jooksul pole midagi kustutatud.",
  loadError: "Kustutatut ei õnnestunud lugeda.",
  bots: "Botid",
  topics: "Teemad",
  untitled: "Nimeta teema",
  deletedOn: "Kustutatud: {{date}}",
  deletedBy: "Kustutas {{name}}: {{date}}",
  goesOn: "Kustub jäädavalt: {{date}}",
  with: "Bot: {{name}}",
  botFirst: "Taasta enne Bot {{name}}. Siis saab teema siin taastada.",
  botFirstUnnamed: "Taasta enne selle Bot. Siis saab teema siin taastada.",
  notYours: "Teema saab taastada see, kes seda alustas.",
  failed: {
    unreachable:
      "Jäädavalt kustutamine ei õnnestunud: selle arvuti ei vastanud. Server proovib uuesti.",
    busy: "Jäädavalt kustutamine ei õnnestunud: Bot töötab selles. Server proovib uuesti.",
    refused: "Jäädavalt kustutamine ei õnnestunud. Server proovib uuesti.",
  },
  restore: "Taasta",
  restoreNamed: "Taasta: {{name}}",
  undo: "Võta tagasi",
  botRestored: "{{name}} on tagasi. Tema rutiinid on pausil.",
  topicRestored: "{{name}} on tagasi.",
  restoreFailed: "Taastamine ei õnnestunud: {{name}}. See on veel lehel Seaded, Kustutatud.",
  purge: "Kustuta kohe",
  options: "Valikud: {{name}}",
  confirm: {
    title: "Kas kustutada {{name}} jäädavalt?",
    bot: "Selle vestlused, mälu, oskused, seaded ja koosolekumärkmed kustutatakse kohe kõigi jaoks. Miski neid tagasi ei too.",
    topic:
      "Selle sõnumid kustutatakse kohe kõigi jaoks, kes seda loevad. Miski neid tagasi ei too. Mida Bot sellest õppis, jääb tema mällu.",
    cancel: "Jäta alles",
    confirm: "Kustuta jäädavalt",
  },
  purged: "{{name}} on jäädavalt kustutatud.",
  purgeLater: "{{name}} ei õnnestunud veel jäädavalt kustutada. Server proovib uuesti.",
  purgeFailed: "Jäädavalt kustutamine ei õnnestunud: {{name}}. Proovi uuesti.",
};
