import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Osoby",
  intro: "Kto ma konto, z których Botów korzysta każda osoba i co jeszcze może robić.",
  introInviter: "Twoje linki z zaproszeniami. Każdy pozwala jednej osobie założyć konto.",
  forbidden: "To może otworzyć tylko właściciel albo osoba, której właściciel pozwoli zapraszać.",
  loadError: "Nie udało się wczytać osób.",
  list: "Konta",
  closed: "Zamknięte konta",
  closedSince: "Zamknięte {{date}}",
  you: "{{name}} (ty)",
  everything: "Właściciel · każdy Bot i każde uprawnienie",
  role: {
    label: "Rola",
    owner: "Właściciel",
    member: "Członek",
    ownerHint:
      "Robi w obszarze roboczym wszystko i pracuje z każdym Botem. Prywatne czaty innych osób pozostają dla tej osoby zamknięte.",
    memberHint: "Korzysta z Botów, które dasz tej osobie, i robi to, co włączysz poniżej.",
    last: "Obszar roboczy potrzebuje jednego właściciela, więc najpierw nadaj tę rolę innej osobie.",
    made: "{{name}} ma teraz rolę właściciela.",
    removed: "{{name}} ma teraz rolę członka.",
    failed: "Nie udało się tego zmienić. Spróbuj ponownie.",
  },
  permissions: {
    title: "W obszarze roboczym",
    makeBots: "Tworzenie Botów",
    files: "Folder roboczy",
    budget: "Budżet",
    invite: "Zapraszanie osób",
  },
  hints: {
    makeBots:
      "Boty tej osoby wykonują polecenia w kontenerze, ale kroki w przeglądarce działają na samym serwerze. Włącz to tylko dla osób, którym ufasz w sprawie serwera.",
    files: "Otwieranie, zmienianie i usuwanie każdego pliku, z którym pracują Boty.",
    budget:
      "Podgląd kosztów oraz zmienianie budżetów obszaru roboczego i Botów, z których ta osoba korzysta.",
    invite: "Nowa osoba dostaje nie więcej, niż ma sama osoba zapraszająca.",
  },
  switch: {
    makeBots: "{{name}} może tworzyć Boty",
    files: "{{name}} może korzystać z folderu roboczego",
    budget: "{{name}} może zmieniać budżety",
    invite: "{{name}} może zapraszać osoby",
  },
  changedMeanwhile: "W międzyczasie ktoś to zmienił. Spójrz jeszcze raz, a potem zmień.",
  saveFailed: "Nie udało się tego zapisać. Spróbuj ponownie.",
  close: {
    title: "Zamknij konto",
    hint: "Ta osoba zostaje wylogowana wszędzie i nie może się zalogować. Jej czaty i Boty zostają na czas, gdy otworzysz konto ponownie.",
    own: "Nie możesz zamknąć własnego konta. Może to zrobić inny właściciel.",
    reopen: "Otwórz konto ponownie",
    reopenHint: "Ta osoba loguje się jak wcześniej i odzyskuje swoje Boty i czaty.",
    done: "Zamknięto konto: {{name}}.",
    undo: "Cofnij",
    reopened: "Konto znów jest otwarte: {{name}}.",
    failed: "Nie udało się zmienić konta. Spróbuj ponownie.",
  },
};
