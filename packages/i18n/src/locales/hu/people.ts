import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Emberek",
  intro: "Kinek van fiókja, ki melyik Botot használja, és mit tehet még.",
  introInviter: "Az általad készített meghívó linkek. Mindegyikkel egy ember hozhat létre fiókot.",
  forbidden:
    "Ezt csak egy tulajdonos vagy az nyithatja meg, akinek egy tulajdonos meghívási jogot adott.",
  loadError: "Az embereket nem sikerült betölteni.",
  list: "Fiókok",
  closed: "Lezárt fiókok",
  closedSince: "Lezárva: {{date}}",
  you: "{{name}} (te)",
  everything: "Tulajdonos · minden Bot és minden jogosultság",
  role: {
    label: "Szerepkör",
    owner: "Tulajdonos",
    member: "Tag",
    ownerHint:
      "A munkaterületen mindent megtehet, és minden Bottal dolgozhat. Mindenki csevegéseit olvashatja, de írni nem tud beléjük.",
    memberHint:
      "Azokat a Botokat használja, amelyeket adsz neki, és azt teheti, amit alább bekapcsolsz.",
    last: "A munkaterületnek kell egy tulajdonos, ezért előbb tegyél mást tulajdonossá.",
    made: "{{name}} mostantól tulajdonos.",
    removed: "{{name}} mostantól tag.",
    failed: "Nem sikerült módosítani. Próbáld újra.",
  },
  chats: {
    title: "Mindenki csevegései",
    hint: "Olvasd el, amit az emberek a Botoknak és a csoportokban írnak",
    botRow: "Csevegések emberekkel",
    personRow: "Csevegéseinek olvasása",
    intro:
      "Amit mindenki a Botoknak és a csoportokban ír. A tulajdonos itt olvashatja, de nem írhat.",
    search: "Keresés név vagy cím szerint",
    person: "Ember",
    everyone: "Mindenki",
    bot: "Bot",
    everyBot: "Minden Bot",
    nobody: "Nincs rögzített személy",
    kind: {
      main: "Fő csevegés",
      topic: "Téma",
      shared: "Közös téma",
      group: "Csoport",
    },
    archived: "Archivált",
    empty: "Még senki nem írt semmit.",
    noMatch: "Nincs ilyen csevegés. Próbálj másik nevet, vagy válaszd a „Mindenki” lehetőséget.",
    failed:
      "Nem sikerült minden csevegést betölteni. Hiányzik: {{names}}. Ellenőrizd a Bot számítógépét, és próbáld újra.",
    groupsFailed: "Csoportok",
    more: "Több megjelenítése",
    messages: "Üzenetek",
    readFailed:
      "Nem sikerült betölteni a csevegést. Ellenőrizd, hogy a Bot számítógépe be van-e kapcsolva, majd próbáld újra.",
    gone: "Már nincs itt",
    goneBody: "Ezt a csevegést törölték.",
    refused: "Mások csevegéseit csak tulajdonos olvashatja.",
    with: "Írta: {{names}}",
    withNobody: "Ehhez a csevegéshez nincs rögzített személy",
    onlyRead: "Itt csak olvasni tudsz.",
    routine: "Rutin",
  },
  permissions: {
    title: "A munkaterületen",
    makeBots: "Botok létrehozása",
    files: "Munkamappa",
    budget: "Költségkeret",
    invite: "Emberek meghívása",
  },
  hints: {
    makeBots:
      "A Botjai konténerben futtatnak parancsokat, de a böngészőben végzett lépések magán a szerveren futnak. Csak olyan embernek kapcsold be, akire a szervert is rábízod.",
    files: "Megnyithatja, módosíthatja és törölheti a Botok összes fájlját.",
    budget:
      "Látja a költségeket, és módosíthatja a munkaterület és az általa használt Botok költségkeretét.",
    invite: "Az új embernek nem adhat többet, mint amije neki van.",
  },
  switch: {
    makeBots: "{{name}} létrehozhat Botokat",
    files: "{{name}} használhatja a munkamappát",
    budget: "{{name}} módosíthatja a költségkereteket",
    invite: "{{name}} meghívhat embereket",
  },
  changedMeanwhile: "Közben valaki módosította. Nézd meg újra, aztán módosítsd.",
  saveFailed: "Nem sikerült menteni. Próbáld újra.",
  close: {
    title: "Fiók lezárása",
    hint: "Mindenhonnan kijelentkezik, és nem tud bejelentkezni. A csevegései és Botjai megmaradnak, amíg újra meg nem nyitod.",
    own: "A saját fiókodat nem zárhatod le. Egy másik tulajdonos megteheti.",
    reopen: "Fiók újranyitása",
    reopenHint: "Úgy jelentkezik be, mint előtte, és visszakapja a Botjait és csevegéseit.",
    done: "{{name}} fiókja lezárva.",
    undo: "Visszavonás",
    reopened: "{{name}} fiókja újra nyitva van.",
    failed: "A fiókot nem sikerült módosítani. Próbáld újra.",
  },
};
