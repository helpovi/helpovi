import type { Translated } from "../../translation";

export const meetings: Translated = {
  guest: "Antecknare för {{company}}",
  notice:
    "Hej, jag är en AI-assistent från {{company}} och antecknar i det här samtalet åt den som bad mig. Jag läser Googles undertexter och spelar inte in ljud eller video. Vill ni inte att det antecknas, ta bort mig från samtalet.",
  title: "Mötesanteckningar",
  untitled: "Google Meet-samtal",
  intro:
    "Skicka {{name}} till ett Google Meet-samtal som du startar eller har blivit inbjuden till. Efteråt har du en sammanfattning, besluten och uppgifterna här.",
  loadError: "Det gick inte att ladda dina möten.",
  setUp: {
    title: "Gör {{name}} redo för samtal",
    body: "{{name}} behöver Google Meets tillägg för Hermes Agent och en egen webbläsare. Nedladdningen tar några minuter och kostar inget.",
    action: "Ställ in",
    working: "Gör redo för samtal. Det tar några minuter och du kan lämna sidan.",
    failed:
      "Inställningen blev inte klar. Kontrollera att servern har uppkoppling och ledigt utrymme och försök igen.",
    failedStart: "Det gick inte att starta inställningen.",
    owner: "En ägare måste ställa in det här först. Det räcker med ett tryck på den här sidan.",
  },
  unfit: {
    title: "{{name}} kan inte gå med i samtal här",
    body: "Datorn, eller versionen av Google Meet-tillägget på den, fungerar inte för det här. En uppdatering av Novogent kan lösa det.",
  },
  away: "Datorn som {{name}} använder svarar inte just nu, så {{name}} kan inte gå med i ett samtal.",
  noRight:
    "Du kan läsa dina anteckningar här. För att skicka {{name}} till ett samtal måste du få ge uppgifter.",
  start: {
    title: "Få anteckningar från ett samtal",
    link: "Google Meet-länk",
    linkHint: "Ett samtal i taget, till exempel meet.google.com/abc-defg-hij",
    language: "Språk i samtalet",
    action: "Anteckna",
    failed: "Det gick inte att skicka {{name}} till samtalet. Försök igen.",
    refused: {
      link: "Det här är inte länken till ett Google Meet-samtal. Kopiera den från inbjudan eller från själva samtalet.",
      busy: "En Bot är redan i ett samtal åt någon här. Bara ett samtal i taget kan antecknas.",
      held: "{{name}} är pausad eller har slut på sin budget för månaden.",
      notReady: "{{name}} är inte redo för samtal än. Titta på sidan igen om en stund.",
    },
  },
  upcoming: {
    title: "Från din kalender",
    footer: "Samtal de närmaste 24 timmarna. Välj ett och tryck på Anteckna.",
    none: "Inget Google Meet-samtal de närmaste 24 timmarna.",
    failed: "Det gick inte att läsa din kalender.",
    connect: "Anslut din Google-kalender",
    connectNote: "Då väljer du ett samtal här i stället för att klistra in länken.",
  },
  facts: {
    title: "Innan du börjar",
    notice:
      "{{name}} skriver först i samtalets chatt att den antecknar. Går det inte lämnar den samtalet utan att anteckna.",
    enters:
      "Den går med under ett namn som säger att den antecknar, och någon i samtalet måste släppa in den. Efter {{minutes}} minuter vid dörren lämnar den.",
    server: "Google Meet kan avvisa en server i ett datacenter. Du ser det här om det händer.",
    source:
      "Anteckningarna kommer från Googles egna undertexter, så ett namn eller ett tal kan bli fel. Varken ljud eller video spelas in.",
    kept: "Orden i samtalet sparas i {{days}} dagar, bara för dig, och raderas sedan. AI-tjänsten för {{name}} läser dem en gång för att skriva anteckningarna.",
  },
  list: {
    title: "Dina samtal",
    footer:
      "Bara du ser dem. Anteckningarna finns kvar tills du raderar dem eller Boten raderas för gott.",
    empty: "Inga samtal än.",
  },
  stage: {
    starting: "Går med i samtalet",
    waiting: "Väntar på att bli insläppt",
    joined: "Berättar för dem i samtalet",
    noting: "Antecknar",
    notingFor_one: "Har antecknat i {{count}} minut",
    notingFor_other: "Har antecknat i {{count}} minuter",
    writing: "Skriver anteckningarna",
    done: "Anteckningarna är klara",
    failed: "Anteckningarna skrevs inte",
    empty: "Ingen sa något, så det finns inga anteckningar",
    ended: "Avslutat",
  },
  hint: {
    waiting: "Släpp in den från samtalet. Namnet där säger att den antecknar.",
    captions: "Googles undertexter slogs inte på, så inget skrivs ner än.",
    language: "Googles undertexter är kvar på ett annat språk än det du valde.",
  },
  reason: {
    nobody: "Ingen släppte in {{name}} inom {{minutes}} minuter, så {{name}} lämnade.",
    refused:
      "Google Meet eller värden avvisade {{name}}. Det kan hända när datorn är en server i ett datacenter.",
    notice: "{{name}} kunde inte skriva i samtalets chatt, så {{name}} lämnade utan att anteckna.",
    over: "Alla lämnade samtalet.",
    left: "{{name}} lämnade innan samtalet var slut.",
    removed: "Någon tog bort {{name}} från samtalet.",
    long: "{{name}} lämnade efter {{hours}} timmar, den längsta tiden i ett samtal.",
    unfit:
      "Google Meet-tillägget har ändrats och {{name}} kan inte längre presentera sig. {{name}} gick inte med.",
    failed: "Anslutningen till samtalet bröts.",
  },
  trouble: {
    held: "{{name}} är pausad eller har slut på sin budget för månaden. Orden har sparats, så du kan försöka igen.",
    signedOut:
      "AI-tjänsten för {{name}} är inte inloggad för det här. Orden har sparats, så du kan försöka igen.",
    model: "AI-tjänsten för {{name}} gav inget användbart svar. Försök igen.",
    interrupted: "Datorn som {{name}} använder svarade inte. Försök igen.",
  },
  leave: "Lämna nu",
  leaveFailed: "{{name}} fick inte meddelandet. Ta bort den från samtalet själv om den stannar.",
  open: "Öppna anteckningarna",
  close: "Stäng",
  again: "Skriv anteckningarna",
  againFailed: "Det gick inte att börja skriva. Försök igen.",
  loadOne: "Det gick inte att ladda samtalet.",
  gone: "Samtalet finns inte här längre.",
  summary: "Sammanfattning",
  decisions: "Beslut",
  tasks: {
    title: "Uppgifter",
    footer:
      "Ett kort på tavlan syns för alla som jobbar där. Det står vem som tog på sig uppgiften.",
    nobody: "Ingen nämndes",
    outside: "{{who}}, inte i den här arbetsytan",
    add: "Lägg till ett kort",
    added: "På tavlan",
    all_one: "Lägg till {{count}} kort",
    all_other: "Lägg till {{count}} kort",
    failed: "Det gick inte att lägga till kortet. Försök igen.",
  },
  card: {
    who: "Tas av {{name}}",
    when: "När: {{when}}",
    from: "Från anteckningarna från ett samtal: {{title}}",
  },
  words: {
    title: "Vad som sades",
    footer:
      "Sparas till den {{date}}, bara för dig. En säkerhetskopia som gjorts före dess har dem kvar.",
    forget: "Radera det som sades",
    ask: "Radera det som sades?",
    body: "Anteckningarna finns kvar. De kan inte skrivas om efter det här.",
    failed: "Det gick inte att radera det som sades.",
  },
  delete: {
    action: "Radera samtalet",
    ask: "Radera samtalet?",
    body: "Anteckningarna och orden raderas för gott. Kort du har lagt till finns kvar.",
    failed: "Det gick inte att radera samtalet.",
    done: "Samtalet har raderats",
  },
};
