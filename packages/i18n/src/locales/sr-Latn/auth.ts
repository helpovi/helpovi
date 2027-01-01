import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Prijavi se",
  signOut: "Odjavi se",
  welcomeBack: "Dobro došli ponovo",
  signInHint: "Prvi put ste ovde? Zatražite link sa pozivnicom od vlasnika radnog prostora.",
  ownerTitle: "Podesite Helpovi",
  ownerIntro:
    "Vi ste prva osoba ovde. Možete da upravljate ovim radnim prostorom i da pozovete druge.",
  dataMissing:
    "Ako je u ovom Helpoviju već postojala firma, stanite ovde: njeni podaci nisu povezani sa ovim serverom.",
  dataMissingCheck:
    "U tom slučaju ne pravite nalog ovde. Ponovo povežite volumen ili folder u kom je bila firma na /opt/data i restartujte Helpovi. Firma se vraća kakva je bila. Ako je ovo novi Helpovi, nastavite niže.",
  dataLost:
    "Ovaj server ne čuva svoje podatke. Sve na njemu se gubi kad se server ažurira ili zameni. Povežite imenovani volumen ili folder na /opt/data pre nego što napravite nalog.",
  ownerCode: "Kôd za podešavanje",
  ownerCodeHint: "Kôd sa kraja instalacije, a u kontejneru HELPOVI_OWNER_CODE.",
  ownerCodeMissing: "Unesite kôd za podešavanje",
  invitedTitle: "Pozvani ste",
  invitedIntro:
    "Napravite nalog da biste radili sa Botovima u ovom radnom prostoru. Njegovi vlasnici mogu da čitaju ono što im pišete.",
  createAccount: "Napravi nalog",
  toSignIn: "Idi na prijavu",
  unreachable: "Helpovi trenutno nije dostupan.",
  name: "Ime",
  email: "Imejl",
  password: "Lozinka",
  submitting: "Šalje se…",
  invalidEmail: "Unesite ispravnu imejl adresu",
  shortName: "Unesite bar 2 znaka",
  shortPassword: "Unesite bar 8 znakova",
  signInWithPasskey: "Prijavi se pristupnim ključem",
  signInWithPassword: "Prijavi se lozinkom",
  orPassword: "Ili unesite imejl i lozinku",
  passkeyWaiting: "Čeka se vaš pristupni ključ…",
  createAccountWithPasskey: "Napravi nalog sa pristupnim ključem",
  createAccountWithPassword: "Napravi nalog sa lozinkom",
  usePasswordInstead: "Koristi lozinku",
  usePasskeyInstead: "Koristi pristupni ključ",
  code: {
    title: "Unesite kôd",
    body: "Otvorite aplikaciju za potvrdu identiteta i unesite šest cifara koje prikazuje za ovaj radni prostor.",
    label: "Šestocifreni kôd",
    backupTitle: "Unesite rezervni kôd",
    backupBody:
      "Upotrebite jedan od kodova koje ste sačuvali kad ste uključili aplikaciju. Svaki važi jednom.",
    backupLabel: "Rezervni kôd",
    useBackup: "Upotrebi rezervni kôd",
    useApp: "Upotrebi aplikaciju za potvrdu",
    trust: "Ne traži kôd na ovom uređaju 30 dana",
    submit: "Nastavi",
    checking: "Proverava se…",
  },
  passkeyNotHere: "Pristupni ključevi ne rade na ovoj adresi, pa se za ovaj nalog koristi lozinka.",
};
