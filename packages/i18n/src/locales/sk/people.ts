import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Ľudia",
  intro: "Kto má účet, ktoré Boty každý používa a čo ešte smie robiť.",
  introInviter:
    "Odkazy s pozvánkou, ktoré ste vytvorili. Každý umožní jednému človeku vytvoriť účet.",
  forbidden: "Toto môže otvoriť len vlastník alebo ten, komu vlastník dovolí pozývať ľudí.",
  loadError: "Nepodarilo sa načítať ľudí.",
  list: "Účty",
  closed: "Zatvorené účty",
  closedSince: "Zatvorené: {{date}}",
  you: "{{name}} (vy)",
  everything: "Vlastník · všetky Boty a všetky oprávnenia",
  role: {
    label: "Rola",
    owner: "Vlastník",
    member: "Člen",
    ownerHint:
      "V pracovnom priestore robí všetko a pracuje so všetkými Botmi. Cudzie súkromné čety mu zostávajú zatvorené.",
    memberHint: "Používa Boty, ktoré mu dáte, a robí to, čo nižšie zapnete.",
    last: "Pracovný priestor potrebuje aspoň jedného vlastníka, preto najprv urobte vlastníkom niekoho iného.",
    made: "{{name}} je teraz vlastník.",
    removed: "{{name}} je teraz člen.",
    failed: "Nepodarilo sa to zmeniť. Skúste to znova.",
  },
  permissions: {
    title: "V pracovnom priestore",
    makeBots: "Vytváranie Botov",
    files: "Pracovný priečinok",
    budget: "Rozpočet",
    invite: "Pozývanie ľudí",
  },
  hints: {
    makeBots:
      "Ich Boty spúšťajú príkazy v kontajneri, ale kroky v prehliadači bežia priamo na serveri. Zapnite to len ľuďom, ktorým server zveríte.",
    files: "Otváranie, menenie a odstraňovanie všetkých súborov, s ktorými Boty pracujú.",
    budget: "Zobrazenie nákladov a zmena rozpočtov pracovného priestoru a Botov, ktorých používa.",
    invite: "Novému človeku dať najviac to, čo má sám.",
  },
  switch: {
    makeBots: "{{name}} smie vytvárať Boty",
    files: "{{name}} smie používať pracovný priečinok",
    budget: "{{name}} smie meniť rozpočty",
    invite: "{{name}} smie pozývať ľudí",
  },
  changedMeanwhile: "Medzitým to niekto zmenil. Pozrite sa znova a potom to zmeňte.",
  saveFailed: "Nepodarilo sa uložiť. Skúste to znova.",
  close: {
    title: "Zatvoriť účet",
    hint: "Odhlási sa všade a nemôže sa prihlásiť. Jeho čety a Boty zostávajú, kým účet znova neotvoríte.",
    own: "Vlastný účet zatvoriť nemôžete. Môže to urobiť iný vlastník.",
    reopen: "Znova otvoriť účet",
    reopenHint: "Prihlási sa ako predtým a dostane späť svoje Boty a čety.",
    done: "{{name}}: účet je zatvorený.",
    undo: "Vrátiť",
    reopened: "{{name}}: účet je znova otvorený.",
    failed: "Účet sa nepodarilo zmeniť. Skúste to znova.",
  },
};
