import type { Translated } from "../../translation";

export const transfer: Translated = {
  title: "Perkelti darbo erdvę",
  intro: "Perkelkite nustatymus ir Botus į kitą „Novogent“ arba atsineškite juos iš ten.",
  settings: {
    title: "Darbo erdvės nustatymai",
    explain:
      "Viename faile: veiklos politika, tikslai ir projektai, kas kuriam Botui vadovauja ir kuo jis rūpinasi, biudžetai. Kitas „Novogent“ juos priima kaip savo savininko pakeitimus: kiekvienas įrašomas į pakeitimų istoriją ir jį galima anuliuoti. Žmonės, pareigos ir istorija lieka čia.",
    export: "Eksportuoti nustatymus",
    exporting: "Eksportuojama…",
    exportFailed: "Nepavyko eksportuoti nustatymų. Bandykite dar kartą.",
    import: "Importuoti nustatymus",
    importing: "Importuojama…",
    ownerOnly:
      "Išnešti nustatymus ir Botus iš šios darbo erdvės ar juos įkelti gali tik savininkas.",
    notSettings: "Tai ne „Novogent“ nustatymų failas.",
    tooLong: "Šiame faile esanti veiklos politika per ilga, kad tilptų į Botų nurodymus.",
    unreachable:
      "Šiuo metu nepavyksta nuskaityti Botų, todėl nieko neimportuota. Netrukus bandykite dar kartą.",
    importFailed: "Nepavyko importuoti nustatymų. Bandykite dar kartą.",
    done: "Nustatymai importuoti.",
    broughtIn: "Importuota: {{list}}.",
    nothing: "Šioje darbo erdvėje tokie nustatymai jau yra.",
    match:
      "Dar niekas nepakeista. Kiekvienam Botui iš failo pasirinkite vis kitą šios darbo erdvės Botą. Botams, kurių ID sutampa, bus pritaikyti nustatymai iš failo.",
    choose: "Pasirinkti Botą",
    notEnough:
      "Nepakanka laisvų Botų. Prijunkite jų kompiuterius arba importuokite trūkstamus Botų failus, tada vėl pasirinkite nustatymų failą.",
    cycle:
      "Taip Botai vadovautų vieni kitiems ratu. Patikrinkite, ką pasirinkote, ir komandos struktūrą.",
    summary: {
      policy: "veiklos politika",
      goals_one: "{{count}} tikslas",
      goals_few: "{{count}} tikslai",
      goals_many: "{{count}} tikslo",
      goals_other: "{{count}} tikslų",
      projects_one: "{{count}} projektas",
      projects_few: "{{count}} projektai",
      projects_many: "{{count}} projekto",
      projects_other: "{{count}} projektų",
      bots_one: "{{count}} Boto vieta komandoje ir pareigos",
      bots_few: "{{count}} Botų vieta komandoje ir pareigos",
      bots_many: "{{count}} Boto vieta komandoje ir pareigos",
      bots_other: "{{count}} Botų vieta komandoje ir pareigos",
      budgets_one: "{{count}} biudžetas",
      budgets_few: "{{count}} biudžetai",
      budgets_many: "{{count}} biudžeto",
      budgets_other: "{{count}} biudžetų",
    },
  },
  bots: {
    title: "Botai",
    explain:
      "Kiekvienas Botas perkeliamas atskiru failu su nurodymais, atmintimi, įgūdžiais ir rutinomis. Raktai ir prisijungimai lieka čia.",
    export: "Eksportuoti",
    exportFailed: "Nepavyko eksportuoti Boto {{name}}. Bandykite dar kartą.",
    import: "Importuoti Boto failą",
  },
  webhooks: {
    title: "Atnaujintini webhookai",
    explain:
      "Žmogus, kuris nebėra savininkas, žino šių webhookų slaptuosius raktus ir vis dar gali paleisti rutinas. Atidarykite kiekvieną, sukurkite naują slaptąjį raktą ir įklijuokite jį paslaugoje, kuri kreipiasi į webhooką.",
    unknown: "Šiuo metu nepavyksta patikrinti, kuriems webhookams reikia naujo slaptojo rakto.",
  },
};
