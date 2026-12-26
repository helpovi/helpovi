import type { Translated } from "../../translation";

export const errors: Translated = {
  signUpClosed:
    "Jaunam kontam vajadzīgs uzaicinājums. Palūdziet saiti cilvēkam, kurš instalēja Novogent.",
  invitationInvalid:
    "Šī uzaicinājuma saite nedarbojas. Pārbaudiet, vai nokopējāt to visu, vai palūdziet jaunu.",
  invitationExpired: "Šī uzaicinājuma derīgums beidzies. Palūdziet jaunu saiti.",
  invitationUsed: "Šis uzaicinājums jau ir izmantots. Palūdziet jaunu saiti.",
  invitationRevoked: "Šis uzaicinājums ir atsaukts. Palūdziet jaunu saiti.",
  ownerCodeInvalid:
    "Šis iestatīšanas kods neder. Izmantojiet to, kas tika parādīts instalēšanas beigās.",
  invitationNotPending: "Šo uzaicinājumu vairs nevar atsaukt.",
  accountClosed: "Īpašnieks šo kontu slēdza. Lūdziet, lai to atver vēlreiz.",
  wrongCredentials: "E-pasta adrese vai parole nav pareiza.",
  emailTaken: "Konts ar šo e-pasta adresi jau ir. Pierakstieties tajā.",
  passwordTooShort: "Šī parole ir pārāk īsa.",
  passwordTooLong: "Šī parole ir pārāk gara.",
  wrongPassword: "Parole nav pareiza.",
  passwordAlreadySet: "Šim kontam jau ir parole. Lai to mainītu, ielādējiet lapu vēlreiz.",
  passkeyCancelled: "Piekļuves atslēgas logs tika aizvērts. Mēģiniet vēlreiz, kad vēlaties.",
  passkeyWrongAddress:
    "Piekļuves atslēgas darbojas šīs darbvietas galvenajā adresē. Atveriet Novogent tur vai izmantojiet paroli.",
  passkeyExists: "Šajā ierīcē jau ir šī konta piekļuves atslēga.",
  passkeyNotRecognized:
    "Šī piekļuves atslēga šeit vairs nav reģistrēta. Pierakstieties ar paroli un pievienojiet jaunu.",
  passkeyUnsupported: "Šajā ierīcē nevar saglabāt piekļuves atslēgu. Izmantojiet paroli.",
  signUpExpired: "Reģistrācija ieilga un vairs nav derīga. Sāciet no jauna.",
  sessionNotFresh: "Drošības labad pirms šīs izmaiņas pierakstieties vēlreiz.",
  wrongCode: "Šis kods nav pareizs. Ievadiet to, ko lietotne rāda tagad.",
  wrongBackupCode: "Šis rezerves kods nav pareizs vai jau ir izmantots.",
  codeExpired: "Koda ievade ieilga. Pierakstieties vēlreiz.",
  codeTries: "Par daudz nepareizu kodu. Pierakstieties vēlreiz.",
  codeLocked: "Par daudz nepareizu kodu. Pagaidiet 15 minūtes un mēģiniet vēlreiz.",
  tooMany: "Par daudz mēģinājumu. Brīdi pagaidiet un mēģiniet vēlreiz.",
  forbidden: "Ar šo kontu to nedrīkst darīt. Palūdziet īpašniekam.",
  unknown: "Radās kļūda. Mēģiniet vēlreiz.",
  page: "Šo lapu neizdevās atvērt.",
  pageUpdated: "Novogent ir atjaunināts. Ielādē jauno versiju…",
  pageRetry: "Ielādēt vēlreiz",
  noPage: "Šajā adresē nekā nav.",
  noPageBody: "Saite var būt novecojusi vai tai trūkst daļas.",
  noPageAction: "Pāriet pie Botiem",
};
