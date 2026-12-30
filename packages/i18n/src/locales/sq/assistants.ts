import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Asistentët e IA-së",
  intro:
    "Një asistent i IA-së që përdor diku tjetër, si ChatGPT ose Claude, mund të punojë për ty në Helpovi. Mund të bëjë gjithçka që mund të bësh ti këtu.",
  loadFailed: "Asistentët nuk u ngarkuan.",
  address: {
    title: "Adresa për asistentët",
    row: "Adresa e këtij Helpovi",
    copy: "Kopjo adresën",
    copied: "U kopjua",
    footer: "Jepja një asistenti që e përdor vetë. Asistenti të pyet këtu para se të bëjë çfarëdo.",
    localOnly:
      "Kjo adresë funksionon vetëm për një aplikacion asistenti në këtë kompjuter. ChatGPT dhe asistentët e tjerë në internet kanë nevojë për një adresë https që arrin te ky Helpovi nga jashtë.",
    setUp: "Konfiguro qasjen në distancë",
    askOwner: "Këtë e konfiguron një pronar te Cilësimet, Qasja në distancë.",
  },
  steps: {
    title: "Si të lidhesh",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "Te cilësimet e ChatGPT, shto një lidhës të personalizuar, që quhet edhe server MCP. Ngjit adresën më sipër dhe zgjidh OAuth si mënyrë hyrjeje. Pastaj ChatGPT hap këtë Helpovi, ku hyn dhe zgjedh Lejo.",
    othersTitle: "Claude, Cursor, Codex dhe të tjerë",
    others:
      "Shto një server MCP në distancë me adresën më sipër. Asistenti hap këtë Helpovi dhe të pyet në të njëjtën mënyrë.",
  },
  connected: {
    title: "Asistentët e lidhur",
    empty: "Ende asnjë. Një asistent shfaqet këtu pasi ta lejosh.",
    lastUsed: "Përdorimi i fundit: {{time}}",
    neverUsed: "Ende i papërdorur",
    where: "{{host}} · {{used}}",
    disconnect: "Shkëput",
    disconnectFailed: "Nuk u shkëput. Provo përsëri.",
    footer: "Një asistent i shkëputur ndalet menjëherë. Mund të të pyesë përsëri.",
  },
  consent: {
    title: "Lidh një asistent",
    signInFirst: "Hyr së pari. Pastaj vendos nëse asistenti mund të punojë këtu si ti.",
    body: "{{assistant}} kërkon të punojë në Helpovi si {{name}}.",
    unnamed: "Një asistent",
    can: "Do të mund të bëjë gjithçka që mund të bësh ti këtu: të flasë me Botët e tu, të japë dhe të ndjekë detyra, të lexojë skedarë dhe të ndryshojë cilësimet.",
    returns: "Pasi të zgjedhësh, kthehesh te {{host}}. Lejoje vetëm nëse e nise vetë këtë atje.",
    returnsToApp:
      "Pasi të zgjedhësh, kthehesh te një aplikacion në këtë kompjuter. Lejoje vetëm nëse e nise vetë këtë në atë aplikacion.",
    undo: "Mund ta shkëputësh në çdo kohë te Cilësimet, Asistentët e IA-së.",
    allow: "Lejo",
    deny: "Refuzo",
    working: "Po lidhet…",
    left: "U krye. Mund të kthehesh te asistenti yt.",
    nothing:
      "Këtu nuk ka asgjë për të miratuar. Fillo te asistenti yt. Ai e hap këtë faqe kur ka nevojë për ty.",
    stale: "Kjo kërkesë nuk vlen më. Fillo përsëri te asistenti yt.",
    failed: "Serveri nuk përgjigjet. Provo përsëri.",
  },
};
