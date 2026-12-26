import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Referent for {{company}}",
  notice:
    "Hei, jeg er en KI-assistent hos {{company}}, og jeg tar notater i dette møtet for den som ba meg. Jeg leser undertekstene fra Google og tar ikke opp lyd eller video. Hvis du ikke vil at det skal tas notater, fjern meg fra møtet.",
  title: "Møtenotater",
  untitled: "Google Meet-møte",
  intro:
    "Send {{name}} til et Google Meet-møte du starter eller er invitert til. Etterpå har du et sammendrag, beslutningene og oppgavene her.",
  loadError: "Kunne ikke laste inn møtene dine.",
  setUp: {
    title: "Gjør {{name}} klar til møter",
    body: "{{name}} trenger Google Meet-pluginen til Hermes Agent og en egen nettleser. Nedlastingen tar noen minutter og koster ingenting.",
    action: "Sett opp",
    working: "Gjør klar til møter. Det tar noen minutter, og du kan forlate denne siden.",
    failed:
      "Oppsettet ble ikke ferdig. Sjekk at serveren har nettforbindelse og ledig plass, og prøv igjen.",
    failedStart: "Kunne ikke starte oppsettet.",
    owner: "En eier må sette dette opp først. Det tar ett trykk på denne siden.",
  },
  unfit: {
    title: "{{name}} kan ikke bli med i møter her",
    body: "Datamaskinen til Boten, eller versjonen av Google Meet-pluginen på den, virker ikke med dette. En oppdatering av Novogent kan ta det tilbake.",
  },
  away: "Datamaskinen til {{name}} svarer ikke akkurat nå, så Boten kan ikke bli med i et møte.",
  noRight:
    "Du kan lese notatene dine her. For å sende {{name}} til et møte trenger du rett til å gi Boten arbeid.",
  start: {
    title: "Få notater fra et møte",
    link: "Google Meet-lenke",
    linkHint: "Ett møte om gangen, for eksempel meet.google.com/abc-defg-hij",
    language: "Språket som snakkes i møtet",
    action: "Ta notater",
    failed: "Kunne ikke sende {{name}} til møtet. Prøv igjen.",
    refused: {
      link: "Dette er ikke lenken til et Google Meet-møte. Kopier den fra invitasjonen eller fra selve møtet.",
      busy: "En Bot er allerede i et møte for noen her. Det tas notater i bare ett møte om gangen.",
      held: "{{name}} er på pause, eller månedsbudsjettet til Boten er brukt opp.",
      notReady: "{{name}} er ikke klar for møter ennå. Se på denne siden igjen om et øyeblikk.",
    },
  },
  upcoming: {
    title: "Fra kalenderen din",
    footer: "Møter de neste 24 timene. Velg ett, og trykk på «Ta notater».",
    none: "Ingen Google Meet-møter de neste 24 timene.",
    failed: "Kunne ikke lese kalenderen din.",
    connect: "Koble til Google-kalenderen din",
    connectNote: "Da velger du et møte her i stedet for å lime inn lenken.",
  },
  facts: {
    title: "Før du starter",
    notice:
      "{{name}} skriver først i chatten i møtet at Boten tar notater. Kan Boten ikke det, forlater den møtet uten å ta notater.",
    enters:
      "Boten blir med under et navn som sier at den tar notater, og noen i møtet må slippe den inn. Etter {{minutes}} minutter ved døren går den.",
    server: "Google Meet kan avvise en server i et datasenter. Du ser det her hvis det skjer.",
    source:
      "Notatene kommer fra undertekstene til Google, så et navn eller et tall kan være feil. Ingen lyd eller video tas opp.",
    kept: "Ordene fra møtet oppbevares i {{days}} dager, bare for deg, og slettes så. KI-tjenesten til {{name}} leser dem én gang for å skrive notatene.",
  },
  list: {
    title: "Møtene dine",
    footer: "Bare du ser dem. Notatene blir til du sletter dem, eller Boten slettes for godt.",
    empty: "Ingen møter ennå.",
  },
  stage: {
    starting: "Blir med i møtet",
    waiting: "Venter på å bli sluppet inn",
    joined: "Sier fra til dem i møtet",
    noting: "Tar notater",
    notingFor_one: "Har tatt notater i {{count}} minutt",
    notingFor_other: "Har tatt notater i {{count}} minutter",
    writing: "Skriver notatene",
    done: "Notatene er klare",
    failed: "Notatene ble ikke skrevet",
    empty: "Ingen snakket, så det finnes ingen notater",
    ended: "Avsluttet",
  },
  hint: {
    waiting: "Slipp Boten inn fra møtet. Navnet der sier at den tar notater.",
    captions: "Undertekstene fra Google ble ikke slått på, så ingenting er skrevet ned ennå.",
    language: "Undertekstene fra Google står på et annet språk enn det du valgte.",
  },
  reason: {
    nobody: "Ingen slapp inn {{name}} i løpet av {{minutes}} minutter, så Boten gikk.",
    refused:
      "Google Meet eller verten avviste {{name}}. Det kan skje når datamaskinen til Boten er en server i et datasenter.",
    notice: "{{name}} kunne ikke skrive i chatten i møtet, så Boten gikk og tok ingen notater.",
    over: "Alle forlot møtet.",
    left: "{{name}} gikk før møtet var slutt.",
    removed: "Noen fjernet {{name}} fra møtet.",
    long: "{{name}} gikk etter {{hours}} timer, som er det lengste Boten blir i et møte.",
    unfit:
      "Google Meet-pluginen er endret, og {{name}} kan ikke lenger melde fra om seg selv. Boten ble ikke med.",
    failed: "Forbindelsen til møtet ble brutt.",
  },
  trouble: {
    held: "{{name}} er på pause, eller månedsbudsjettet til Boten er brukt opp. Ordene er beholdt, så du kan prøve igjen.",
    signedOut:
      "KI-tjenesten til {{name}} har ingen innlogging til dette. Ordene er beholdt, så du kan prøve igjen.",
    model: "KI-tjenesten til {{name}} ga ikke noe brukbart svar. Prøv igjen.",
    interrupted: "Datamaskinen til {{name}} svarte ikke. Prøv igjen.",
  },
  leave: "Gå nå",
  leaveFailed: "{{name}} fikk ikke beskjeden. Fjern Boten fra møtet selv hvis den blir værende.",
  open: "Åpne notatene",
  close: "Lukk",
  again: "Skriv notatene",
  againFailed: "Kunne ikke begynne å skrive. Prøv igjen.",
  loadOne: "Kunne ikke laste inn dette møtet.",
  gone: "Dette møtet finnes ikke her lenger.",
  summary: "Sammendrag",
  decisions: "Beslutninger",
  tasks: {
    title: "Oppgaver",
    footer: "Et kort på tavlen ses av alle som jobber der. Det sier hvem som tok på seg oppgaven.",
    nobody: "Ingen ble nevnt",
    outside: "{{who}}, ikke i dette arbeidsområdet",
    add: "Legg til kort",
    added: "På tavlen",
    all_one: "Legg til {{count}} kort",
    all_other: "Legg til {{count}} kort",
    failed: "Kunne ikke legge til kortet. Prøv igjen.",
  },
  card: {
    who: "{{name}} tok på seg dette",
    when: "Når: {{when}}",
    from: "Fra notatene fra et møte: {{title}}",
  },
  words: {
    title: "Det som ble sagt",
    footer:
      "Oppbevares til {{date}}, bare for deg. En sikkerhetskopi laget før det har dem fortsatt.",
    forget: "Slett ordene",
    ask: "Vil du slette det som ble sagt?",
    body: "Notatene blir. De kan ikke skrives på nytt etter dette.",
    failed: "Kunne ikke slette ordene.",
  },
  delete: {
    action: "Slett dette møtet",
    ask: "Vil du slette dette møtet?",
    body: "Notatene og ordene forsvinner for godt. Kort du har lagt til, blir.",
    failed: "Kunne ikke slette møtet.",
    done: "Møtet er slettet",
  },
};
