import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Notities voor {{company}}",
  notice:
    "Hallo, ik ben een AI-assistent van {{company}} en maak tijdens dit gesprek notities voor degene die me dat heeft gevraagd. Ik lees de ondertiteling van Google en neem geen geluid of beeld op. Wil je niet dat er notities worden gemaakt, verwijder me dan uit het gesprek.",
  title: "Gespreksnotities",
  untitled: "Google Meet-gesprek",
  intro:
    "Stuur {{name}} naar een Google Meet-gesprek dat je begint of waarvoor je bent uitgenodigd. Daarna staan hier een samenvatting, de beslissingen en de taken.",
  loadError: "Je gesprekken laden is niet gelukt.",
  setUp: {
    title: "Maak {{name}} klaar voor gesprekken",
    body: "{{name}} heeft de Google Meet-uitbreiding voor Hermes Agent en een eigen browser nodig. Het downloaden duurt een paar minuten en kost niets.",
    action: "Instellen",
    working:
      "Klaarmaken voor gesprekken. Dit duurt een paar minuten en je kunt deze pagina verlaten.",
    failed:
      "Het instellen is niet afgemaakt. Controleer of de server verbinding en vrije ruimte heeft en probeer het opnieuw.",
    failedStart: "Het instellen starten is niet gelukt.",
    owner: "Een eigenaar moet dit eerst instellen. Dat is één druk op deze pagina.",
  },
  unfit: {
    title: "{{name}} kan hier niet aan gesprekken deelnemen",
    body: "De computer van de Bot, of de versie van de Google Meet-uitbreiding erop, werkt hiermee niet. Een update van Novogent kan dat herstellen.",
  },
  away: "De computer van {{name}} antwoordt nu niet, dus de Bot kan niet aan een gesprek deelnemen.",
  noRight:
    "Je kunt hier je notities lezen. Om {{name}} naar een gesprek te sturen, heb je het recht nodig om werk te geven.",
  start: {
    title: "Laat notities maken in een gesprek",
    link: "Google Meet-link",
    linkHint: "Eén gesprek tegelijk, zoals meet.google.com/abc-defg-hij",
    language: "Taal die in het gesprek wordt gesproken",
    action: "Notities maken",
    failed: "{{name}} naar het gesprek sturen is niet gelukt. Probeer het opnieuw.",
    refused: {
      link: "Dit is niet de link van een Google Meet-gesprek. Kopieer die uit de uitnodiging of uit het gesprek zelf.",
      busy: "Een Bot zit hier al voor iemand in een gesprek. Er worden van maar één gesprek tegelijk notities gemaakt.",
      held: "{{name}} is gepauzeerd, of het budget voor deze maand is op.",
      notReady: "{{name}} is nog niet klaar voor gesprekken. Kijk zo nog eens op deze pagina.",
    },
  },
  upcoming: {
    title: "Uit je agenda",
    footer: "Gesprekken in de komende 24 uur. Kies er een en druk op Notities maken.",
    none: "Geen Google Meet-gesprek in de komende 24 uur.",
    failed: "Je agenda lezen is niet gelukt.",
    connect: "Koppel je Google Agenda",
    connectNote: "Daarna kies je hier een gesprek in plaats van de link te plakken.",
  },
  facts: {
    title: "Voordat je begint",
    notice:
      "{{name}} schrijft eerst in de chat van het gesprek dat er notities worden gemaakt. Lukt dat niet, dan vertrekt de Bot en maakt geen notities.",
    enters:
      "De Bot neemt deel onder een naam die zegt dat er notities worden gemaakt, en iemand in het gesprek moet de Bot binnenlaten. Na {{minutes}} minuten aan de deur vertrekt de Bot.",
    server:
      "Google Meet kan een server in een datacenter weigeren. Als dat gebeurt, zie je het hier.",
    source:
      "De notities komen uit de ondertiteling van Google zelf, dus een naam of getal kan fout zijn. Er wordt geen geluid of beeld opgenomen.",
    kept: "De woorden van het gesprek worden {{days}} dagen bewaard, alleen voor jou, en daarna verwijderd. De AI-dienst van {{name}} leest ze één keer om de notities te schrijven.",
  },
  list: {
    title: "Je gesprekken",
    footer:
      "Alleen jij ziet ze. De notities blijven tot je ze verwijdert of de Bot definitief wordt verwijderd.",
    empty: "Nog geen gesprek.",
  },
  stage: {
    starting: "Deelnemen aan het gesprek",
    waiting: "Wacht om binnengelaten te worden",
    joined: "De mensen in het gesprek informeren",
    noting: "Maakt notities",
    notingFor_one: "Maakt al {{count}} minuut notities",
    notingFor_other: "Maakt al {{count}} minuten notities",
    writing: "Notities schrijven",
    done: "De notities staan klaar",
    failed: "De notities zijn niet geschreven",
    empty: "Niemand sprak, dus er zijn geen notities",
    ended: "Afgelopen",
  },
  hint: {
    waiting:
      "Laat de Bot binnen vanuit het gesprek. De naam daar zegt dat er notities worden gemaakt.",
    captions: "De ondertiteling van Google is niet aangegaan, dus er wordt nog niets opgeschreven.",
    language: "De ondertiteling van Google blijft in een andere taal dan je koos.",
  },
  reason: {
    nobody: "Niemand liet {{name}} binnen {{minutes}} minuten binnen, dus de Bot is vertrokken.",
    refused:
      "Google Meet of de gastheer heeft {{name}} geweigerd. Dit kan gebeuren als de computer een server in een datacenter is.",
    notice:
      "{{name}} kon niet in de chat van het gesprek schrijven, dus is vertrokken zonder notities te maken.",
    over: "Iedereen heeft het gesprek verlaten.",
    left: "{{name}} is vertrokken voordat het gesprek was afgelopen.",
    removed: "Iemand heeft {{name}} uit het gesprek verwijderd.",
    long: "{{name}} is na {{hours}} uur vertrokken, de langste tijd dat de Bot in een gesprek blijft.",
    unfit:
      "De Google Meet-uitbreiding is veranderd en {{name}} kan zich niet meer aankondigen. De Bot heeft niet deelgenomen.",
    failed: "De verbinding met het gesprek is verbroken.",
  },
  trouble: {
    held: "{{name}} is gepauzeerd, of het budget voor deze maand is op. De woorden zijn bewaard, dus je kunt het opnieuw proberen.",
    signedOut:
      "De AI-dienst van {{name}} heeft hiervoor geen inlog. De woorden zijn bewaard, dus je kunt het opnieuw proberen.",
    model: "De AI-dienst van {{name}} gaf geen bruikbaar antwoord. Probeer het opnieuw.",
    interrupted: "De computer van {{name}} antwoordde niet. Probeer het opnieuw.",
  },
  leave: "Nu vertrekken",
  leaveFailed:
    "Het bericht is niet bij {{name}} aangekomen. Verwijder de Bot zelf uit het gesprek als die blijft.",
  open: "Notities openen",
  close: "Sluiten",
  again: "Notities schrijven",
  againFailed: "Het schrijven starten is niet gelukt. Probeer het opnieuw.",
  loadOne: "Dit gesprek laden is niet gelukt.",
  gone: "Dit gesprek is er niet meer.",
  summary: "Samenvatting",
  decisions: "Beslissingen",
  tasks: {
    title: "Taken",
    footer:
      "Een kaart op het bord wordt gezien door iedereen die daar werkt. Er staat op wie de taak op zich nam.",
    nobody: "Niemand genoemd",
    outside: "{{who}}, niet in deze werkruimte",
    add: "Kaart toevoegen",
    added: "Op het bord",
    all_one: "{{count}} kaart toevoegen",
    all_other: "{{count}} kaarten toevoegen",
    failed: "De kaart toevoegen is niet gelukt. Probeer het opnieuw.",
  },
  card: {
    who: "Opgepakt door {{name}}",
    when: "Wanneer: {{when}}",
    from: "Uit de notities van een gesprek: {{title}}",
  },
  words: {
    title: "Wat er is gezegd",
    footer: "Bewaard tot {{date}}, alleen voor jou. Een back-up van vóór die tijd bevat ze nog.",
    forget: "De woorden verwijderen",
    ask: "Verwijderen wat er is gezegd?",
    body: "De notities blijven. Ze kunnen daarna niet opnieuw worden geschreven.",
    failed: "De woorden verwijderen is niet gelukt.",
  },
  delete: {
    action: "Dit gesprek verwijderen",
    ask: "Dit gesprek verwijderen?",
    body: "De notities en woorden verdwijnen definitief. Toegevoegde kaarten blijven.",
    failed: "Het gesprek verwijderen is niet gelukt.",
    done: "Gesprek verwijderd",
  },
};
