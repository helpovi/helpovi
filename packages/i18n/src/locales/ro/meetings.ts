import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Notițe pentru {{company}}",
  notice:
    "Bună ziua, sunt un asistent AI al companiei {{company}} și iau notițe în acest apel pentru persoana care mi-a cerut. Citesc subtitrările Google și nu înregistrez sunet sau video. Ca să nu se ia notițe, scoateți-mă din apel.",
  title: "Notițe de ședință",
  untitled: "Apel Google Meet",
  intro:
    "Trimite {{name}} într-un apel Google Meet pe care îl începi sau la care ai primit invitație. După aceea ai aici un rezumat, deciziile și sarcinile.",
  loadError: "Nu s-au putut încărca ședințele tale.",
  setUp: {
    title: "Pregătește {{name}} pentru apeluri",
    body: "{{name}} are nevoie de extensia Google Meet pentru Hermes Agent și de un browser propriu. Descărcarea durează câteva minute și nu costă nimic.",
    action: "Configurează",
    working: "Se pregătește pentru apeluri. Durează câteva minute și poți părăsi pagina.",
    failed:
      "Configurarea nu s-a terminat. Verifică dacă serverul are conexiune și spațiu liber, apoi încearcă din nou.",
    failedStart: "Nu s-a putut porni configurarea.",
    owner:
      "Un proprietar trebuie să configureze mai întâi. Ajunge o singură apăsare pe această pagină.",
  },
  unfit: {
    title: "{{name}} nu poate intra în apeluri aici",
    body: "Computerul lui, sau versiunea extensiei Google Meet de pe el, nu funcționează cu asta. O actualizare Novogent o poate readuce.",
  },
  away: "Computerul Botului {{name}} nu răspunde momentan, deci nu poate intra într-un apel.",
  noRight:
    "Aici îți poți citi notițele. Ca să trimiți {{name}} într-un apel, ai nevoie de dreptul de a-i da de lucru.",
  start: {
    title: "Ia notițe într-un apel",
    link: "Link Google Meet",
    linkHint: "Câte un apel pe rând, de exemplu meet.google.com/abc-defg-hij",
    language: "Limba vorbită în apel",
    action: "Ia notițe",
    failed: "Nu s-a putut trimite {{name}} în apel. Încearcă din nou.",
    refused: {
      link: "Acesta nu este linkul unui apel Google Meet. Copiază-l din invitație sau chiar din apel.",
      busy: "Un Bot este deja într-un apel pentru cineva de aici. Se iau notițe doar la un apel pe rând.",
      held: "{{name}} este pe pauză sau bugetul lui pe lună este epuizat.",
      notReady:
        "{{name}} nu este încă pregătit pentru apeluri. Revino pe această pagină peste puțin timp.",
    },
  },
  upcoming: {
    title: "Din calendarul tău",
    footer: "Apeluri din următoarele 24 de ore. Alege unul, apoi apasă Ia notițe.",
    none: "Niciun apel Google Meet în următoarele 24 de ore.",
    failed: "Nu s-a putut citi calendarul tău.",
    connect: "Conectează Google Calendar",
    connectNote: "Apoi alegi aici un apel, în loc să lipești linkul.",
  },
  facts: {
    title: "Înainte să începi",
    notice:
      "{{name}} scrie mai întâi în conversația apelului că ia notițe. Dacă nu poate, iese și nu ia notițe.",
    enters:
      "Intră cu un nume care spune că ia notițe, iar cineva din apel trebuie să îl lase să intre. După {{minutes}} minute la ușă, pleacă.",
    server:
      "Google Meet poate respinge un server dintr-un centru de date. Vezi aici dacă se întâmplă.",
    source:
      "Notițele vin din subtitrările Google, deci un nume sau un număr poate fi greșit. Nu se înregistrează sunet sau video.",
    kept: "Cuvintele din apel se păstrează {{days}} zile, doar pentru tine, apoi se șterg. Serviciul AI al Botului {{name}} le citește o dată ca să scrie notițele.",
  },
  list: {
    title: "Apelurile tale",
    footer:
      "Doar tu le vezi. Notițele rămân până le ștergi sau până când Botul este șters definitiv.",
    empty: "Niciun apel încă.",
  },
  stage: {
    starting: "Se intră în apel",
    waiting: "Așteaptă să fie lăsat să intre",
    joined: "Le spune celor din apel",
    noting: "Ia notițe",
    notingFor_one: "Ia notițe de {{count}} minut",
    notingFor_few: "Ia notițe de {{count}} minute",
    notingFor_other: "Ia notițe de {{count}} de minute",
    writing: "Se scriu notițele",
    done: "Notițele sunt gata",
    failed: "Notițele nu s-au scris",
    empty: "Nu a vorbit nimeni, deci nu există notițe",
    ended: "Încheiat",
  },
  hint: {
    waiting: "Lasă-l să intre din apel. Numele lui de acolo spune că ia notițe.",
    captions: "Subtitrările Google nu s-au activat, deci nu se notează nimic încă.",
    language: "Subtitrările Google rămân în altă limbă decât cea aleasă.",
  },
  reason: {
    nobody:
      "Nimeni nu l-a lăsat pe Botul {{name}} să intre în {{minutes}} minute, așa că a plecat.",
    refused:
      "Google Meet sau gazda a respins Botul {{name}}. Se poate întâmpla când computerul lui este un server dintr-un centru de date.",
    notice: "{{name}} nu a putut scrie în conversația apelului, așa că a ieșit fără să ia notițe.",
    over: "Toată lumea a ieșit din apel.",
    left: "{{name}} a ieșit înainte de sfârșitul apelului.",
    removed: "Cineva a scos {{name}} din apel.",
    long: "{{name}} a ieșit după {{hours}} ore, cel mai mult cât stă într-un apel.",
    unfit: "Extensia Google Meet s-a schimbat și {{name}} nu se mai poate anunța. Nu a intrat.",
    failed: "S-a pierdut conexiunea cu apelul.",
  },
  trouble: {
    held: "{{name}} este pe pauză sau bugetul lui pe lună este epuizat. Cuvintele se păstrează, deci poți încerca din nou.",
    signedOut:
      "Serviciul AI al Botului {{name}} nu are o conectare pentru asta. Cuvintele se păstrează, deci poți încerca din nou.",
    model: "Serviciul AI al Botului {{name}} nu a dat un răspuns folosibil. Încearcă din nou.",
    interrupted: "Computerul Botului {{name}} nu a răspuns. Încearcă din nou.",
  },
  leave: "Ieși acum",
  leaveFailed: "{{name}} nu a primit mesajul. Scoate-l tu din apel dacă rămâne.",
  open: "Deschide notițele",
  close: "Închide",
  again: "Scrie notițele",
  againFailed: "Nu s-a putut începe scrierea. Încearcă din nou.",
  loadOne: "Nu s-a putut încărca apelul.",
  gone: "Apelul nu mai este aici.",
  summary: "Rezumat",
  decisions: "Decizii",
  tasks: {
    title: "Sarcini",
    footer:
      "Un card de pe panou îl vede toată lumea care lucrează acolo. Spune cine și-a luat sarcina.",
    nobody: "Nu a fost numit nimeni",
    outside: "{{who}}, din afara acestui spațiu de lucru",
    add: "Adaugă un card",
    added: "Pe panou",
    all_one: "Adaugă {{count}} card",
    all_few: "Adaugă {{count}} carduri",
    all_other: "Adaugă {{count}} de carduri",
    failed: "Nu s-a putut adăuga cardul. Încearcă din nou.",
  },
  card: {
    who: "Preluat de {{name}}",
    when: "Când: {{when}}",
    from: "Din notițele unui apel: {{title}}",
  },
  words: {
    title: "Ce s-a spus",
    footer: "Păstrat până pe {{date}} doar pentru tine. Un backup făcut înainte încă le conține.",
    forget: "Șterge cuvintele",
    ask: "Ștergi ce s-a spus?",
    body: "Notițele rămân. Nu mai pot fi scrise din nou după aceasta.",
    failed: "Nu s-au putut șterge cuvintele.",
  },
  delete: {
    action: "Șterge acest apel",
    ask: "Ștergi acest apel?",
    body: "Notițele și cuvintele lui se șterg definitiv. Cardurile adăugate rămân.",
    failed: "Nu s-a putut șterge apelul.",
    done: "Apel șters",
  },
};
