import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Повторить",
  copyFailed: "Не удалось скопировать. Выделите текст и скопируйте сами.",
  loadFailed: "Часть страницы не загрузилась.",
  refreshFailed: "Не удалось обновить. То, что вы видите, может быть устаревшим.",
  ownerOnly: "Открыть это может только владелец. Если нужно, попросите его.",
  loading: "Загрузка…",
  refreshing: "Страница загружается заново…",
  back: "Назад",
  previousPicture: "Предыдущая картинка",
  nextPicture: "Следующая картинка",
  pictureOf: "{{at}} из {{count}}",
  close: "Закрыть",
  fullScreen: "На весь экран",
  print: "Распечатать или сохранить как PDF",
  search: "Поиск",
  noMatch: "По запросу «{{query}}» ничего не найдено",
  serverDays: "Дни здесь считаются по часам сервера ({{zone}}).",
  colour: {
    system: "Открыть палитру",
    label: "Свой цвет в формате hex или rgb",
    placeholder: "Свой, например #0ea5e9",
    invalid: "Укажите цвет в виде #0ea5e9 или rgb(14, 165, 233).",
  },
  time: {
    hour: "Часы",
    minute: "Минуты",
    half: "До или после полудня",
  },
  date: {
    previousMonth: "Предыдущий месяц",
    nextMonth: "Следующий месяц",
  },
};
