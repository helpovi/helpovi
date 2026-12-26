import type { Catalog } from "../en";

export const claims: Catalog["claims"] = {
  proven: "Doğrulandı",
  script: "Bir betik yaptı, servis doğrulamadı",
  unconfirmed: "Doğrulanmadı",
  title: {
    proven: "Kayıt yapıldığını gösteriyor",
    script: "Servis bunu doğrulamadı",
    unconfirmed: "Kayıtta görünmüyor",
  },
  explain: {
    proven: "{{name}} bu işlemleri yaptı ve hepsi başarılı oldu.",
    script:
      "{{name}} bir betik ya da web sayfası kullandı. Çalıştı, ama servisin kendisi yapıldığını söylemedi.",
    unconfirmed: "{{name}} bunun yapıldığını söylüyor, ama arkasında başarılı bir işlem yok.",
  },
  said: "{{name}} ne dedi",
  open: "{{site}} üzerinde aç",
  number: "Numara: {{number}}",
  check: "Kontrol et",
  ask: "Bunun gerçekten yapılıp yapılmadığına servisin kendisinden bak ve ne bulduğunu bana söyle. Emin olmadan yeniden yapma:\n\n{{words}}",
  nobodyChecked: "Bunu kimse kontrol etmedi.",
};
