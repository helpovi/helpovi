import type { Translated } from "../../translation";

export const steps: Translated = {
  command: {
    running: "Parancsot futtat",
    done: "Lefuttatott egy parancsot",
    failed: "A parancs nem fejeződött be",
  },
  read: {
    running: "Olvas",
    done: "Elolvasta",
    failed: "Nem tudta elolvasni",
  },
  write: {
    running: "Ír",
    done: "Megírta",
    failed: "Nem tudta megírni",
  },
  edit: {
    running: "Szerkeszt",
    done: "Szerkesztette",
    failed: "Nem tudta szerkeszteni",
  },
  searchFiles: {
    running: "Keres a fájlok között",
    done: "Keresett a fájlok között",
    failed: "A fájlkeresés nem fejeződött be",
  },
  webSearch: {
    running: "Keres a weben",
    done: "Keresett a weben",
    failed: "A webes keresés nem fejeződött be",
  },
  webRead: {
    running: "Egy oldalt olvas",
    done: "Elolvasott egy oldalt",
    failed: "Nem tudta elolvasni az oldalt",
  },
  browser: {
    running: "A böngészőt használja",
    done: "Használta a böngészőt",
    failed: "A böngészés nem fejeződött be",
  },
  look: {
    running: "Megnéz egy képet",
    done: "Megnézett egy képet",
    failed: "Nem tudta megnézni a képet",
  },
  image: {
    running: "Képet készít",
    done: "Készített egy képet",
    failed: "Nem tudta elkészíteni a képet",
  },
  helpers: {
    running: "Segítőket küld",
    done: "Segítőket küldött",
    failed: "Nem tudott segítőket küldeni",
  },
  list: {
    running: "Egy listán halad végig",
    done: "Végigment egy listán",
    failed: "A lista nem készült el",
  },
  plan: {
    running: "Tervez",
    done: "Módosította a tervet",
    failed: "Nem tudta módosítani a tervet",
  },
  ask: {
    running: "Kérdez tőled",
    done: "Kérdezett tőled",
    failed: "Nem tudott kérdezni tőled",
  },
  memory: {
    running: "Megjegyzi",
    done: "Megjegyezte",
    failed: "Nem tudta megjegyezni",
  },
  knowHow: {
    running: "Utánanéz, hogyan kell",
    done: "Utánanézett, hogyan kell",
    failed: "Nem tudott utánanézni",
  },
  skill: {
    running: "Feljegyzi, hogyan kell csinálni",
    done: "Feljegyezte, hogyan kell csinálni",
    failed: "Nem tudta feljegyezni",
  },
  code: {
    running: "Kódot futtat",
    done: "Kódot futtatott",
    failed: "A kód nem futott végig",
  },
  chats: {
    running: "Keres a korábbi csevegésekben",
    done: "Keresett a korábbi csevegésekben",
    failed: "A keresés nem fejeződött be",
  },
  routine: {
    running: "Rutint állít be",
    done: "Beállított egy rutint",
    failed: "Nem tudta beállítani a rutint",
  },
  board: {
    running: "Módosítja a táblát",
    done: "Módosította a táblát",
    failed: "Nem tudta módosítani a táblát",
  },
  audio: {
    running: "Hangot vesz fel",
    done: "Hangot vett fel",
    failed: "Nem tudott hangot felvenni",
  },
  message: {
    running: "Üzenetet küld",
    done: "Üzenetet küldött",
    failed: "Az üzenet nem ment el",
  },
  findTool: {
    running: "Eszközt keres",
    done: "Talált egy eszközt",
    failed: "Nem talált eszközt",
  },
  computer: {
    running: "A számítógépet használja",
    done: "Használta a számítógépet",
    failed: "A számítógép nem válaszolt",
  },
  connect: {
    running: "Ellenőriz egy kapcsolatot",
    done: "Ellenőrzött egy kapcsolatot",
    failed: "Nem tudta ellenőrizni a kapcsolatot",
  },
  takeover: {
    running: "Kéri, hogy vedd át az irányítást",
    done: "Kérte, hogy vedd át az irányítást",
    failed: "Nem tudta kérni, hogy vedd át az irányítást",
  },
  review: {
    running: "Kéri, hogy nézd át",
    done: "Kérte, hogy nézd át",
    failed: "Nem tudta kérni, hogy nézd át",
  },
  secret: {
    running: "Kulcsot vagy jelszót kér",
    done: "Kulcsot vagy jelszót kért",
    failed: "Nem tudta elkérni a kulcsot vagy a jelszót",
  },
  scan: {
    running: "Egy kód beolvasását kéri",
    done: "Egy kód beolvasását kérte",
    failed: "Nem tudta kérni a kód beolvasását",
  },
  settings: {
    running: "Beállításokat javasol",
    done: "Beállításokat javasolt",
    failed: "Nem tudott beállításokat javasolni",
  },
  share: {
    running: "Megkérdezi, tudhatják-e mások is",
    done: "Megkérdezte, tudhatják-e mások is",
    failed: "Nem tudta megkérdezni, tudhatják-e mások is",
  },
  checkReply: {
    running: "Megnézi, hogy fest a válasz",
    done: "Megnézte, hogy fest a válasz",
    failed: "Nem tudta megnézni, hogy fest a válasz",
  },
  workspace: {
    running: "A munkaterületen dolgozik",
    done: "A munkaterületen dolgozott",
    failed: "Nem tudta elvégezni a munkaterületen",
  },
  newBot: {
    running: "Botot állít be",
    done: "Botot állított be",
    failed: "Nem tudta beállítani a Botot",
  },
  decision: {
    running: "Döntést rögzít",
    done: "Döntést rögzített",
    failed: "Nem tudta rögzíteni a döntést",
  },
  bring: {
    running: "Elhozza neked",
    done: "Elhozta neked",
    failed: "Nem tudta elhozni neked",
  },
  precedent: {
    running: "Korábbi döntéseket néz át",
    done: "Átnézte a korábbi döntéseket",
    failed: "Nem tudta átnézni a korábbi döntéseket",
  },
  goal: {
    running: "Célt frissít",
    done: "Célt frissített",
    failed: "Nem tudta frissíteni a célt",
  },
  report: {
    running: "Jelentést tesz közzé",
    done: "Jelentést tett közzé",
    failed: "Nem tudta közzétenni a jelentést",
  },
  react: {
    running: "Reagál egy üzenetre",
    done: "Reagált egy üzenetre",
    failed: "Nem tudott reagálni az üzenetre",
  },
  video: {
    running: "Videót készít",
    done: "Videót készített",
    failed: "Nem tudta elkészíteni a videót",
  },
  other: {
    running: "Dolgozik",
    done: "Dolgozott rajta",
    failed: "Nem fejezte be",
  },
};
