import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "MI asistenti",
  intro:
    "MI asistents, ko izmantojat citur, piemēram, ChatGPT vai Claude, var strādāt Helpovi jūsu vietā. Tas var darīt visu, ko šeit varat jūs.",
  loadFailed: "Neizdevās ielādēt asistentus.",
  address: {
    title: "Adrese asistentiem",
    row: "Šī Helpovi adrese",
    copy: "Kopēt adresi",
    copied: "Nokopēts",
    footer:
      "Dodiet to tikai asistentam, ko lietojat savām vajadzībām. Pirms kaut ko darīt, asistents šeit prasa jūsu atļauju.",
    localOnly:
      "Šī adrese darbojas tikai asistenta lietotnei šajā datorā. ChatGPT un citiem asistentiem internetā vajadzīga https adrese, pa kuru šim Helpovi var piekļūt no ārpuses.",
    setUp: "Iestatīt attālo piekļuvi",
    askOwner: "To iestata īpašnieks sadaļā Iestatījumi > Attālā piekļuve.",
  },
  steps: {
    title: "Kā savienot",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "ChatGPT iestatījumos pievienojiet pielāgotu savienotāju, ko sauc arī par MCP serveri. Ielīmējiet iepriekš norādīto adresi un kā pierakstīšanās veidu izvēlieties OAuth. Tad ChatGPT atvērs šo Helpovi, kur jūs pierakstīsieties un izvēlēsieties „Atļaut”.",
    othersTitle: "Claude, Cursor, Codex un citi",
    others:
      "Pievienojiet attālu MCP serveri ar iepriekš norādīto adresi. Asistents atvērs šo Helpovi un tāpat prasīs jūsu atļauju.",
  },
  connected: {
    title: "Savienotie asistenti",
    empty: "Vēl neviena asistenta nav. Asistents parādās šeit, kad tam dodat atļauju.",
    lastUsed: "Izmantots: {{time}}",
    neverUsed: "Vēl nav izmantots",
    where: "{{host}} · {{used}}",
    disconnect: "Atvienot",
    disconnectFailed: "Neizdevās atvienot. Mēģiniet vēlreiz.",
    footer: "Atvienots asistents uzreiz apstājas. Tas var prasīt atļauju vēlreiz.",
  },
  consent: {
    title: "Savienot asistentu",
    signInFirst:
      "Vispirms pierakstieties. Tad izlemiet, vai asistents drīkst šeit strādāt jūsu vārdā.",
    body: "{{assistant}} prasa atļauju strādāt Helpovi lietotāja {{name}} vārdā.",
    unnamed: "Asistents",
    can: "Tas varēs darīt visu, ko šeit varat jūs: sarunāties ar jūsu Botiem, uzticēt uzdevumus un sekot tiem, lasīt failus un mainīt iestatījumus.",
    returns:
      "Pēc izvēles jūs atgriezīsieties šeit: {{host}}. Atļaujiet tikai tad, ja to tur sākāt jūs.",
    returnsToApp:
      "Pēc izvēles jūs atgriezīsieties lietotnē šajā datorā. Atļaujiet tikai tad, ja šajā lietotnē to sākāt jūs.",
    undo: "Atvienot to var jebkurā brīdī sadaļā Iestatījumi > MI asistenti.",
    allow: "Atļaut",
    deny: "Noraidīt",
    working: "Savieno…",
    left: "Gatavs. Varat atgriezties pie sava asistenta.",
    nothing:
      "Šeit nav nekā, ko apstiprināt. Sāciet savā asistentā. Tas atvērs šo lapu, kad tam vajadzēs jūs.",
    stale: "Šis pieprasījums vairs nedarbojas. Sāciet no jauna savā asistentā.",
    failed: "Neizdevās sasniegt serveri. Mēģiniet vēlreiz.",
  },
};
