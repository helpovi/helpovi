import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "Tentar de novo",
  copyFailed: "Não foi possível copiar. Selecione e copie você.",
  loadFailed: "Parte desta página não carregou.",
  refreshFailed: "Não foi possível recarregar. O que você vê pode estar desatualizado.",
  ownerOnly: "Só um proprietário pode abrir isto. Peça a um, se precisar.",
  loading: "Carregando…",
  refreshing: "Recarregando a página…",
  back: "Voltar",
  previousPicture: "Imagem anterior",
  nextPicture: "Próxima imagem",
  pictureOf: "{{at}} de {{count}}",
  close: "Fechar",
  fullScreen: "Tela cheia",
  print: "Imprimir ou salvar como PDF",
  search: "Buscar",
  noMatch: "Nenhum resultado para “{{query}}”",
  serverDays: "Aqui, os dias seguem o horário do servidor ({{zone}}).",
  colour: {
    system: "Abrir o seletor de cores",
    label: "Cor personalizada, em hex ou rgb",
    placeholder: "Outra, como #0ea5e9",
    invalid: "Escreva uma cor como #0ea5e9 ou rgb(14, 165, 233).",
  },
  time: {
    hour: "Hora",
    minute: "Minuto",
    half: "AM ou PM",
  },
  date: {
    previousMonth: "Mês anterior",
    nextMonth: "Próximo mês",
  },
};
