import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Опитай отново",
  copyFailed: "Не се копира. Изберете текста и го копирайте сами.",
  loadFailed: "Част от страницата не се зареди.",
  refreshFailed: "Не можа да се обнови. Това, което виждате, може да е остаряло.",
  ownerOnly: "Само собственик може да отвори това. Ако ви трябва, помолете някого.",
  loading: "Зареждане…",
  refreshing: "Страницата се презарежда…",
  back: "Назад",
  previousPicture: "Предишно изображение",
  nextPicture: "Следващо изображение",
  pictureOf: "{{at}} от {{count}}",
  close: "Затвори",
  fullScreen: "На цял екран",
  print: "Отпечатай или запази като PDF",
  search: "Търсене",
  noMatch: "Няма резултати за „{{query}}“",
  serverDays: "Дните тук са по времето на сървъра ({{zone}}).",
  colour: {
    system: "Отвори избора на цвят",
    label: "Собствен цвят, като hex или rgb",
    placeholder: "Собствен, например #0ea5e9",
    invalid: "Въведете цвят като #0ea5e9 или rgb(14, 165, 233).",
  },
  time: {
    hour: "Час",
    minute: "Минути",
    half: "AM или PM",
  },
  date: {
    previousMonth: "Предишен месец",
    nextMonth: "Следващ месец",
  },
};
