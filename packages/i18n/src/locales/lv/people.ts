import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Cilvēki",
  intro: "Kam ir konts, kurus Botus katrs izmanto un ko vēl drīkst.",
  introInviter: "Jūsu izveidotās uzaicinājuma saites. Ar katru viens cilvēks var izveidot kontu.",
  forbidden: "To var atvērt tikai īpašnieks vai cilvēks, kam īpašnieks ļauj aicināt cilvēkus.",
  loadError: "Neizdevās ielādēt cilvēkus.",
  list: "Konti",
  closed: "Slēgtie konti",
  closedSince: "Slēgts: {{date}}",
  you: "{{name}} (jūs)",
  everything: "Īpašnieks · visi Boti un visas atļaujas",
  role: {
    label: "Loma",
    owner: "Īpašnieks",
    member: "Dalībnieks",
    ownerHint:
      "Dara visu darbvietā un strādā ar visiem Botiem. Citu cilvēku privātie čati tam paliek slēgti.",
    memberHint: "Izmanto Botus, ko viņam iedodat, un dara to, ko ieslēdzat zemāk.",
    last: "Darbvietai vajag vienu īpašnieku, tāpēc vispirms par īpašnieku padariet kādu citu.",
    made: "{{name}} tagad ir īpašnieks.",
    removed: "{{name}} tagad ir dalībnieks.",
    failed: "Neizdevās mainīt. Mēģiniet vēlreiz.",
  },
  permissions: {
    title: "Darbvietā",
    makeBots: "Veidot Botus",
    files: "Darba mape",
    budget: "Budžets",
    invite: "Aicināt cilvēkus",
  },
  hints: {
    makeBots:
      "Viņu Boti komandas izpilda konteinerā, bet soļi pārlūkā darbojas pašā serverī. Ieslēdziet to tikai cilvēkiem, kam uzticat serveri.",
    files: "Atvērt, mainīt un dzēst visus failus, ar kuriem strādā Boti.",
    budget: "Redzēt izmaksas un mainīt darbvietas un izmantoto Botu budžetus.",
    invite: "Jaunam cilvēkam nedod vairāk, nekā ir pašam.",
  },
  switch: {
    makeBots: "{{name}} drīkst veidot Botus",
    files: "{{name}} drīkst izmantot darba mapi",
    budget: "{{name}} drīkst mainīt budžetus",
    invite: "{{name}} drīkst aicināt cilvēkus",
  },
  changedMeanwhile: "Pa to laiku kāds to mainīja. Apskatiet vēlreiz un tad mainiet.",
  saveFailed: "Neizdevās saglabāt. Mēģiniet vēlreiz.",
  close: {
    title: "Slēgt kontu",
    hint: "Viņš tiek izrakstīts visur un nevar pierakstīties. Čati un Boti paliek līdz brīdim, kad kontu atkal atverat.",
    own: "Savu kontu nevar slēgt. To var cits īpašnieks.",
    reopen: "Atvērt kontu vēlreiz",
    reopenHint: "Viņš pierakstās kā iepriekš un atgūst savus Botus un čatus.",
    done: "Slēgts konts: {{name}}.",
    undo: "Atsaukt",
    reopened: "Atkal atvērts konts: {{name}}.",
    failed: "Neizdevās mainīt kontu. Mēģiniet vēlreiz.",
  },
};
