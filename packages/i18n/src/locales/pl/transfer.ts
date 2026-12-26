import type { Translated } from "../../translation";

export const transfer: Translated = {
  title: "Przenieś obszar roboczy",
  intro: "Zabierz ustawienia i Boty do innego Novogent albo sprowadź je z innego.",
  settings: {
    title: "Ustawienia obszaru roboczego",
    explain:
      "Jeden plik z polityką działania, celami i projektami, budżetami oraz informacją, komu podlega i czym się opiekuje każdy Bot. Inna instalacja Novogent wprowadzi to jako zmiany swojego właściciela, każdą z wpisem w historii zmian i możliwością cofnięcia. Osoby, ich funkcje i historia zostają tutaj.",
    export: "Eksportuj ustawienia",
    exporting: "Eksportowanie…",
    exportFailed: "Nie udało się wyeksportować ustawień. Spróbuj ponownie.",
    import: "Importuj ustawienia",
    importing: "Importowanie…",
    ownerOnly:
      "Tylko właściciel może wynieść ustawienia i Boty z tego obszaru roboczego lub je sprowadzić.",
    notSettings: "To nie jest plik ustawień Novogent.",
    tooLong:
      "Polityka działania w tym pliku jest za długa, żeby zmieścić się w instrukcjach Botów.",
    unreachable:
      "Teraz nie można odczytać danych Botów, więc niczego nie zaimportowano. Spróbuj ponownie za chwilę.",
    importFailed: "Nie udało się zaimportować ustawień. Spróbuj ponownie.",
    done: "Zaimportowano ustawienia.",
    broughtIn: "Zaimportowano: {{list}}.",
    nothing: "Ten obszar roboczy ma już te ustawienia.",
    match:
      "Nic się jeszcze nie zmieniło. Dla każdego Bota z pliku wybierz tu innego Bota. Boty z tym samym ID przejmą swoje ustawienia z pliku.",
    choose: "Wybierz Bota",
    notEnough:
      "Brakuje dostępnych Botów. Połącz ich komputery albo zaimportuj brakujące pliki Botów, a potem jeszcze raz wybierz plik ustawień.",
    cycle:
      "Przy takim wyborze Boty podlegałyby sobie nawzajem w kółko. Sprawdź wybrane Boty i strukturę zespołu.",
    summary: {
      policy: "polityka działania",
      goals_one: "{{count}} cel",
      goals_few: "{{count}} cele",
      goals_many: "{{count}} celów",
      goals_other: "{{count}} celu",
      projects_one: "{{count}} projekt",
      projects_few: "{{count}} projekty",
      projects_many: "{{count}} projektów",
      projects_other: "{{count}} projektu",
      bots_one: "miejsce w zespole i sprawy pod opieką {{count}} Bota",
      bots_few: "miejsce w zespole i sprawy pod opieką {{count}} Botów",
      bots_many: "miejsce w zespole i sprawy pod opieką {{count}} Botów",
      bots_other: "miejsce w zespole i sprawy pod opieką {{count}} Bota",
      budgets_one: "{{count}} budżet",
      budgets_few: "{{count}} budżety",
      budgets_many: "{{count}} budżetów",
      budgets_other: "{{count}} budżetu",
    },
  },
  bots: {
    title: "Boty",
    explain:
      "Każdy Bot przenosi się jako osobny plik, razem z instrukcjami, pamięcią, umiejętnościami i rutynami. Klucze i dane logowania zostają tutaj.",
    export: "Eksportuj",
    exportFailed: "Nie udało się wyeksportować Bota {{name}}. Spróbuj ponownie.",
    import: "Importuj plik Bota",
  },
  webhooks: {
    title: "Webhooki do odnowienia",
    explain:
      "Ktoś, kto nie jest już właścicielem, zna sekrety tych webhooków i nadal może uruchamiać rutyny. Otwórz każdy z nich, utwórz nowy sekret i wklej go w usłudze, która wywołuje webhook.",
    unknown: "Teraz nie można sprawdzić, które webhooki potrzebują nowego sekretu.",
  },
};
