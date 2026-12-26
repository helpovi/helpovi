import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "E-mail-cím",
  open: "{{name}} e-mail-címe",
  none: "Még nincs",
  intro:
    "Továbbíts egy e-mailt {{name}} Botnak, és írd föléje, mit szeretnél. A válasz ugyanabban a levelezésben jön vissza, csak neked. A munkát az alkalmazásban is megtalálod.",
  loadError: "Az e-mail-címet nem sikerült betölteni.",
  notSetUp: {
    title: "{{name}} még nem kapott e-mail-címet",
    body: "Egy tulajdonos be tud állítani egyet egy meglévő postafiókkal.",
  },
  address: {
    copy: "Cím másolása",
    copied: "Másolva",
    contact: "Mentés névjegyként",
    looked: "Utoljára ellenőrizve: {{when}}",
    soon: "A postafiókot egy percen belül ellenőrzi.",
    behind: "Postafiók: {{mailbox}}",
  },
  mine: {
    counts: "Az ezekről küldött e-mailjeid munkát indítanak: {{addresses}}",
    none: "Az e-mailjeid még nem indítanak munkát. Előbb erősítsd meg a címet, amelyről írsz.",
    open: "Az e-mail-címeid",
  },
  trouble: {
    signIn:
      "A postafiók már nem fogadja el a jelszavát. A levelek ott várnak, amíg meg nem adsz egy újat.",
    unreachable: "A postafiók most nem érhető el. A levelek ott várnak.",
    channel:
      "Ez a Bot most üzenetküldőként válaszol az e-mailekre. Kapcsold ki ott az E-mailt, vagy vedd el ezt a címet.",
    missing: "A postafiók bejelentkezési adatai eltűntek. Állítsd be újra a címet.",
  },
  setUp: {
    title: "Meglévő postafiók használata",
    change: "Postafiók módosítása",
    note: "Válassz olyat, amely ehhez a Bothoz tartozik, például egy neki nyitott új postafiókot. {{name}} csak a saját címére érkező új leveleket olvassa, a többit békén hagyja.",
    mailbox: "Postafiók",
    mailboxHint: "A cím, amellyel bejelentkezel",
    invalid: "Írd be a teljes címet, például ada@company.com.",
    password: "A jelszava",
    passwordHint:
      "A Gmail, az iCloud, a Yahoo és a legtöbb kétlépéses bejelentkezést használó szolgáltatás itt alkalmazásjelszót kér. Ezt a postafiók biztonsági beállításaiban hozhatod létre.",
    imap: "Bejövő levelek szervere (IMAP)",
    smtp: "Kimenő levelek szervere (SMTP)",
    serverHint: "A levelezőszolgáltatód mindkettőt megadja a súgóoldalain.",
    other: "Más címre írnak",
    otherHint:
      "Csak akkor, ha arra a címre érkező levelek ebbe a postafiókba jönnek, például a saját domained továbbító címe. Máskülönben hagyd üresen.",
    submit: "Beállítás",
    working: "Bejelentkezés a postafiókba. Ez egy percig tarthat.",
    done: "{{name}} mostantól e-mail-címmel rendelkezik.",
    failed: "Nem sikerült beállítani. Próbáld újra.",
  },
  refused: {
    signIn: "A postafiók nem fogadta el ezt a címet és jelszót.",
    unreachable: "A levelezőszerver nem válaszolt. Ellenőrizd a két szerver nevét.",
    channel:
      "Erre a postafiókra egy Bot már üzenetküldőként válaszol. Előbb kapcsold ki ott az E-mailt.",
    missing: "A bejelentkezési adatokat nem sikerült menteni. Próbáld újra.",
    receiver:
      "Ez a postafiók még nem mutatja meg, ki küldött valójában egy levelet, így egy hamisító munkát adhatna a Botnak. Küldj rá legalább három levelet két különböző levelezőszolgáltatásból, majd próbáld újra. Ha ez nem változik, használj egy másik szolgáltatás postafiókját.",
    taken: "Ezeket a leveleket már egy másik Bot kapja. Válassz másik címet.",
  },
  turnOff: {
    action: "Cím elvétele",
    title: "Elveszed a címet?",
    body: "{{name}} többé nem olvas és nem válaszol e-mailekre, a postafiók jelszava pedig törlődik innen. A levelek a postafiókban maradnak.",
    confirm: "Elvétel",
    done: "A cím elvéve.",
    failed: "Nem sikerült elvenni. Próbáld újra.",
  },
  others: {
    title: "Másoktól érkezett levelek",
    note: "Ezek a levelek semmit sem indítottak el, és senki sem kapott választ. 30 napig szerepelnek a listán.",
    empty: "Más levél nem érkezett.",
    loadError: "A többi levelet nem sikerült betölteni.",
    noSubject: "Nincs tárgy",
    reason: {
      unknown: "Ezt a címet itt senki sem erősítette meg",
      automated: "Gép küldte, például házon kívüli válasz",
      unproven: "A feladót nem sikerült ellenőrizni",
      rights: "Ez az ember nem adhat munkát a Botnak",
      large: "Nagyobb, mint {{size}} MB",
      many: "Ettől az embertől egy órán belül több mint {{count}} levél jött",
    },
    add: "Feladó hozzáadása",
    addTitle: "Kié ez a cím?",
    addNote:
      "{{address}} címre egy linket tartalmazó levél megy. Ha ez az ember itt, bejelentkezve megnyitja, az onnan érkező levelek munkát indítanak. Ezzel a levéllel nem dolgozunk, kérd meg, hogy küldje el újra.",
    person: "Személy",
    choose: "Válassz személyt",
    send: "Link küldése",
    sent: "A link úton van ide: {{address}}.",
    delete: "Törlés",
    deleteLabel: "„{{subject}}” e-mail törlése",
    deleted: "Áthelyezve a postafiók kukájába.",
    onlyHere: "Lekerült erről a listáról. Maga a levél még a postafiókban van.",
    deleteFailed: "Nem sikerült törölni. Próbáld újra.",
  },
  my: {
    title: "Az e-mail-címeid",
    row: "Az ezekről egy Botnak küldött levelek munkát indítanak",
    intro:
      "Egy e-mail-címmel rendelkező Bot azon dolgozik, amit neki továbbítasz. Egy levelet csak akkor tekint a tiédnek, ha az itt megerősített címről jön. A tartalma ekkor a csevegésedben marad, a feladója és tárgya pedig 90 napig megmarad, hogy a levelezés következő üzenete ott folytatódjon.",
    loadError: "A címeidet nem sikerült betölteni.",
    empty: "Még nem erősítettél meg címet.",
    confirmed: "Megerősítve",
    waiting: "Arra vár, hogy megnyisd a linket",
    remove: "Eltávolítás",
    removeLabel: "{{address}} eltávolítása",
    removed: "{{address}} többé nem indít munkát.",
    removeFailed: "Nem sikerült eltávolítani. Próbáld újra.",
    label: "Cím hozzáadása",
    hint: "Egy napig érvényes linket kapsz e-mailben.",
    add: "Link küldése",
    sent: "A link úton van ide: {{address}}.",
    again: "Újraküldés",
    confirmTitle: "Erősítsd meg a címedet",
    confirmBody:
      "Arról a címről, ahová ez a link ment, a jövőben a te nevedben indul munka. Csak akkor erősítsd meg, ha te kérted ezt a linket, vagy egy tulajdonos küldte neked.",
    confirm: "Megerősítés",
    done: "{{address}} címről érkező levelek mostantól munkát indítanak.",
    expired: "Ez a link túl régi, már felhasználták, vagy más fiókjába küldték. Lent kérj újat.",
    confirmFailed: "Nem sikerült megerősíteni. Próbáld újra.",
  },
  link: {
    noMailbox:
      "Egyetlen Botnak sincs még e-mail-címe, akinek írhatsz, ezért semmi sem tudja elküldeni a linket.",
    tooMany:
      "Egyelőre túl sok cím vagy link gyűlt össze. Próbáld újra egy óra múlva, vagy törölj egyet.",
    taken: "Ez a cím már meg van erősítve egy fiókhoz.",
    unsent: "Az e-mailt nem sikerült elküldeni. Ellenőrizd a címet, és próbáld újra.",
    failed: "A linket nem sikerült elküldeni. Próbáld újra.",
  },
  notice: {
    list: "A te nevedben érkezett levelek",
    title: {
      unproven: "A te nevedben levél érkezett, de nem sikerült ellenőrizni",
      unknown: "A te nevedben érkezett levél semmit nem indított el",
      automated: "A te nevedben érkezett automatikus levél semmit nem indított el",
      rights: "E-mailben nem adhatsz munkát neki: {{name}}",
      large: "Az e-mailed túl nagy volt {{name}} számára",
      many: "Egy órán belül túl sok levelet küldtél {{name}} Botnak",
      read: "{{name}} nem tudta elolvasni a leveledet",
      work: "{{name}} nem fejezte be a leveled szerinti munkát",
      unsent: "{{name}} válaszolt, de a levél talán nem érkezett meg",
    },
    body: {
      unproven:
        "Semmi sem indult el, és senki sem kapott választ. Ha te küldted, írd {{name}} címét a Címzett mezőbe, és küldd el újra. Ha már ott volt, a levelezőszolgáltatód nem igazolta, hogy te vagy, ezért írj egy másik címedről. Ha nem te küldted, valaki a címedet használta.",
      unknown: "Küldd el újra egy megerősített címedről.",
      automated: "Ha nem te írtad, nincs teendő. Ha te, küldd el újra új levélként.",
      rights:
        "Kérj egy tulajdonostól jogosultságot, hogy munkát adhass ennek a Botnak, majd küldd el újra.",
      large:
        "Legfeljebb {{size}} MB-os levelet fogadunk. Küldd kisebb fájlokkal, vagy add hozzá őket a csevegésben.",
      many: "Ez már meghaladta az óránkénti {{count}} levelet, ezért nem dolgoztunk vele. Küldd el később újra.",
      read: "Már nincs a postafiókban, vagy a feladóját nem sikerült újra ellenőrizni. Küldd el még egyszer.",
      work: "Nyisd meg a csevegést, hogy lásd, meddig jutott, vagy küldd el újra a levelet.",
      unsent: "Másodszor nem küldtük el. A csevegésben elolvashatod.",
    },
    line: "„{{subject}}”, címzett: {{address}}, {{when}}",
    seen: "Kész",
    seenFailed: "Nem sikerült eltenni. Próbáld újra.",
  },
  chat: {
    line: "{{name}} e-mailje: {{subject}}",
    noSubject: "{{name}} e-mailje",
    files: "Mellékelve: {{files}}",
  },
  letter: {
    answer: "{{name}} ezt a Novogentben válaszolta meg. A teljes beszélgetés: {{url}}",
    confirmSubject: "Erősítsd meg az e-mail-címedet a Novogenthez",
    confirm:
      "Szia,\n\nha megerősíted ezt a címet: {{address}}, arról továbbíthatsz levelet {{name}} Botnak, és itt kapod meg a választ.\n\nNyisd meg ezt a linket a saját Novogent-fiókodba bejelentkezve. Egy napig érvényes:\n{{url}}\n\nHa nem tudod, miről van szó, ne tegyél semmit.",
  },
};
