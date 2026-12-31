import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Reintentar",
  copyFailed: "No se pudo copiar. Selecciónalo y cópialo tú.",
  loadFailed: "Una parte de esta página no se cargó.",
  refreshFailed: "No se pudo recargar. Lo que ves puede estar desactualizado.",
  ownerOnly: "Solo un propietario puede abrir esto. Pídeselo a alguno si lo necesitas.",
  loading: "Cargando…",
  refreshing: "Cargando la página de nuevo…",
  back: "Atrás",
  previousPicture: "Imagen anterior",
  nextPicture: "Imagen siguiente",
  pictureOf: "{{at}} de {{count}}",
  close: "Cerrar",
  fullScreen: "Pantalla completa",
  print: "Imprimir o guardar como PDF",
  search: "Buscar",
  noMatch: "Nada coincide con “{{query}}”",
  serverDays: "Aquí los días siguen el reloj del servidor ({{zone}}).",
  colour: {
    system: "Abrir el selector de color",
    label: "Color personalizado, en hex o rgb",
    placeholder: "Otro, como #0ea5e9",
    invalid: "Escribe un color como #0ea5e9 o rgb(14, 165, 233).",
  },
  time: {
    hour: "Hora",
    minute: "Minuto",
    half: "a. m. o p. m.",
  },
  date: {
    previousMonth: "Mes anterior",
    nextMonth: "Mes siguiente",
  },
};
