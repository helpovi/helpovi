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
      "Face totul în spațiul de lucru și lucrează cu toți Boții. Conversațiile private ale altora îi rămân închise.",
    memberHint: "Folosește Boții pe care îi dai și face ce activezi mai jos.",
    last: "Spațiul de lucru are nevoie de un proprietar, deci fă mai întâi proprietar pe altcineva.",
    made: "{{name}} are acum rolul de proprietar.",
    removed: "{{name}} are acum rolul de membru.",
    failed: "Nu s-a putut schimba. Încearcă din nou.",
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
