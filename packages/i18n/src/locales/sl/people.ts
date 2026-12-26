import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Ljudje",
  intro: "Kdo ima račun, katere Bote uporablja vsaka oseba in kaj še sme.",
  introInviter: "Povezave z vabilom, ki ste jih ustvarili. Z vsako lahko ena oseba ustvari račun.",
  forbidden: "To lahko odpre samo lastnik ali nekdo, ki mu lastnik dovoli vabiti ljudi.",
  loadError: "Ljudi ni bilo mogoče naložiti.",
  list: "Računi",
  closed: "Zaprti računi",
  closedSince: "Zaprt: {{date}}",
  you: "{{name}} (vi)",
  everything: "Lastnik · vsi Boti in vsa dovoljenja",
  role: {
    label: "Vloga",
    owner: "Lastnik",
    member: "Član",
    ownerHint:
      "Lahko naredi vse v delovnem prostoru in dela z vsemi Boti. Zasebni klepeti drugih ostanejo zanj zaprti.",
    memberHint: "Uporablja Bote, ki mu jih daste, in počne to, kar vklopite spodaj.",
    last: "Delovni prostor potrebuje enega lastnika, zato najprej naredite lastnika nekoga drugega.",
    made: "{{name}} ima zdaj vlogo lastnika.",
    removed: "{{name}} ima zdaj vlogo člana.",
    failed: "Tega ni bilo mogoče spremeniti. Poskusite znova.",
  },
  permissions: {
    title: "V delovnem prostoru",
    makeBots: "Ustvarjanje Botov",
    files: "Delovna mapa",
    budget: "Proračun",
    invite: "Vabljenje ljudi",
  },
  hints: {
    makeBots:
      "Njihovi Boti izvajajo ukaze v vsebniku, koraki v brskalniku pa tečejo na samem strežniku. To vklopite samo za ljudi, ki jim zaupate strežnik.",
    files: "Odpiranje, spreminjanje in brisanje vseh datotek, s katerimi delajo Boti.",
    budget:
      "Vpogled v stroške ter spreminjanje proračunov delovnega prostora in Botov, ki jih uporabljajo.",
    invite: "Novi osebi ne more dati več, kot ima sama.",
  },
  switch: {
    makeBots: "{{name}} sme ustvarjati Bote",
    files: "{{name}} sme uporabljati delovno mapo",
    budget: "{{name}} sme spreminjati proračune",
    invite: "{{name}} sme vabiti ljudi",
  },
  changedMeanwhile: "Nekdo je to medtem spremenil. Poglejte znova, nato spremenite.",
  saveFailed: "Tega ni bilo mogoče shraniti. Poskusite znova.",
  close: {
    title: "Zapri račun",
    hint: "Povsod se odjavi in se ne more prijaviti. Njegovi klepeti in Boti ostanejo za čas, ko račun znova odprete.",
    own: "Svojega računa ne morete zapreti. To lahko naredi drug lastnik.",
    reopen: "Znova odpri račun",
    reopenHint: "Prijavi se kot prej in dobi nazaj svoje Bote in klepete.",
    done: "Zaprt je račun: {{name}}.",
    undo: "Razveljavi",
    reopened: "Znova je odprt račun: {{name}}.",
    failed: "Računa ni bilo mogoče spremeniti. Poskusite znova.",
  },
};
