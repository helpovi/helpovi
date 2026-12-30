import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Assistenti tal-AI",
  intro:
    "Assistent tal-AI li tuża x’imkien ieħor, bħal ChatGPT jew Claude, jista’ jaħdem għalik f’Helpovi. Jista’ jagħmel dak kollu li tista’ tagħmel hawn.",
  loadFailed: "L-assistenti ma llowdjawx.",
  address: {
    title: "Indirizz għall-assistenti",
    row: "L-indirizz ta’ dan Helpovi",
    copy: "Ikkopja l-indirizz",
    copied: "Ikkupjat",
    footer:
      "Agħtih lil assistent li tuża int stess. L-assistent jistaqsik hawn qabel ma jkun jista’ jagħmel xi ħaġa.",
    localOnly:
      "Dan l-indirizz jaħdem biss għal app ta’ assistent fuq dan il-kompjuter. ChatGPT u assistenti oħra fuq l-internet għandhom bżonn indirizz https li jilħaq dan Helpovi minn barra.",
    setUp: "Issettja aċċess mill-bogħod",
    askOwner: "Dan jissettjah wieħed mis-sidien fis-Settings, Aċċess mill-bogħod.",
  },
  steps: {
    title: "Kif tikkonnettja",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "Fis-settings ta’ ChatGPT, żid konnettur personalizzat, imsejjaħ ukoll server MCP. Waħħal l-indirizz ta’ fuq u agħżel OAuth bħala mod ta’ dħul. Imbagħad ChatGPT jiftaħ dan Helpovi, fejn tidħol u tagħżel Ħalli.",
    othersTitle: "Claude, Cursor, Codex u oħrajn",
    others:
      "Żid server MCP mill-bogħod bl-indirizz ta’ fuq. L-assistent jiftaħ dan Helpovi u jistaqsik bl-istess mod.",
  },
  connected: {
    title: "Assistenti konnessi",
    empty: "Għad m’hemm xejn. Assistent jidher hawn ladarba tħallih.",
    lastUsed: "L-aħħar użu: {{time}}",
    neverUsed: "Għadu ma ntużax",
    where: "{{host}} · {{used}}",
    disconnect: "Skonnettja",
    disconnectFailed: "Ma ġiex skonnettjat. Erġa’ pprova.",
    footer: "Assistent skonnettjat jieqaf mill-ewwel. Jista’ jerġa’ jistaqsik.",
  },
  consent: {
    title: "Qabbad assistent",
    signInFirst: "L-ewwel idħol. Imbagħad iddeċiedi jekk l-assistent jistax jaħdem hawn minflokok.",
    body: "{{assistant}} qed jitlob li jaħdem f’Helpovi bħala {{name}}.",
    unnamed: "Assistent",
    can: "Se jkun jista’ jagħmel dak kollu li tista’ tagħmel hawn: ikellem lill-Bots tiegħek, jagħti u jsegwi kompiti, jaqra fajls u jbiddel is-settings.",
    returns:
      "Wara li tagħżel, tmur lura għand {{host}}. Ħallih biss jekk bdejtu int stess minn hemm.",
    returnsToApp:
      "Wara li tagħżel, tmur lura f’app fuq dan il-kompjuter. Ħallih biss jekk bdejtu int stess f’dik l-app.",
    undo: "Tista’ tiskonnettjah meta trid fis-Settings, Assistenti tal-AI.",
    allow: "Ħalli",
    deny: "Irrifjuta",
    working: "Qed jikkonnettja…",
    left: "Lest. Tista’ tmur lura għand l-assistent tiegħek.",
    nothing:
      "Hawn m’hemm xejn x’tapprova. Ibda mill-assistent tiegħek. Jiftaħ din il-paġna meta jkollu bżonnok.",
    stale: "Din it-talba m’għadhiex taħdem. Erġa’ ibda mill-assistent tiegħek.",
    failed: "Is-server mhux qed jirrispondi. Erġa’ pprova.",
  },
};
