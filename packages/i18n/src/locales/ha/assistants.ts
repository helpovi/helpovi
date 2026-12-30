import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Mataimakan AI",
  intro:
    "Wani mataimakin AI da kuke amfani da shi a wani wuri, kamar ChatGPT ko Claude, zai iya yi muku aiki a Helpovi. Zai iya yin duk abin da za ku iya yi a nan.",
  loadFailed: "An kasa loda mataimakan.",
  address: {
    title: "Adireshi don mataimaka",
    row: "Adireshin wannan Helpovi",
    copy: "Kwafi adireshin",
    copied: "An kwafa",
    footer:
      "Ku ba mataimakin da ku kanku kuke amfani da shi. Mataimakin zai tambaye ku a nan kafin ya iya yin komai.",
    localOnly:
      "Wannan adireshi yana aiki ne kawai ga manhajar mataimaki a wannan kwamfuta. ChatGPT da sauran mataimaka na intanet na buƙatar adireshin https da ke kaiwa wannan Helpovi daga waje.",
    setUp: "Kafa shiga daga nesa",
    askOwner: "Mai mallaka ne ke kafa wannan a Saituna, Shiga daga nesa.",
  },
  steps: {
    title: "Yadda ake haɗawa",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "A saitunan ChatGPT, ku ƙara mahaɗi na musamman, wanda ake kira server ɗin MCP. Ku manna adireshin da ke sama, ku zaɓi OAuth a matsayin hanyar shiga. Sai ChatGPT ya buɗe wannan Helpovi, inda za ku shiga ku zaɓi Ba da izini.",
    othersTitle: "Claude, Cursor, Codex da sauransu",
    others:
      "Ku ƙara server ɗin MCP na nesa da adireshin da ke sama. Mataimakin zai buɗe wannan Helpovi ya tambaye ku haka.",
  },
  connected: {
    title: "Mataimakan da aka haɗa",
    empty: "Babu kowa tukuna. Mataimaki zai bayyana a nan idan kun ba shi izini.",
    lastUsed: "An yi amfani da shi {{time}}",
    neverUsed: "Ba a yi amfani da shi ba tukuna",
    where: "{{host}} · {{used}}",
    disconnect: "Katse haɗi",
    disconnectFailed: "An kasa katse haɗinsa. Ku sake gwadawa.",
    footer: "Mataimakin da aka katse haɗinsa yana tsayawa nan take. Zai iya sake tambayar ku.",
  },
  consent: {
    title: "Haɗa mataimaki",
    signInFirst:
      "Ku fara shiga. Sannan ku yanke shawara ko mataimakin zai iya yin aiki a nan a matsayinku.",
    body: "{{assistant}} na neman yin aiki a Helpovi a matsayin {{name}}.",
    unnamed: "Wani mataimaki",
    can: "Zai iya yin duk abin da za ku iya yi a nan: yin magana da Bots ɗinku, ba da ayyuka da bin su, karanta fayiloli da canza saituna.",
    returns:
      "Bayan kun zaɓa, za ku koma {{host}}. Ku ba da izini ne kawai idan ku kanku kuka fara wannan a can.",
    returnsToApp:
      "Bayan kun zaɓa, za ku koma wata manhaja a wannan kwamfuta. Ku ba da izini ne kawai idan ku kanku kuka fara wannan a waccan manhajar.",
    undo: "Za ku iya katse haɗinsa a kowane lokaci a Saituna, Mataimakan AI.",
    allow: "Ba da izini",
    deny: "Ƙi",
    working: "Ana haɗawa…",
    left: "An gama. Za ku iya komawa ga mataimakinku.",
    nothing:
      "Babu abin amincewa a nan. Ku fara daga mataimakinku. Shi zai buɗe wannan shafi idan yana buƙatar ku.",
    stale: "Wannan buƙata ta daina aiki. Ku sake farawa daga mataimakinku.",
    failed: "An kasa haɗuwa da server. Ku sake gwadawa.",
  },
};
