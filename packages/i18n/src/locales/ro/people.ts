import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Persoane",
  intro: "Cine are un cont, ce Boți folosește fiecare persoană și ce altceva poate face.",
  introInviter:
    "Linkurile de invitație pe care le-ai creat. Fiecare permite unei persoane să creeze un cont.",
  forbidden:
    "Doar un proprietar sau cineva căruia un proprietar îi permite să invite persoane poate deschide asta.",
  loadError: "Nu s-au putut încărca persoanele.",
  list: "Conturi",
  closed: "Conturi închise",
  closedSince: "Închis pe {{date}}",
  you: "{{name}} (tu)",
  everything: "Proprietar · toți Boții și toate permisiunile",
  role: {
    label: "Rol",
    owner: "Proprietar",
    member: "Membru",
    ownerHint:
      "Face orice în spațiul de lucru și lucrează cu toți Boții. Poate citi și conversațiile tuturor, dar nu poate scrie în ele.",
    memberHint: "Folosește Boții pe care îi dai și face ce activezi mai jos.",
    last: "Spațiul de lucru are nevoie de un proprietar, deci fă mai întâi proprietar pe altcineva.",
    made: "{{name}} are acum rolul de proprietar.",
    removed: "{{name}} are acum rolul de membru.",
    failed: "Nu s-a putut schimba. Încearcă din nou.",
  },
  chats: {
    title: "Conversațiile tuturor",
    hint: "Citește ce scriu persoanele cu Boții și în grupuri",
    botRow: "Conversații cu persoane",
    personRow: "Citește conversațiile",
    intro:
      "Ce scrie fiecare cu Boții și în grupuri. Un proprietar poate citi aici, dar nu poate scrie.",
    search: "Caută după nume sau titlu",
    person: "Persoană",
    everyone: "Toți",
    bot: "Bot",
    everyBot: "Toți Boții",
    nobody: "Nicio persoană înregistrată",
    kind: {
      main: "Conversația principală",
      topic: "Subiect",
      shared: "Subiect comun",
      group: "Grup",
    },
    archived: "Arhivată",
    empty: "Nimeni nu a scris încă nimic.",
    noMatch: "Nicio conversație nu se potrivește. Încearcă alt nume sau alege toți.",
    failed:
      "Nu s-au putut încărca toate conversațiile. Lipsesc: {{names}}. Verifică computerul Botului și încearcă din nou.",
    groupsFailed: "Grupuri",
    more: "Afișează mai mult",
    messages: "Mesaje",
    readFailed:
      "Nu s-a putut încărca această conversație. Verifică dacă este pornit computerul Botului, apoi încearcă din nou.",
    gone: "Nu mai este aici",
    goneBody: "Această conversație a fost ștearsă.",
    refused: "Doar un proprietar citește conversațiile altora.",
    with: "Scrisă de {{names}}",
    withNobody: "Nicio persoană nu este înregistrată pentru această conversație",
    onlyRead: "Aici poți doar să citești.",
    routine: "Rutină",
  },
  permissions: {
    title: "În spațiul de lucru",
    makeBots: "Creare de Boți",
    files: "Folder de lucru",
    budget: "Buget",
    invite: "Invitare de persoane",
  },
  hints: {
    makeBots:
      "Boții lor rulează comenzi într-un container, dar pașii din browser rulează pe server. Activează doar pentru persoane cărora le încredințezi serverul.",
    files: "Deschide, modifică și șterge orice fișier cu care lucrează Boții.",
    budget:
      "Vede costurile și modifică bugetele spațiului de lucru și ale Boților pe care îi folosește.",
    invite: "Nu dă unei persoane noi mai mult decât are.",
  },
  switch: {
    makeBots: "{{name}} poate crea Boți",
    files: "{{name}} poate folosi folderul de lucru",
    budget: "{{name}} poate modifica bugetele",
    invite: "{{name}} poate invita persoane",
  },
  changedMeanwhile: "Cineva a schimbat asta între timp. Uită-te din nou, apoi modifică.",
  saveFailed: "Nu s-a putut salva. Încearcă din nou.",
  close: {
    title: "Închide contul",
    hint: "Persoana este deconectată peste tot și nu se poate conecta. Conversațiile și Boții rămân pentru când redeschizi contul.",
    own: "Nu îți poți închide propriul cont. O poate face alt proprietar.",
    reopen: "Redeschide contul",
    reopenHint: "Se conectează ca înainte și își primește înapoi Boții și conversațiile.",
    done: "Contul pentru {{name}} s-a închis.",
    undo: "Anulează",
    reopened: "Contul pentru {{name}} este din nou deschis.",
    failed: "Nu s-a putut modifica contul. Încearcă din nou.",
  },
};
