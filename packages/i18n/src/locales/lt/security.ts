import type { Translated } from "../../translation";

export const security: Translated = {
  title: "Prisijungimas ir sauga",
  loadFailed: "Nepavyko įkelti. Bandykite dar kartą.",
  confirm: {
    title: "Patvirtinkite, kad tai jūs",
    body: "Saugumo sumetimais prieš tęsdami prisijunkite iš naujo.",
    passkey: "Patvirtinti su prieigos raktu",
    password: "Slaptažodis",
    submit: "Patvirtinti su slaptažodžiu",
    working: "Tikrinama…",
  },
  passkeys: {
    title: "Prieigos raktai",
    footer:
      "Su prieigos raktu prisijungiate piršto atspaudu, veidu arba įrenginio PIN kodu. Jis veikia pagrindiniu šios darbo erdvės adresu.",
    unnamed: "Prieigos raktas",
    added: "Pridėta: {{date}}",
    empty: "Prieigos raktų dar nėra",
    add: "Pridėti prieigos raktą",
    adding: "Laukiama prieigos rakto…",
    remove: "Pašalinti",
    lastWayIn:
      "Prieš pašalindami vienintelį prieigos raktą, pridėkite slaptažodį arba kitą prieigos raktą.",
    notHere: "Šiame lange arba šiuo adresu prieigos raktai neveikia.",
  },
  password: {
    title: "Slaptažodis",
    footer:
      "Slaptažodį naudokite ten, kur neveikia prieigos raktai, pavyzdžiui, darbalaukio programoje.",
    isSet: "Nustatyta",
    none: "Nėra",
    setUp: "Nustatyti atsarginį slaptažodį",
    change: "Pakeisti slaptažodį",
    current: "Dabartinis slaptažodis",
    new: "Naujas slaptažodis",
    save: "Išsaugoti slaptažodį",
    saving: "Išsaugoma…",
    saved: "Slaptažodis išsaugotas.",
    changed:
      "Slaptažodis pakeistas. Kiti jūsų įrenginiai ir dirbtinio intelekto asistentai atjungti.",
    cancel: "Atšaukti",
  },
  authenticator: {
    title: "Autentifikavimo programėlė",
    footer:
      "Po slaptažodžio „Helpovi“ paprašo kodo, kurį rodo programėlė jūsų telefone. Prieigos raktui kodo nereikia.",
    on: "Įjungta",
    off: "Išjungta",
    needsPassword: "Pirma nustatykite slaptažodį. Prieigos raktui kodo nereikia.",
    turnOn: "Įjungti",
    turnOff: "Išjungti",
    newCodes: "Sukurti naujus atsarginius kodus",
    password: "Jūsų slaptažodis",
    continue: "Tęsti",
    cancel: "Atšaukti",
    codesTitle: "Išsaugokite atsarginius kodus",
    codesBody:
      "Jei prarasite telefoną, kiekvienas iš jų leidžia prisijungti vieną kartą. Laikykite juos ne telefone. Daugiau jie nerodomi.",
    codesReplace: "Senieji atsarginiai kodai nebeveikia.",
    copy: "Kopijuoti",
    copied: "Nukopijuota",
    download: "Atsisiųsti",
    share: "Išsaugoti ar bendrinti",
    saved: "Išsaugojau",
    fileName: "helpovi-atsarginiai-kodai",
    appTitle: "Pridėkite „Helpovi“ į programėlę",
    appBody:
      "Nuskaitykite tai autentifikavimo programėle ir įveskite šešis jos rodomus skaitmenis.",
    appHere:
      "Pridėkite „Helpovi“ į šiame telefone esančią autentifikavimo programėlę ir įveskite šešis jos rodomus skaitmenis.",
    openApp: "Atidaryti programėlėje",
    noApp:
      "Šiame telefone nėra programėlės, priimančios raktą. Nukopijuokite jį ir pridėkite ranka.",
    key: "Arba įveskite šį raktą",
    copyKey: "Kopijuoti raktą",
    qr: "Autentifikavimo programėlės sąrankos kodas",
    doneOn: "Autentifikavimo programėlė įjungta.",
    doneOff: "Autentifikavimo programėlė išjungta. Prisijungti pakanka slaptažodžio.",
    doneCodes: "Nauji atsarginiai kodai paruošti.",
  },
  pairing: {
    title: "Telefono programėlė",
    body: "Prijunkite telefoną nevesdami adreso ar slaptažodžio.",
    show: "Rodyti kodą",
    scan: "Nuskaitykite šį kodą telefonu. Jis veikia vieną kartą, penkias minutes, ir prijungia telefoną jūsų vardu, todėl niekam jo nerodykite.",
    done: "Telefonas prijungtas.",
    unreachable:
      "Telefonas dar negali pasiekti šio „Helpovi“, nes jis atsako tik savo kompiuteryje. Savininkas tai gali pakeisti: Nustatymai, Nuotolinė prieiga.",
    failed: "Kodo sukurti nepavyko. Patikrinkite ryšį ir bandykite dar kartą.",
  },
  devices: {
    phoneApp: "„Helpovi“ telefono programėlė",
    title: "Įrenginiai",
    footer:
      "Atjungus įrenginį, jame nebebūsite prisijungę. Vėliau jame galėsite prisijungti iš naujo. Atjungus visus kitus įrenginius, atjungiami ir jūsų dirbtinio intelekto asistentai.",
    thisDevice: "Šis įrenginys",
    lastActive: "Paskutinį kartą naudota: {{time}}",
    desktop: "„Helpovi“ darbalaukio programa",
    unknown: "Nežinomas įrenginys",
    signOut: "Atjungti",
    signOutOthers: "Atjungti visus kitus įrenginius",
  },
};
