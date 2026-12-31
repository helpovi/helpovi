import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Zkusit znovu",
  copyFailed: "Kopírování se nepovedlo. Vyberte text a zkopírujte ho ručně.",
  loadFailed: "Část této stránky se nepodařilo načíst.",
  refreshFailed: "Obnovení zobrazení se nepovedlo. To, co vidíte, může být zastaralé.",
  ownerOnly: "Tohle může otevřít jen vlastník. Jestli to potřebujete, požádejte ho.",
  loading: "Načítání…",
  refreshing: "Stránka se znovu načítá…",
  back: "Zpět",
  previousPicture: "Předchozí obrázek",
  nextPicture: "Další obrázek",
  pictureOf: "{{at}} z {{count}}",
  close: "Zavřít",
  fullScreen: "Celá obrazovka",
  print: "Vytisknout nebo uložit jako PDF",
  search: "Hledat",
  noMatch: "Pro „{{query}}“ se nic nenašlo",
  serverDays: "Dny se tu počítají podle času serveru ({{zone}}).",
  colour: {
    system: "Otevřít výběr barvy",
    label: "Vlastní barva v zápisu hex nebo rgb",
    placeholder: "Vlastní, třeba #0ea5e9",
    invalid: "Zapište barvu jako #0ea5e9 nebo rgb(14, 165, 233).",
  },
  time: {
    hour: "Hodina",
    minute: "Minuta",
    half: "Dopoledne nebo odpoledne",
  },
  date: {
    previousMonth: "Předchozí měsíc",
    nextMonth: "Další měsíc",
  },
};
