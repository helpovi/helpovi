import type { Translated } from "../../translation";

export const errors: Translated = {
  signUpClosed:
    "Za novi račun treba pozivnica. Zatražite link od osobe koja je postavila Novogent.",
  invitationInvalid:
    "Ovaj link pozivnice ne radi. Provjerite jeste li ga kopirali cijelog ili zatražite novi.",
  invitationExpired: "Ova pozivnica je istekla. Zatražite novi link.",
  invitationUsed: "Ova pozivnica je već iskorištena. Zatražite novi link.",
  invitationRevoked: "Ova pozivnica je povučena. Zatražite novi link.",
  ownerCodeInvalid: "Ovaj kod za postavljanje nije tačan. Upotrijebite onaj s kraja instalacije.",
  invitationNotPending: "Ova pozivnica se više ne može povući.",
  accountClosed: "Vlasnik je zatvorio ovaj račun. Zamolite ga da ga ponovo otvori.",
  wrongCredentials: "E-mail adresa i lozinka se ne podudaraju.",
  emailTaken: "Račun s ovom e-mail adresom već postoji. Prijavite se na njega.",
  passwordTooShort: "Lozinka je prekratka.",
  passwordTooLong: "Lozinka je preduga.",
  wrongPassword: "Lozinka nije tačna.",
  passwordAlreadySet: "Ovaj račun već ima lozinku. Ponovo učitajte stranicu da je promijenite.",
  passkeyCancelled: "Prozor za pristupni ključ je zatvoren. Pokušajte ponovo kad budete spremni.",
  passkeyWrongAddress:
    "Pristupni ključevi rade na glavnoj adresi ovog radnog prostora. Otvorite Novogent tamo ili upišite lozinku.",
  passkeyExists: "Ovaj uređaj već ima pristupni ključ za ovaj račun.",
  passkeyNotRecognized:
    "Ovaj pristupni ključ više nije registriran ovdje. Prijavite se lozinkom pa dodajte novi.",
  passkeyUnsupported: "Ovaj uređaj ne može sačuvati pristupni ključ. Koristite lozinku.",
  signUpExpired: "Pravljenje računa je predugo trajalo pa je vrijeme isteklo. Počnite ispočetka.",
  sessionNotFresh: "Radi sigurnosti se ponovo prijavite prije nego što ovo promijenite.",
  wrongCode: "Taj kod nije tačan. Unesite onaj koji aplikacija sada prikazuje.",
  wrongBackupCode: "Taj rezervni kod nije tačan ili je već iskorišten.",
  codeExpired: "Unos koda je predugo trajao. Prijavite se ponovo.",
  codeTries: "Previše pogrešnih kodova. Prijavite se ponovo.",
  codeLocked: "Previše pogrešnih kodova. Sačekajte 15 minuta, pa pokušajte ponovo.",
  tooMany: "Previše pokušaja. Sačekajte trenutak, pa pokušajte ponovo.",
  forbidden: "Vaš račun ovo ne smije. Zamolite vlasnika.",
  unknown: "Došlo je do greške. Pokušajte ponovo.",
  page: "Ova stranica se nije otvorila.",
  pageUpdated: "Novogent je ažuriran. Učitavanje nove verzije…",
  pageRetry: "Ponovo učitaj",
  noPage: "Na ovoj adresi nema ničega.",
  noPageBody: "Link je možda star ili mu nedostaje jedan dio.",
  noPageAction: "Idi na Botove",
};
