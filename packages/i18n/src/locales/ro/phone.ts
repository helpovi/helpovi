import type { Translated } from "../../translation";

export const phone: Translated = {
  start: {
    signedIn: "Cont conectat: {{name}}",
    workspaces: "Spațiile tale de lucru",
    remove: "Elimină de pe acest telefon",
    connected: "{{host}} este Novogent.",
    offline: "{{host}} nu a răspuns. Verifică conexiunea sau dacă serverul este pornit.",
    serverTooOld: {
      title: "Spațiul de lucru are nevoie de o actualizare",
      body: "{{host}} rulează un Novogent mai vechi decât cel cu care funcționează această aplicație. Proprietarul îl poate actualiza de pe web, în Setări, Server.",
    },
    appTooOld: {
      title: "Aplicația are nevoie de o actualizare",
      reopen:
        "{{host}} rulează un Novogent mai nou și are actualizarea. Închide aplicația și deschide-o din nou.",
      install:
        "{{host}} rulează un Novogent mai nou decât cel cu care funcționează această aplicație. Instalează cea mai nouă aplicație, apoi deschide-o din nou.",
    },
  },
  signIn: {
    title: "Conectare la {{host}}",
    waiting: "Conectează-te acolo și aprobă acest cod. Aplicația se conectează automat.",
    wrongPassword: "E-mailul sau parola este greșită.",
    tooMany: "Prea multe încercări. Așteaptă un minut și încearcă din nou.",
    denied: "Conectarea a fost refuzată în browser.",
    expired: "Codul a expirat înainte să fie aprobat. Încearcă din nou.",
    failed: "Conectarea nu a mers. Verifică conexiunea și încearcă din nou.",
  },
  pair: {
    scan: "Scanează un cod",
    where:
      "Pe un computer unde ai un cont conectat, deschide Setări, Conectare și securitate și arată un cod.",
    body: "Continuă doar dacă tocmai ai scanat un cod din propriul tău Novogent.",
    noCamera:
      "Aplicația nu poate folosi camera. Permite-o în setările telefonului sau introdu adresa.",
    unreachable: "{{host}} nu a răspuns. Verifică dacă telefonul este online și îl poate contacta.",
    used: "Codul a expirat sau a fost deja folosit. Arată unul nou și scanează-l.",
    other:
      "Codul este pentru alt cont la {{host}}. Ca să schimbi contul pe acest telefon, deconectează-te mai întâi acolo.",
    failed: "Conectarea nu a mers. Încearcă din nou.",
  },
  lock: {
    title: "Blocarea aplicației",
    body: "Aplicația cere fața, amprenta sau codul de deblocare când revii la ea, iar comutatorul de aplicații ascunde ce este în ea.",
    bodyAndroid:
      "Aplicația cere fața, amprenta sau blocarea ecranului când revii la ea. Comutatorul de aplicații ascunde ce este în ea, iar capturile de ecran ale aplicației sunt dezactivate.",
    noPasscode: "Setează mai întâi o blocare a ecranului în setările telefonului.",
    locked: "Novogent este blocat",
    unlock: "Deblochează",
    ask: "Deblochează Novogent",
  },
  files: {
    from: "De unde?",
    library: "Fotografii și videoclipuri",
    camera: "Fă o fotografie",
    documents: "Fișiere",
    paste: "Lipește o imagine",
    noPicture: "Nu există nicio imagine în clipboard.",
    noCamera: "Aplicația nu poate folosi camera. Permite-o în setările telefonului.",
    notRead: "Fișierul nu a putut fi citit. Încearcă din nou.",
    sending: "{{percent}} %",
    share: "Salvează sau distribuie",
    shareNamed: "Salvează sau distribuie {{name}}",
    openElsewhere: "Deschide în altă aplicație",
    noApp: "Nicio aplicație de pe acest telefon nu deschide {{name}}.",
    refused: "Nu ai voie să deschizi acest fișier.",
    options: "Filtrare și sortare",
    seek: "Poziția în {{name}}",
    zoom: "Depărtează două degete sau atinge de două ori ca să vezi mai de aproape.",
  },
  push: {
    blocked:
      "Telefonul blochează notificările Novogent. Permite-le în setările telefonului, apoi activează aceasta.",
    noPush:
      "Telefonul nu s-a putut înscrie la notificări cu Google Play. Încearcă din nou mai târziu.",
    general: "Ai noutăți. Deschide Novogent ca să le vezi.",
    sending: "Se trimite răspunsul",
    failed: "Răspunsul nu a fost primit. Deschide Novogent ca să răspunzi.",
    gone: "Lucrul despre care era notificarea nu mai este aici.",
    channel: {
      requests: "Cereri și decizii",
      messages: "Mesaje",
      calls: "Apeluri pierdute",
      routines: "Rutine",
      company: "Muncă și buget",
    },
  },
  progress: {
    channel: "Boți la lucru",
    stopping: "Se oprește",
    failed: "Nu s-a oprit. Deschide Novogent",
  },
  board: {
    choose: "Alege",
  },
  chat: {
    select: "Selectează text",
    selectHint: "Ține apăsat pe un cuvânt și trage până la ultimul dorit.",
    emojiHint: "Scrie orice emoji de la tastatură.",
  },
  groups: {
    link: {
      title: "Telefonul nu cunoaște acel spațiu de lucru",
      body: "Linkul ține de {{host}}. Adaugă acel spațiu de lucru, conectează-te, apoi deschide linkul din nou.",
    },
  },
  cards: {
    frameAsks: "Lași pagina să continue?",
    frameOpens: "Deschizi această adresă?",
    frameSends: "Trimiți asta Botului?",
    frameYes: "Continuă",
  },
  company: {
    moveUnder: "Mută sub altcineva",
    moved: "{{name}} raportează acum la {{to}}.",
    movedToTop: "{{name}} nu mai raportează nimănui.",
  },
  abilities: {
    toApp: "Te întorci în aplicație ca să termini conectarea la {{service}}.",
    openApp: "Deschide aplicația",
    shareCode: "Salvează sau distribuie codul",
    codeName: "cod",
    shareFailed: "Codul nu a putut fi distribuit. Încearcă din nou.",
  },
  settings: {
    textSize: "Urmează mărimea textului din setările telefonului.",
    otherPerson: "Acolo s-a conectat altcineva. Conectează-te cu contul tău.",
    passkeyInBrowser: "Deschide acest spațiu de lucru în browserul telefonului.",
    pairAnother: "Conectează alt telefon fără să scrii o adresă sau o parolă.",
    sendLink: "Trimite linkul",
    openPhoneSettings: "Deschide setările telefonului",
    notifyAlways:
      "Novogent te anunță când un Bot termină, are nevoie de tine sau are noutăți dintr-o rutină, chiar și când este închis.",
    notifyWhileOpen:
      "Novogent te anunță când un Bot termină, are nevoie de tine sau are noutăți dintr-o rutină, cât timp aplicația este deschisă. După ce o închizi, nimic nu mai ajunge aici.",
    notifyUnsupported:
      "Telefonul nu are serviciile Google Play, care aduc notificările, deci aici nu ajunge niciuna.",
    menuHint:
      "Mută o pagină sau un grup cu butonul lui de opțiuni. Paginile ascunse rămân în Mai multe.",
    menuEmpty: "Nicio pagină încă. Mută una aici cu butonul ei de opțiuni.",
    menuAllShown: "Toate paginile sunt în meniu.",
    moveTo: "Mută în {{name}}",
    colour: {
      title: "Alege o culoare",
      use: "Folosește culoarea",
      hue: "Nuanță",
      saturation: "Saturație",
      brightness: "Luminozitate",
    },
  },
  voice: {
    micDenied:
      "Aplicația nu poate folosi microfonul. Permite-l în setările telefonului. Poți scrie în continuare.",
    paused: "Altceva de pe telefon a preluat sunetul. Apelul este în așteptare.",
    resume: "Continuă apelul",
    speed: "Viteza de redare {{speed}}",
    tooLong: "Înregistrarea este prea lungă ca să fie redată aici. Deschide-o din Fișiere.",
    gestures:
      "Atinge pentru clic, ține apăsat pentru clic dreapta și trage ca să selectezi. Două degete derulează, iar o ciupire mărește.",
    whole: "Arată tot ecranul",
  },
  apps: {
    saves: "Salvezi fișierul?",
    noMicrophone:
      "Aplicația nu poate folosi microfonul. Permite-l în setările telefonului, apoi încearcă din nou.",
  },
  server: {
    workspaceThere:
      "Spațiul de lucru se deschide doar pe computerul serverului. Configurează acolo accesul la distanță din setările lui ca să îl deschizi aici.",
    copyCode: "Copiază codul",
    codeCopied: "Copiat",
    sendThere: "Trimite-l pe alt dispozitiv",
    leavingPhone:
      "Telefonul va pierde spațiul de lucru de la {{address}}. După aceea, deschide-l aici la {{next}}.",
    leavingPhoneThere:
      "Telefonul va pierde spațiul de lucru. După aceea se deschide doar pe computerul serverului, la http://localhost:{{port}}.",
    elsewhere: "Novogent se mută la o adresă nouă. Deschide-l acolo peste puțin timp.",
    onlyThere:
      "Novogent se deschide acum doar pe computerul serverului. Folosește acolo această adresă.",
    notThereYet:
      "Nimic nu răspunde încă de la adresa nouă de pe acest telefon. Încearcă din nou peste puțin timp.",
  },
  notFound: {
    title: "Această pagină nu există",
    home: "Mergi la început",
  },
};
