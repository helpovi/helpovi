import type { Translated } from "../../translation";

export const errors: Translated = {
  signUpClosed:
    "Za novi nalog je potrebna pozivnica. Zatražite link od osobe koja je podesila Novogent.",
  invitationInvalid:
    "Ovaj link pozivnice ne radi. Proverite da li ste ga celog kopirali ili zatražite novi.",
  invitationExpired: "Ova pozivnica je istekla. Zatražite novi link.",
  invitationUsed: "Ova pozivnica je već iskorišćena. Zatražite novi link.",
  invitationRevoked: "Ova pozivnica je povučena. Zatražite novi link.",
  ownerCodeInvalid:
    "Ovaj kôd za podešavanje nije ispravan. Unesite onaj koji je prikazan na kraju instalacije.",
  invitationNotPending: "Ova pozivnica više ne može da se povuče.",
  accountClosed: "Vlasnik je zatvorio ovaj nalog. Zamolite ga da ga ponovo otvori.",
  wrongCredentials: "Imejl adresa i lozinka se ne poklapaju.",
  emailTaken: "Nalog sa ovom imejl adresom već postoji. Prijavite se na njega.",
  passwordTooShort: "Ova lozinka je prekratka.",
  passwordTooLong: "Ova lozinka je predugačka.",
  wrongPassword: "Lozinka nije tačna.",
  passwordAlreadySet:
    "Ovaj nalog već ima lozinku. Da biste je promenili, ponovo učitajte stranicu.",
  passkeyCancelled: "Prozor za pristupni ključ je zatvoren. Pokušajte ponovo kad budete spremni.",
  passkeyWrongAddress:
    "Pristupni ključevi rade na glavnoj adresi ovog radnog prostora. Otvorite Novogent tamo ili koristite lozinku.",
  passkeyExists: "Na ovom uređaju već postoji pristupni ključ za ovaj nalog.",
  passkeyNotRecognized:
    "Ovaj pristupni ključ ovde više nije registrovan. Prijavite se lozinkom i dodajte novi.",
  passkeyUnsupported: "Ovaj uređaj ne može da sačuva pristupni ključ. Koristite lozinku.",
  signUpExpired: "Pravljenje naloga je predugo trajalo i zahtev je istekao. Počnite ponovo.",
  sessionNotFresh: "Radi bezbednosti se ponovo prijavite pre nego što ovo promenite.",
  wrongCode: "Taj kôd nije tačan. Unesite onaj koji aplikacija sada prikazuje.",
  wrongBackupCode: "Taj rezervni kôd nije tačan ili je već iskorišćen.",
  codeExpired: "Predugo je trajalo da se unese kôd. Prijavite se ponovo.",
  codeTries: "Previše pogrešnih kodova. Prijavite se ponovo.",
  codeLocked: "Previše pogrešnih kodova. Sačekajte 15 minuta, pa pokušajte ponovo.",
  tooMany: "Previše pokušaja. Sačekajte malo, pa pokušajte ponovo.",
  forbidden: "Vaš nalog to ne sme. Pitajte vlasnika.",
  unknown: "Došlo je do greške. Pokušajte ponovo.",
  page: "Ova stranica ne može da se otvori.",
  pageUpdated: "Novogent je ažuriran. Učitava se nova verzija…",
  pageRetry: "Ponovo učitaj",
  noPage: "Na ovoj adresi nema ničega.",
  noPageBody: "Link je možda zastareo ili mu nedostaje deo.",
  noPageAction: "Idi na Botove",
};
