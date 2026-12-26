import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Referent for {{company}}",
  notice:
    "Hej, jeg er en AI-assistent fra {{company}}, og jeg tager noter i dette opkald for den, der bad mig om det. Jeg læser Googles undertekster og optager hverken lyd eller video. Vil I ikke have taget noter, så fjern mig fra opkaldet.",
  title: "Mødenoter",
  untitled: "Google Meet-opkald",
  intro:
    "Send {{name}} til et Google Meet-opkald, du starter eller er inviteret til. Bagefter har du et resumé, beslutningerne og opgaverne her.",
  loadError: "Dine møder kunne ikke hentes.",
  setUp: {
    title: "Gør {{name}} klar til opkald",
    body: "{{name}} skal bruge Google Meet-tilføjelsen til Hermes Agent og en egen browser. Downloaden tager nogle minutter og koster ingenting.",
    action: "Sæt op",
    working: "Gør klar til opkald. Det tager nogle minutter, og du kan forlade siden.",
    failed:
      "Opsætningen blev ikke færdig. Tjek, at serveren har forbindelse og ledig plads, og prøv igen.",
    failedStart: "Opsætningen kunne ikke startes.",
    owner: "En ejer skal sætte det op først. Det kræver ét tryk på denne side.",
  },
  unfit: {
    title: "{{name}} kan ikke være med i opkald her",
    body: "Computeren eller versionen af Google Meet-tilføjelsen på den virker ikke med dette. En opdatering af Novogent kan måske løse det.",
  },
  away: "Computeren hos {{name}} svarer ikke lige nu, så den kan ikke være med i et opkald.",
  noRight:
    "Du kan læse dine noter her. For at sende {{name}} til et opkald skal du have lov til at give den arbejde.",
  start: {
    title: "Tag noter i et opkald",
    link: "Google Meet-link",
    linkHint: "Ét opkald ad gangen, for eksempel meet.google.com/abc-defg-hij",
    language: "Sproget, der tales i opkaldet",
    action: "Tag noter",
    failed: "Kunne ikke sende {{name}} til opkaldet. Prøv igen.",
    refused: {
      link: "Det er ikke linket til et Google Meet-opkald. Kopiér det fra invitationen eller fra selve opkaldet.",
      busy: "En Bot er allerede i et opkald for en her. Der tages kun noter til ét opkald ad gangen.",
      held: "{{name}} er på pause, eller månedens budget er brugt op.",
      notReady: "{{name}} er ikke klar til opkald endnu. Se på siden igen om lidt.",
    },
  },
  upcoming: {
    title: "Fra din kalender",
    footer: "Opkald de næste 24 timer. Vælg et, og tryk på Tag noter.",
    none: "Ingen Google Meet-opkald de næste 24 timer.",
    failed: "Din kalender kunne ikke læses.",
    connect: "Forbind din Google Kalender",
    connectNote: "Så vælger du et opkald her i stedet for at indsætte linket.",
  },
  facts: {
    title: "Før du begynder",
    notice:
      "{{name}} skriver først i opkaldets chat, at der tages noter. Kan den ikke det, går den og tager ingen noter.",
    enters:
      "Den deltager under et navn, der siger, at den tager noter, og en i opkaldet skal lukke den ind. Efter {{minutes}} minutter ved døren går den.",
    server: "Google Meet kan afvise en server i et datacenter. Sker det, ser du det her.",
    source:
      "Noterne kommer fra Googles egne undertekster, så et navn eller et tal kan være forkert. Der optages hverken lyd eller video.",
    kept: "Ordene fra opkaldet gemmes i {{days}} dage, kun for dig, og slettes så. AI-tjenesten hos {{name}} læser dem én gang for at skrive noterne.",
  },
  list: {
    title: "Dine opkald",
    footer:
      "Kun du ser dem. Noterne bliver, indtil du sletter dem, eller Botten slettes for altid.",
    empty: "Ingen opkald endnu.",
  },
  stage: {
    starting: "Går med i opkaldet",
    waiting: "Venter på at blive lukket ind",
    joined: "Fortæller det til folk i opkaldet",
    noting: "Tager noter",
    notingFor_one: "Tager noter i {{count}} minut",
    notingFor_other: "Tager noter i {{count}} minutter",
    writing: "Skriver noterne",
    done: "Noterne er klar",
    failed: "Noterne blev ikke skrevet",
    empty: "Ingen talte, så der er ingen noter",
    ended: "Afsluttet",
  },
  hint: {
    waiting: "Luk den ind fra opkaldet. Navnet dér siger, at den tager noter.",
    captions: "Googles undertekster blev ikke slået til, så intet skrives ned endnu.",
    language: "Googles undertekster forbliver på et andet sprog end det, du valgte.",
  },
  reason: {
    nobody: "Ingen lukkede {{name}} ind inden for {{minutes}} minutter, så den gik.",
    refused:
      "Google Meet eller værten afviste {{name}}. Det kan ske, når computeren er en server i et datacenter.",
    notice: "{{name}} kunne ikke skrive i opkaldets chat, så den gik uden at tage noter.",
    over: "Alle forlod opkaldet.",
    left: "{{name}} gik, før opkaldet sluttede.",
    removed: "Nogen fjernede {{name}} fra opkaldet.",
    long: "{{name}} gik efter {{hours}} timer, det længste den bliver i et opkald.",
    unfit:
      "Google Meet-tilføjelsen er ændret, og {{name}} kan ikke længere præsentere sig. Den gik ikke med.",
    failed: "Forbindelsen til opkaldet blev afbrudt.",
  },
  trouble: {
    held: "{{name}} er på pause, eller månedens budget er brugt op. Ordene er gemt, så du kan prøve igen.",
    signedOut:
      "AI-tjenesten hos {{name}} har intet login til det. Ordene er gemt, så du kan prøve igen.",
    model: "AI-tjenesten hos {{name}} gav intet brugbart svar. Prøv igen.",
    interrupted: "Computeren hos {{name}} svarede ikke. Prøv igen.",
  },
  leave: "Gå nu",
  leaveFailed: "{{name}} fik ikke beskeden. Fjern den selv fra opkaldet, hvis den bliver.",
  open: "Åbn noterne",
  close: "Luk",
  again: "Skriv noterne",
  againFailed: "Kunne ikke begynde at skrive. Prøv igen.",
  loadOne: "Opkaldet kunne ikke hentes.",
  gone: "Opkaldet er ikke her længere.",
  summary: "Resumé",
  decisions: "Beslutninger",
  tasks: {
    title: "Opgaver",
    footer:
      "Et kort på tavlen ses af alle, der arbejder der. Det siger, hvem der har påtaget sig opgaven.",
    nobody: "Ingen blev nævnt",
    outside: "{{who}}, ikke i dette arbejdsområde",
    add: "Tilføj et kort",
    added: "På tavlen",
    all_one: "Tilføj {{count}} kort",
    all_other: "Tilføj {{count}} kort",
    failed: "Kunne ikke tilføje kortet. Prøv igen.",
  },
  card: {
    who: "Påtaget af {{name}}",
    when: "Hvornår: {{when}}",
    from: "Fra noterne fra et opkald: {{title}}",
  },
  words: {
    title: "Det, der blev sagt",
    footer: "Gemmes indtil {{date}}, kun for dig. En backup taget før da indeholder det stadig.",
    forget: "Slet ordene",
    ask: "Vil du slette det, der blev sagt?",
    body: "Noterne bliver. De kan ikke skrives igen bagefter.",
    failed: "Ordene kunne ikke slettes.",
  },
  delete: {
    action: "Slet dette opkald",
    ask: "Vil du slette dette opkald?",
    body: "Noter og ord slettes for altid. Kort, du har tilføjet, bliver.",
    failed: "Opkaldet kunne ikke slettes.",
    done: "Opkald slettet",
  },
};
