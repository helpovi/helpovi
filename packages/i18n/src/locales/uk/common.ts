import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Спробувати ще раз",
  copyFailed: "Не вдалося скопіювати. Виберіть і скопіюйте самі.",
  loadFailed: "Частина сторінки не завантажилася.",
  refreshFailed: "Не вдалося оновити. Те, що ви бачите, може бути застарілим.",
  ownerOnly: "Це може відкрити лише власник. Попросіть його, якщо треба.",
  loading: "Завантаження…",
  refreshing: "Сторінка завантажується знову…",
  back: "Назад",
  previousPicture: "Попереднє зображення",
  nextPicture: "Наступне зображення",
  pictureOf: "{{at}} з {{count}}",
  close: "Закрити",
  fullScreen: "На весь екран",
  print: "Роздрукувати або зберегти як PDF",
  search: "Пошук",
  noMatch: "За запитом «{{query}}» нічого не знайдено",
  serverDays: "Дні тут рахуються за годинником сервера ({{zone}}).",
  colour: {
    system: "Відкрити палітру кольорів",
    label: "Власний колір у форматі hex або rgb",
    placeholder: "Власний, як-от #0ea5e9",
    invalid: "Введіть колір у форматі #0ea5e9 або rgb(14, 165, 233).",
  },
  time: {
    hour: "Година",
    minute: "Хвилина",
    half: "До чи після полудня",
  },
  date: {
    previousMonth: "Попередній місяць",
    nextMonth: "Наступний місяць",
  },
};
