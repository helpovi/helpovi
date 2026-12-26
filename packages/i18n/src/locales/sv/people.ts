import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Personer",
  intro: "Vem som har ett konto, vilka Botar var och en använder och vad de i övrigt får göra.",
  introInviter: "Inbjudningslänkarna du har skapat. Med var och en kan en person skapa ett konto.",
  forbidden: "Bara en ägare, eller någon som en ägare låter bjuda in personer, kan öppna det här.",
  loadError: "Det gick inte att ladda personerna.",
  list: "Konton",
  closed: "Stängda konton",
  closedSince: "Stängt den {{date}}",
  you: "{{name}} (du)",
  everything: "Ägare · alla Botar och rättigheter",
  role: {
    label: "Roll",
    owner: "Ägare",
    member: "Medlem",
    ownerHint:
      "Gör allt i arbetsytan och jobbar med alla Botar. Andras privata chattar förblir stängda.",
    memberHint: "Använder Botarna du ger dem och gör det du slår på nedan.",
    last: "Arbetsytan behöver en ägare, så gör någon annan till ägare först.",
    made: "{{name}} är nu ägare.",
    removed: "{{name}} är nu medlem.",
    failed: "Det gick inte att ändra. Försök igen.",
  },
  permissions: {
    title: "I arbetsytan",
    makeBots: "Skapa Botar",
    files: "Arbetsmapp",
    budget: "Budget",
    invite: "Bjuda in personer",
  },
  hints: {
    makeBots:
      "Deras Botar kör kommandon i en container, men steg i webbläsaren körs på själva servern. Slå bara på det för personer du litar på med servern.",
    files: "Öppna, ändra och radera alla filer som Botarna jobbar med.",
    budget: "Se kostnaderna och ändra budgetar för arbetsytan och de Botar de använder.",
    invite: "Kan inte ge en ny person mer än de själva har.",
  },
  switch: {
    makeBots: "{{name}} får skapa Botar",
    files: "{{name}} får använda arbetsmappen",
    budget: "{{name}} får ändra budgetar",
    invite: "{{name}} får bjuda in personer",
  },
  changedMeanwhile: "Någon har ändrat det här under tiden. Titta igen och ändra sedan.",
  saveFailed: "Det gick inte att spara. Försök igen.",
  close: {
    title: "Stäng kontot",
    hint: "De loggas ut överallt och kan inte logga in. Chattarna och Botarna finns kvar tills du öppnar det igen.",
    own: "Du kan inte stänga ditt eget konto. En annan ägare kan.",
    reopen: "Öppna kontot igen",
    reopenHint: "De loggar in som förut och får tillbaka sina Botar och chattar.",
    done: "Kontot för {{name}} har stängts.",
    undo: "Ångra",
    reopened: "Kontot för {{name}} är öppet igen.",
    failed: "Det gick inte att ändra kontot. Försök igen.",
  },
};
