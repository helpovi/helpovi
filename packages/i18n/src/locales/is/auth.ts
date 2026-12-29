import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Skrá inn",
  signOut: "Skrá út",
  welcomeBack: "Gott að sjá þig aftur",
  signInHint: "Er þetta fyrsta skiptið þitt hér? Biddu þann sem setti Helpovi upp um boðstengil.",
  ownerTitle: "Setja Helpovi upp",
  ownerIntro: "Hér er enginn annar enn. Þú getur stjórnað vinnusvæðinu og boðið öðrum.",
  dataMissing:
    "Ef þetta Helpovi var þegar með fyrirtæki skaltu stoppa hér: gögn þess eru ekki tengd þessum netþjóni.",
  dataMissingCheck:
    "Ekki búa þá til reikning hér. Tengdu aftur gagnasvæðið eða möppuna sem geymdi fyrirtækið við /opt/data og endurræstu Helpovi. Fyrirtækið kemur til baka eins og það var. Ef þetta er nýtt Helpovi skaltu halda áfram hér fyrir neðan.",
  dataLost:
    "Þessi netþjónn geymir ekki gögnin sín. Allt á honum tapast þegar netþjónninn er uppfærður eða skipt um hann. Tengdu nefnt gagnasvæði eða möppu við /opt/data áður en þú býrð til reikninginn.",
  ownerCode: "Uppsetningarkóði",
  ownerCodeHint:
    "Kóðinn sem birtist í lok uppsetningar, eða HELPOVI_OWNER_CODE ef Helpovi er í gámi.",
  ownerCodeMissing: "Sláðu inn uppsetningarkóðann",
  invitedTitle: "Þér er boðið",
  invitedIntro:
    "Stofnaðu reikning til að vinna með Bottunum á þessu vinnusvæði. Eigendur þess geta lesið það sem þú skrifar með þeim.",
  createAccount: "Stofna reikning",
  toSignIn: "Fara í innskráningu",
  unreachable: "Ekkert samband við Helpovi núna.",
  name: "Nafn",
  email: "Netfang",
  password: "Lykilorð",
  submitting: "Augnablik…",
  invalidEmail: "Sláðu inn gilt netfang",
  shortName: "Notaðu að minnsta kosti 2 stafi",
  shortPassword: "Notaðu að minnsta kosti 8 stafi",
  signInWithPasskey: "Skrá inn með aðgangslykli",
  signInWithPassword: "Skrá inn með lykilorði",
  orPassword: "Eða notaðu netfang og lykilorð",
  passkeyWaiting: "Bíður eftir aðgangslyklinum…",
  createAccountWithPasskey: "Stofna reikning með aðgangslykli",
  createAccountWithPassword: "Stofna reikning með lykilorði",
  usePasswordInstead: "Nota frekar lykilorð",
  usePasskeyInstead: "Nota frekar aðgangslykil",
  code: {
    title: "Sláðu inn kóðann",
    body: "Opnaðu auðkenningarforritið og sláðu inn sex tölustafina sem það sýnir fyrir þetta vinnusvæði.",
    label: "Sex stafa kóði",
    backupTitle: "Sláðu inn varakóða",
    backupBody:
      "Notaðu einn af kóðunum sem þú vistaðir þegar þú kveiktir á forritinu. Hver þeirra virkar einu sinni.",
    backupLabel: "Varakóði",
    useBackup: "Nota varakóða",
    useApp: "Nota auðkenningarforritið",
    trust: "Ekki biðja um kóða á þessu tæki í 30 daga",
    submit: "Halda áfram",
    checking: "Athugar…",
  },
  passkeyNotHere:
    "Aðgangslyklar virka ekki á þessu veffangi og því notar þessi reikningur lykilorð.",
};
