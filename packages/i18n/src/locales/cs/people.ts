import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Lidé",
  intro: "Kdo má účet, které Boty každý používá a co dalšího smí.",
  introInviter: "Vaše pozvánkové odkazy. Každý dovolí jednomu člověku vytvořit účet.",
  forbidden: "Tohle může otevřít jen vlastník, nebo ten, komu vlastník dovolí zvát lidi.",
  loadError: "Lidi se nepodařilo načíst.",
  list: "Účty",
  closed: "Zrušené účty",
  closedSince: "Zrušeno {{date}}",
  you: "{{name}} (vy)",
  everything: "Vlastník · každý Bot a každé oprávnění",
  role: {
    label: "Role",
    owner: "Vlastník",
    member: "Člen",
    ownerHint:
      "Může v pracovním prostoru všechno a pracuje s každým Botem. Soukromé chaty ostatních mu zůstávají zavřené.",
    memberHint: "Používá Boty, které mu dáte, a dělá to, co zapnete níže.",
    last: "Pracovní prostor potřebuje aspoň jednoho vlastníka, proto nejdřív udělejte vlastníkem někoho jiného.",
    made: "{{name}} má teď roli vlastníka.",
    removed: "{{name}} má teď roli člena.",
    failed: "Nepodařilo se to změnit. Zkuste to znovu.",
  },
  permissions: {
    title: "V pracovním prostoru",
    makeBots: "Vytváření Botů",
    files: "Pracovní složka",
    budget: "Rozpočet",
    invite: "Zvaní lidí",
  },
  hints: {
    makeBots:
      "Jeho Boti spouštějí příkazy v kontejneru, ale kroky v prohlížeči běží přímo na serveru. Zapněte to jen lidem, kterým server svěříte.",
    files: "Otevírat, měnit a mazat všechny soubory, se kterými Boti pracují.",
    budget: "Vidět náklady a měnit rozpočty pracovního prostoru a Botů, které používá.",
    invite: "Novému člověku nedá víc, než má.",
  },
  switch: {
    makeBots: "{{name}} smí vytvářet Boty",
    files: "{{name}} smí používat pracovní složku",
    budget: "{{name}} smí měnit rozpočty",
    invite: "{{name}} smí zvát lidi",
  },
  changedMeanwhile: "Mezitím to někdo změnil. Podívejte se znovu a potom to změňte.",
  saveFailed: "Nepodařilo se to uložit. Zkuste to znovu.",
  close: {
    title: "Zrušit účet",
    hint: "Všude se odhlásí a nebude se moct přihlásit. Chaty a Boti zůstanou, dokud účet znovu neotevřete.",
    own: "Vlastní účet zrušit nemůžete. Může to udělat jiný vlastník.",
    reopen: "Znovu otevřít účet",
    reopenHint: "Přihlásí se jako dřív a dostane zpátky své Boty a chaty.",
    done: "Účet je zrušený: {{name}}.",
    undo: "Vrátit zpět",
    reopened: "Účet je znovu otevřený: {{name}}.",
    failed: "Účet se nepodařilo změnit. Zkuste to znovu.",
  },
};
