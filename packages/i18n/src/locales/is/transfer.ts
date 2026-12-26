import type { Translated } from "../../translation";

export const transfer: Translated = {
  title: "Flytja vinnusvæðið",
  intro: "Flyttu stillingarnar og Bottana í annað Novogent eða sæktu þá þaðan.",
  settings: {
    title: "Stillingar vinnusvæðis",
    explain:
      "Starfsstefnan, markmið og verkefnaflokkar, staða hvers Botta í skipuriti og umsjón hans, og fjárheimildirnar, allt í einni skrá. Önnur uppsetning af Novogent flytur þetta inn sem breytingar eigandans og hægt er að afturkalla hverja þeirra í breytingasögunni. Fólk, starfsheiti og saga verða eftir hér.",
    export: "Flytja út stillingar",
    exporting: "Flytur út…",
    exportFailed: "Ekki tókst að flytja út stillingarnar. Reyndu aftur.",
    import: "Flytja inn stillingar",
    importing: "Flytur inn…",
    ownerOnly:
      "Aðeins eigandi getur flutt stillingar og Botta út úr þessu vinnusvæði eða inn í það.",
    notSettings: "Þetta er ekki stillingaskrá úr Novogent.",
    tooLong: "Starfsstefnan í þessari skrá er of löng til að komast fyrir í fyrirmælum Bottanna.",
    unreachable:
      "Ekki næst í Bottana núna og því var ekkert flutt inn. Reyndu aftur eftir smástund.",
    importFailed: "Ekki tókst að flytja inn stillingarnar. Reyndu aftur.",
    done: "Stillingar fluttar inn.",
    broughtIn: "Flutt inn: {{list}}.",
    nothing: "Þetta vinnusvæði er þegar með þessar stillingar.",
    match:
      "Ekkert hefur breyst enn. Veldu hér einn Botta á móti hverjum Botta í skránni og aldrei þann sama tvisvar. Bottar með sama auðkenni halda stillingunum úr skránni.",
    choose: "Veldu Botta",
    notEnough:
      "Ekki eru nógu margir Bottar tiltækir. Tengdu tölvurnar þeirra eða flyttu inn skrárnar með Bottunum sem vantar og veldu stillingaskrána svo aftur.",
    cycle:
      "Með þessu vali færi skipuritið í hring. Athugaðu hvaða Botta þú valdir og skoðaðu skipuritið.",
    summary: {
      policy: "starfsstefnan",
      goals_one: "{{count}} markmið",
      goals_other: "{{count}} markmið",
      projects_one: "{{count}} verkefnaflokkur",
      projects_other: "{{count}} verkefnaflokkar",
      bots_one: "staða og umsjón {{count}} Botta",
      bots_other: "staða og umsjón {{count}} Botta",
      budgets_one: "{{count}} fjárheimild",
      budgets_other: "{{count}} fjárheimildir",
    },
  },
  bots: {
    title: "Bottar",
    explain:
      "Hver Botti flyst í sinni eigin skrá með fyrirmælum, minni, færni og rútínum. Lyklar og innskráningar verða eftir hér.",
    export: "Flytja út",
    exportFailed: "Ekki tókst að flytja út Bottann {{name}}. Reyndu aftur.",
    import: "Flytja inn Botta úr skrá",
  },
  webhooks: {
    title: "Vefkrókar sem þarf að endurnýja",
    explain:
      "Einhver sem er ekki lengur eigandi þekkir leynilykla þessara vefkróka og getur enn ræst rútínurnar. Opnaðu hvern þeirra, búðu til nýjan leynilykil og límdu hann inn í þjónustuna sem kallar á vefkrókinn.",
    unknown: "Ekki er hægt að athuga núna hvaða vefkrókar þurfa nýjan leynilykil.",
  },
};
