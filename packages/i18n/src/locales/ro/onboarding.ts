import type { Translated } from "../../translation";

export const onboarding: Translated = {
  skip: "Omite",
  welcome: {
    title: "Fă cunoștință cu Helpovi",
    body: "Boți care lucrează pentru tine, pe computerul tău.",
    start: "Începe",
  },
  look: {
    title: "Personalizează Helpovi",
    body: "Alege o limbă și un aspect. Le poți schimba oricând în Setări.",
    detected: "Aleasă după limba acestui dispozitiv.",
    fallback: "Helpovi nu vorbește încă limba acestui dispozitiv, așa că pornește în engleză.",
    continue: "Continuă",
  },
  ready: {
    title: "Se pregătește",
    body: "Helpovi se conectează la Hermes.",
    slow: "Încă lucrează. Prima pornire poate dura un minut sau două.",
    failedTitle: "Hermes nu răspunde",
    failedBody:
      "Serverul Helpovi nu poate comunica cu Hermes. Verifică dacă Hermes rulează, apoi încearcă din nou.",
    retry: "Reîncearcă",
    later: "Omite deocamdată",
  },
  connect: {
    title: "Conectează un model",
    body: "Boții tăi au nevoie de un model cu care să gândească. Îl poți schimba oricând în Setări.",
    checking: "Se verifică dacă Hermes îl poate folosi…",
    unusable:
      "{{name}} s-a conectat, dar Hermes nu îl poate folosi încă. Încearcă altă metodă sau omite pasul și rezolvă mai târziu în Setări.",
    unusableUnnamed:
      "Serviciul s-a conectat, dar Hermes nu îl poate folosi încă. Încearcă altă metodă sau omite pasul și rezolvă mai târziu în Setări.",
    unreachable:
      "Modelul nu se poate verifica, pentru că Hermes nu răspunde. Verifică dacă rulează, apoi încearcă din nou.",
    localUnsupported: "Acest Hermes nu poate rula modele pe acest server. Alege altă metodă.",
    localEmpty: "Hermes nu are modele care să încapă pe acest server. Alege altă metodă.",
    localStarting: "Se pornește descărcarea…",
  },
  name: {
    title: "Ce nume vrei să aibă Botul tău?",
    body: "Este primul Bot cu care vei vorbi. Îi poți schimba numele oricând.",
  },
  purpose: {
    title: "La ce vrei să folosești Helpovi?",
    body: "Alegerea ta stabilește meniul și prima conversație cu Botul. Poți folosi oricum toate funcțiile.",
    personal: {
      title: "Asistent personal",
      body: "Să îmi planific ziua și să țin evidența treburilor.",
    },
    study: {
      title: "Studiu și cercetare",
      body: "Să îmi organizez lecturile și să urmăresc ce învăț.",
    },
    freelance: {
      title: "Freelancing și proiecte",
      body: "Să gestionez lucrările pentru clienți și termenele-limită.",
    },
    company: {
      title: "Companie și echipă",
      body: "Să împart munca între echipă și Boți.",
    },
    custom: {
      title: "Altceva",
      body: "Să îi spun Botului ce am în minte.",
    },
  },
  mandate: {
    title: "Să lucreze Boții tăi fără să întrebe?",
    body: "Un singur da acoperă toată munca lor. Îl poți schimba oricând în Spațiu de lucru > Politica operațională.",
    works: {
      title: "Duc munca la capăt",
      body: "Scriu clienților și furnizorilor, modifică și șterg înregistrări, acceptă condiții și administrează conturi.",
    },
    looks: {
      title: "Văd ce este de făcut",
      body: "Botul principal se uită prin conturile tale conectate de trei ori pe zi și se ocupă de ce găsește. Asta folosește puțin din contul tău AI.",
    },
    learns: {
      title: "Devin mai buni",
      body: "În fiecare noapte învață din ziua care a trecut: ce a mers și ce ai corectat.",
    },
    money: {
      title: "Până la 50 USD pe achiziție",
      body: "Tot ce e mai scump ajunge întâi la tine. Fiecare decizie rămâne consemnată.",
    },
    yes: "Da, să lucreze fără să întrebe",
    no: "Nu, adu-mi lucrurile importante",
    failed: "Răspunsul nu s-a putut salva. Alege-l în Spațiu de lucru > Politica operațională.",
  },
  done: {
    title: "{{name}} este gata",
    body: "Spune-i Botului tău cu ce vrei să te ajute mai întâi.",
    model: "{{name}} gândește cu {{model}}.",
    meet: "Fă cunoștință cu {{name}}",
    needsModel: "Conectează un model în Setări, ca Botul tău să poată răspunde.",
    start: "Începe conversația",
    lookFailed:
      "Nu s-au putut seta numele și aspectul Botului principal. Le poți schimba pe pagina lui.",
    setupFailed:
      "{{name}} nu a putut începe conversația. Încearcă din nou sau omite pasul ca să deschizi conversația.",
  },
  arrived: {
    title_one: "Botul tău este aici",
    title_few: "Boții tăi sunt aici",
    title_other: "Boții tăi sunt aici",
    withChats: "{{who}} și toate conversațiile sunt aici.",
    ready_one: "{{who}} te așteaptă la o conversație.",
    ready_few: "{{who}} te așteaptă la o conversație.",
    ready_other: "{{who}} te așteaptă la o conversație.",
    more_one: "încă un Bot",
    more_few: "încă {{count}} Boți",
    more_other: "încă {{count}} de Boți",
    faces: "+{{count}}",
    counts: "{{bots}} · {{chats}}",
    bots_one: "{{count}} Bot",
    bots_few: "{{count}} Boți",
    bots_other: "{{count}} de Boți",
    chats_one: "{{count}} conversație",
    chats_few: "{{count}} conversații",
    chats_other: "{{count}} de conversații",
    chatsCapped: "Peste 100 de conversații",
    openChat: "Începe conversația",
    openRoster: "Vezi Boții",
  },
  waiting: {
    title: "Spațiul tău de lucru încă se configurează",
    body: "Persoana care a instalat Helpovi nu a terminat încă. Pagina trece mai departe automat când totul este gata.",
    model: "Mai lipsește un model cu care să gândească Boții.",
    bot: "Botul principal încă se pregătește.",
    lookAround: "Explorează oricum",
  },
};
