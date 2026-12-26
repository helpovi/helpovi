import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Žmonės",
  intro: "Kas turi paskyrą, kuriais Botais kiekvienas žmogus naudojasi ir ką dar gali daryti.",
  introInviter:
    "Jūsų sukurtos kvietimų nuorodos. Kiekviena leidžia vienam žmogui susikurti paskyrą.",
  forbidden: "Tai atidaryti gali tik savininkas arba tas, kam savininkas leidžia kviesti žmones.",
  loadError: "Nepavyko įkelti žmonių.",
  list: "Paskyros",
  closed: "Uždarytos paskyros",
  closedSince: "Uždaryta {{date}}",
  you: "{{name}} (jūs)",
  everything: "Savininkas · visi Botai ir visi leidimai",
  role: {
    label: "Vaidmuo",
    owner: "Savininkas",
    member: "Narys",
    ownerHint:
      "Darbo erdvėje daro viską ir dirba su visais Botais. Kitų žmonių asmeniniai pokalbiai jam lieka uždari.",
    memberHint: "Naudojasi jūsų duotais Botais ir daro tai, ką įjungiate žemiau.",
    last: "Darbo erdvei reikia vieno savininko, todėl pirma padarykite savininku kitą.",
    made: "{{name}} dabar savininkas.",
    removed: "{{name}} dabar narys.",
    failed: "Pakeisti nepavyko. Bandykite dar kartą.",
  },
  permissions: {
    title: "Darbo erdvėje",
    makeBots: "Kurti Botus",
    files: "Darbo aplankas",
    budget: "Biudžetas",
    invite: "Kviesti žmones",
  },
  hints: {
    makeBots:
      "Jo Botai komandas vykdo konteineryje, bet veiksmai naršyklėje vyksta pačiame serveryje. Įjunkite tai tik žmonėms, kuriems patikite serverį.",
    files: "Atidaryti, keisti ir trinti visus failus, su kuriais dirba Botai.",
    budget: "Matyti išlaidas ir keisti darbo erdvės bei naudojamų Botų biudžetus.",
    invite: "Naujam žmogui negalima duoti daugiau, nei turi patys.",
  },
  switch: {
    makeBots: "{{name}} gali kurti Botus",
    files: "{{name}} gali naudotis darbo aplanku",
    budget: "{{name}} gali keisti biudžetus",
    invite: "{{name}} gali kviesti žmones",
  },
  changedMeanwhile: "Tuo metu kažkas tai pakeitė. Peržiūrėkite dar kartą, tada keiskite.",
  saveFailed: "Išsaugoti nepavyko. Bandykite dar kartą.",
  close: {
    title: "Uždaryti paskyrą",
    hint: "Žmogus visur atjungiamas ir nebegali prisijungti. Jo pokalbiai ir Botai lieka, kol paskyrą atidarysite iš naujo.",
    own: "Savo paskyros uždaryti negalite. Tai gali kitas savininkas.",
    reopen: "Atidaryti paskyrą iš naujo",
    reopenHint: "Žmogus prisijungs kaip anksčiau ir atgaus savo Botus bei pokalbius.",
    done: "Paskyra uždaryta: {{name}}.",
    undo: "Anuliuoti",
    reopened: "Paskyra vėl atidaryta: {{name}}.",
    failed: "Paskyros pakeisti nepavyko. Bandykite dar kartą.",
  },
};
