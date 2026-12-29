import type { Translated } from "../../translation";

export const auth: Translated = {
  signIn: "Prijavi se",
  signOut: "Odjavi se",
  welcomeBack: "Dobro došli ponovno",
  signInHint:
    "Prvi put ste ovdje? Zatražite poveznicu s pozivnicom od osobe koja je postavila Helpovi.",
  ownerTitle: "Postavite Helpovi",
  ownerIntro: "Prvi ste ovdje. Možete upravljati ovim radnim prostorom i pozivati druge.",
  dataMissing:
    "Ako je ovaj Helpovi već imao tvrtku, stanite ovdje: njezini podaci nisu povezani s ovim poslužiteljem.",
  dataMissingCheck:
    "Tada ovdje nemojte izraditi račun. Ponovno povežite volumen ili mapu u kojoj je bila tvrtka na /opt/data i ponovno pokrenite Helpovi. Vaša se tvrtka vraća kakva je bila. Ako je ovo novi Helpovi, nastavite niže.",
  dataLost:
    "Ovaj poslužitelj ne čuva svoje podatke. Sve na njemu gubi se kad se poslužitelj ažurira ili zamijeni. Prije izrade računa povežite imenovani volumen ili mapu na /opt/data.",
  ownerCode: "Kod za postavljanje",
  ownerCodeHint: "Kod s kraja instalacije, a u spremniku HELPOVI_OWNER_CODE.",
  ownerCodeMissing: "Upišite kod za postavljanje",
  invitedTitle: "Pozvani ste",
  invitedIntro:
    "Izradite račun za rad s Botovima u ovom radnom prostoru. Njegovi vlasnici mogu čitati što im pišete.",
  createAccount: "Izradi račun",
  toSignIn: "Idi na prijavu",
  unreachable: "Helpovi trenutačno nije dostupan.",
  name: "Ime",
  email: "E-pošta",
  password: "Lozinka",
  submitting: "Samo trenutak…",
  invalidEmail: "Upišite ispravnu adresu e-pošte",
  shortName: "Upišite barem 2 znaka",
  shortPassword: "Upišite barem 8 znakova",
  signInWithPasskey: "Prijavi se pristupnim ključem",
  signInWithPassword: "Prijavi se lozinkom",
  orPassword: "Ili upotrijebite e-poštu i lozinku",
  passkeyWaiting: "Čeka se pristupni ključ…",
  createAccountWithPasskey: "Izradi račun s pristupnim ključem",
  createAccountWithPassword: "Izradi račun s lozinkom",
  usePasswordInstead: "Radije koristi lozinku",
  usePasskeyInstead: "Radije koristi pristupni ključ",
  code: {
    title: "Upišite svoj kod",
    body: "Otvorite svoju aplikaciju za autentifikaciju i upišite šest znamenki koje prikazuje za ovaj radni prostor.",
    label: "Kod od šest znamenki",
    backupTitle: "Upišite pričuvni kod",
    backupBody:
      "Upotrijebite jedan od kodova koje ste spremili kad ste uključili aplikaciju. Svaki vrijedi jednom.",
    backupLabel: "Pričuvni kod",
    useBackup: "Koristi pričuvni kod",
    useApp: "Koristi aplikaciju za autentifikaciju",
    trust: "Ne traži kod na ovom uređaju 30 dana",
    submit: "Nastavi",
    checking: "Provjeravanje…",
  },
  passkeyNotHere: "Pristupni ključevi ne rade na ovoj adresi pa ovaj račun koristi lozinku.",
};
