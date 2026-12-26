import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Scriosta",
  intro: "Fanann Botanna agus ábhair anseo ar feadh 30 lá. Ina dhiaidh sin scriostar go deo iad.",
  restoreNote:
    "Tagann Bot ar ais lena chomhráite, a chuimhne, a scileanna agus na daoine a raibh cead acu é a úsáid. Tagann a ghnáthaimh ar ais ar sos. Fanann obair a ghlac Bot eile chuige féin leis an mBot sin.",
  empty: "Níor scriosadh aon rud le 30 lá anuas.",
  loadError: "Níorbh fhéidir a léamh cad a scriosadh.",
  bots: "Botanna",
  topics: "Ábhair",
  untitled: "Ábhar gan ainm",
  deletedOn: "Scriosta ar an {{date}}",
  deletedBy: "Scrios {{name}} ar an {{date}} é",
  goesOn: "Imeoidh sé go deo ar an {{date}}",
  with: "Leis an mBot {{name}}",
  botFirst: "Athchóirigh {{name}} ar dtús. Is féidir an t-ábhar a athchóiriú anseo ansin.",
  botFirstUnnamed: "Athchóirigh a Bhot ar dtús. Is féidir an t-ábhar a athchóiriú anseo ansin.",
  notYours: "Tá an duine a thosaigh an t-ábhar seo in ann é a athchóiriú.",
  failed: {
    unreachable:
      "Níorbh fhéidir é a scriosadh go deo: níor fhreagair a ríomhaire. Bainfidh an freastalaí triail eile as.",
    busy: "Níorbh fhéidir é a scriosadh go deo: tá Bot ag obair ann. Bainfidh an freastalaí triail eile as.",
    refused: "Níorbh fhéidir é a scriosadh go deo. Bainfidh an freastalaí triail eile as.",
  },
  restore: "Athchóirigh",
  restoreNamed: "Athchóirigh {{name}}",
  undo: "Cuir ar ceal",
  botRestored: "Tá {{name}} ar ais. Tá a ghnáthaimh ar sos.",
  topicRestored: "Tá {{name}} ar ais.",
  restoreFailed: "Níorbh fhéidir {{name}} a athchóiriú. Tá sé fós faoi Socruithe > Scriosta.",
  purge: "Scrios anois",
  options: "Roghanna: {{name}}",
  confirm: {
    title: "{{name}} a scriosadh go deo?",
    bot: "Scriosfar a chomhráite, a chuimhne, a scileanna, a shocruithe agus a nótaí cruinnithe anois, do gach duine. Ní féidir iad a thabhairt ar ais.",
    topic:
      "Scriosfar a theachtaireachtaí anois, do gach duine a léann é. Ní féidir iad a thabhairt ar ais. Fanfaidh an méid a d’fhoghlaim an Bot uaidh ina chuimhne.",
    cancel: "Coinnigh é",
    confirm: "Scrios go deo",
  },
  purged: "Tá {{name}} scriosta go deo.",
  purgeLater:
    "Níorbh fhéidir {{name}} a scriosadh go deo fós. Bainfidh an freastalaí triail eile as.",
  purgeFailed: "Níorbh fhéidir {{name}} a scriosadh go deo. Bain triail eile as.",
};
