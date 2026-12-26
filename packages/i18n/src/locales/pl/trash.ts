import type { Translated } from "../../translation";

export const trash: Translated = {
  title: "Usunięte",
  intro: "Boty i tematy zostają tu przez 30 dni. Potem są usuwane na zawsze.",
  restoreNote:
    "Bot wraca z czatami, pamięcią, umiejętnościami i osobami, które mogły z niego korzystać. Jego rutyny wracają wstrzymane. Praca przejęta przez innego Bota zostaje u niego.",
  empty: "W ciągu ostatnich 30 dni nic nie usunięto.",
  loadError: "Nie udało się odczytać, co usunięto.",
  bots: "Boty",
  topics: "Tematy",
  untitled: "Temat bez nazwy",
  deletedOn: "Usunięto {{date}}",
  deletedBy: "Usunięte przez: {{name}}, {{date}}",
  goesOn: "Zniknie na zawsze {{date}}",
  with: "Z Botem {{name}}",
  botFirst: "Najpierw przywróć Bota {{name}}. Potem można tu przywrócić temat.",
  botFirstUnnamed: "Najpierw przywróć jego Bota. Potem można tu przywrócić temat.",
  notYours: "Ten temat może przywrócić ten, kto go zaczął.",
  failed: {
    unreachable:
      "Nie udało się usunąć na zawsze: jego komputer nie odpowiedział. Serwer spróbuje ponownie.",
    busy: "Nie udało się usunąć na zawsze: pracuje w nim Bot. Serwer spróbuje ponownie.",
    refused: "Nie udało się usunąć na zawsze. Serwer spróbuje ponownie.",
  },
  restore: "Przywróć",
  restoreNamed: "Przywróć: {{name}}",
  undo: "Cofnij",
  botRestored: "{{name}} wraca. Jego rutyny są wstrzymane.",
  topicRestored: "Przywrócono: {{name}}.",
  restoreFailed: "Nie udało się przywrócić: {{name}}. Nadal jest w Ustawieniach, Usunięte.",
  purge: "Usuń teraz",
  options: "Opcje: {{name}}",
  confirm: {
    title: "Usunąć na zawsze: {{name}}?",
    bot: "Jego czaty, pamięć, umiejętności, ustawienia i notatki ze spotkań znikną teraz dla wszystkich. Nic ich nie przywróci.",
    topic:
      "Jego wiadomości znikną teraz dla wszystkich, którzy go czytają. Nic ich nie przywróci. To, czego Bot się z niego nauczył, zostaje w jego pamięci.",
    cancel: "Zachowaj",
    confirm: "Usuń na zawsze",
  },
  purged: "Usunięto na zawsze: {{name}}.",
  purgeLater: "Nie udało się jeszcze usunąć na zawsze: {{name}}. Serwer spróbuje ponownie.",
  purgeFailed: "Nie udało się usunąć na zawsze: {{name}}. Spróbuj ponownie.",
};
