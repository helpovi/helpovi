import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Обиди се повторно",
  copyFailed: "Не се копираше. Означете го и копирајте го сами.",
  loadFailed: "Дел од страницата не се вчита.",
  refreshFailed: "Не се освежи. Тоа што го гледате можеби е застарено.",
  ownerOnly: "Само сопственик може да го отвори ова. Ако ви треба, прашајте некој.",
  loading: "Се вчитува…",
  refreshing: "Страницата се вчитува повторно…",
  back: "Назад",
  previousPicture: "Претходна слика",
  nextPicture: "Следна слика",
  pictureOf: "{{at}} од {{count}}",
  close: "Затвори",
  fullScreen: "Цел екран",
  print: "Печати или зачувај како PDF",
  search: "Пребарај",
  noMatch: "Нема резултати за „{{query}}“",
  serverDays: "Деновите тука се по времето на серверот ({{zone}}).",
  colour: {
    system: "Отвори го изборот на бои",
    label: "Сопствена боја, како hex или rgb",
    placeholder: "Сопствена, на пример #0ea5e9",
    invalid: "Напишете ја бојата како #0ea5e9 или rgb(14, 165, 233).",
  },
  time: {
    hour: "Час",
    minute: "Минута",
    half: "Претпладне или попладне",
  },
  date: {
    previousMonth: "Претходен месец",
    nextMonth: "Следен месец",
  },
};
