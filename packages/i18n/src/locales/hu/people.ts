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
      "A munkaterületen mindent megtehet, és minden Bottal dolgozhat. Mások magáncsevegései előtte is zárva maradnak.",
    memberHint:
      "Azokat a Botokat használja, amelyeket adsz neki, és azt teheti, amit alább bekapcsolsz.",
    last: "A munkaterületnek kell egy tulajdonos, ezért előbb tegyél mást tulajdonossá.",
    made: "{{name}} mostantól tulajdonos.",
    removed: "{{name}} mostantól tag.",
    failed: "Nem sikerült módosítani. Próbáld újra.",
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
