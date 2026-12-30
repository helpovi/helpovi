import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Asystenci AI",
  intro:
    "Asystent AI, z którego korzystasz gdzie indziej, na przykład ChatGPT albo Claude, może działać w Helpovi za ciebie. Może tu zrobić wszystko to, co ty.",
  loadFailed: "Nie udało się wczytać asystentów.",
  address: {
    title: "Adres dla asystentów",
    row: "Adres tego Helpovi",
    copy: "Kopiuj adres",
    copied: "Skopiowano",
    footer:
      "Podaj go tylko asystentowi, z którego korzystasz. Zanim asystent cokolwiek zrobi, zapyta cię tutaj.",
    localOnly:
      "Ten adres działa tylko dla aplikacji asystenta na tym komputerze. ChatGPT i inni asystenci w internecie potrzebują adresu https, przez który dotrą do tego Helpovi z zewnątrz.",
    setUp: "Skonfiguruj dostęp zdalny",
    askOwner: "Właściciel ustawia to w Ustawienia > Dostęp zdalny.",
  },
  steps: {
    title: "Jak połączyć",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "W ustawieniach ChatGPT dodaj własny łącznik, nazywany też serwerem MCP. Wklej adres podany wyżej i jako sposób logowania wybierz OAuth. ChatGPT otworzy wtedy to Helpovi, gdzie się zalogujesz i wybierzesz „Zezwól”.",
    othersTitle: "Claude, Cursor, Codex i inni",
    others:
      "Dodaj zdalny serwer MCP z adresem podanym wyżej. Asystent otworzy to Helpovi i zapyta cię tak samo.",
  },
  connected: {
    title: "Połączeni asystenci",
    empty: "Jeszcze żadnego. Asystent pojawi się tu, gdy mu zezwolisz.",
    lastUsed: "Ostatnie użycie: {{time}}",
    neverUsed: "Jeszcze nieużywany",
    where: "{{host}} · {{used}}",
    disconnect: "Odłącz",
    disconnectFailed: "Nie udało się odłączyć. Spróbuj ponownie.",
    footer: "Odłączony asystent od razu przestaje działać. Może poprosić cię ponownie.",
  },
  consent: {
    title: "Połącz asystenta",
    signInFirst:
      "Najpierw się zaloguj. Potem zdecyduj, czy asystent może tu działać w twoim imieniu.",
    body: "{{assistant}} chce działać w Helpovi na koncie: {{name}}.",
    unnamed: "Asystent",
    can: "Będzie mógł zrobić tu wszystko to, co ty: rozmawiać z twoimi Botami, zlecać i śledzić zadania, czytać pliki i zmieniać ustawienia.",
    returns:
      "Po wyborze wrócisz do {{host}}. Zezwól tylko wtedy, gdy to twoja własna prośba stamtąd.",
    returnsToApp:
      "Po wyborze wrócisz do aplikacji na tym komputerze. Zezwól tylko wtedy, gdy to twoja własna prośba z tej aplikacji.",
    undo: "Możesz go w każdej chwili odłączyć w Ustawienia > Asystenci AI.",
    allow: "Zezwól",
    deny: "Odrzuć",
    working: "Łączenie…",
    left: "Gotowe. Możesz wrócić do swojego asystenta.",
    nothing:
      "Nie ma tu nic do zatwierdzenia. Zacznij w swoim asystencie. Otworzy tę stronę, gdy będzie cię potrzebować.",
    stale: "Ta prośba już nie działa. Zacznij od nowa w swoim asystencie.",
    failed: "Brak połączenia z serwerem. Spróbuj ponownie.",
  },
};
