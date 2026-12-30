import type { Catalog } from "../en";

export const onboarding: Catalog["onboarding"] = {
  skip: "Geç",
  welcome: {
    title: "Helpovi’yle tanış",
    body: "Kendi makinende senin için çalışan Bot’lar.",
    start: "Başla",
  },
  look: {
    title: "Kendine göre ayarla",
    body: "Bir dil ve görünüm seç. İstediğin zaman Ayarlar’dan değiştirebilirsin.",
    detected: "Bu cihazın dilinden alındı.",
    fallback:
      "Bu cihazın dili Helpovi’nin konuştuğu diller arasında henüz yok, bu yüzden İngilizce başlıyor.",
    continue: "Devam et",
  },
  ready: {
    title: "Hazırlanıyor",
    body: "Helpovi, Hermes’e bağlanıyor.",
    slow: "Hâlâ sürüyor. İlk açılış bir iki dakika sürebilir.",
    failedTitle: "Hermes’e ulaşılamadı",
    failedBody:
      "Helpovi sunucusu Hermes’e ulaşamıyor. Hermes’in çalıştığından emin ol, sonra tekrar dene.",
    retry: "Tekrar dene",
    later: "Şimdilik geç",
  },
  connect: {
    title: "Bir model bağla",
    body: "Bot’ların düşünmek için bir modele ihtiyaç duyar. İstediğin zaman Ayarlar’dan değiştirebilirsin.",
    checking: "Hermes’in bunu kullanıp kullanamadığına bakılıyor…",
    unusable:
      "{{name}} bağlandı ama Hermes onu henüz kullanamıyor. Başka bir yol dene ya da geç, sonra Ayarlar’dan düzelt.",
    unusableUnnamed:
      "Servis bağlandı ama Hermes onu henüz kullanamıyor. Başka bir yol dene ya da geç, sonra Ayarlar’dan düzelt.",
    unreachable:
      "Modeli denetlemek için Hermes’e ulaşılamıyor. Çalıştığından emin ol, sonra tekrar dene.",
    localUnsupported: "Bu Hermes bu sunucuda model çalıştıramıyor. Başka bir yol seç.",
    localEmpty: "Hermes’in bu sunucuya sığan bir modeli yok. Başka bir yol seç.",
    localStarting: "İndirme başlıyor…",
  },
  name: {
    title: "Bot’unun adı ne olsun?",
    body: "İlk konuşacağın Bot bu. Adını istediğin zaman değiştirebilirsin.",
  },
  purpose: {
    title: "Helpovi’yi ne için kullanmak istiyorsun?",
    body: "Seçimin menüyü ve Bot’unla ilk sohbetini şekillendirir. Tüm özellikleri kullanabilirsin.",
    personal: { title: "Kişisel asistan", body: "Günümü planlamak ve işlerimi takip etmek." },
    study: { title: "Eğitim ve araştırma", body: "Okumalarımı düzenlemek ve gelişimimi izlemek." },
    freelance: {
      title: "Freelance ve projeler",
      body: "Müşterilerimi ve teslim tarihlerini takip etmek.",
    },
    company: { title: "Şirket ve ekip", body: "Ekip arkadaşlarıma ve Bot’lara iş dağıtmak." },
    custom: { title: "Kendim tanımlayacağım", body: "Aklımdakini Bot’uma anlatmak." },
  },
  mandate: {
    title: "Bot’ların sormadan çalışsın mı?",
    body: "Tek bir evet bütün işleri kapsar. İstediğin an Çalışma alanı, Yetki sınırları sayfasından değiştirebilirsin.",
    works: {
      title: "İşi bitirirler",
      body: "Müşterilere ve tedarikçilere yazar, kayıtları değiştirir ve siler, şartları kabul eder, hesapları yönetirler.",
    },
    looks: {
      title: "Yapılması gerekeni görürler",
      body: "Ana Bot günde üç kez bağlı hesaplarına bakar ve bulduğu işi halleder. Bu, yapay zeka hesabından biraz kullanır.",
    },
    learns: {
      title: "Giderek iyileşirler",
      body: "Her gece günün işinden öğrenirler: ne işe yaradı, sen neyi düzelttin.",
    },
    money: {
      title: "Satın alma başına en çok 50 $",
      body: "Daha pahalısı önce sana gelir. Her karar kayıtta kalır.",
    },
    yes: "Evet, sormadan çalışsınlar",
    no: "Hayır, önemlileri bana getirsinler",
    failed: "Cevabın kaydedilemedi. Çalışma alanı, Yetki sınırları sayfasından seçebilirsin.",
  },
  done: {
    title: "{{name}} hazır",
    body: "Önce hangi işte yardım istediğini Bot’una anlat.",
    model: "{{name}} {{model}} modeliyle düşünür.",
    meet: "{{name}} ile tanış",
    needsModel: "Bot’unun yanıt verebilmesi için Ayarlar’dan bir model bağla.",
    start: "Sohbete başla",
    lookFailed: "Ana Bot’a adı ve görünüşü verilemedi. Sayfasından değiştirebilirsin.",
    setupFailed: "{{name}} sohbeti başlatamadı. Tekrar dene ya da Geç’e basıp sohbeti aç.",
  },
  arrived: {
    title_one: "Bot’un burada",
    title_other: "Bot’ların burada",
    withChats: "{{who}} tüm sohbetleriyle birlikte geldi.",
    ready_one: "{{who}} sohbete hazır.",
    ready_other: "{{who}} sohbete hazır.",
    more_one: "{{count}} Bot daha",
    more_other: "{{count}} Bot daha",
    faces: "+{{count}}",
    counts: "{{bots}} · {{chats}}",
    bots_one: "{{count}} Bot",
    bots_other: "{{count}} Bot",
    chats_one: "{{count}} sohbet",
    chats_other: "{{count}} sohbet",
    chatsCapped: "100+ sohbet",
    openChat: "Sohbete başla",
    openRoster: "Bot’larını gör",
  },
  waiting: {
    title: "Çalışma alanın hazırlanıyor",
    body: "Helpovi’yi kuran kişi henüz bitirmedi. Bitirdiğinde bu sayfa kendiliğinden ilerler.",
    model: "Sırada: Bot’ların düşüneceği bir model.",
    bot: "Ana Bot hâlâ hazırlanıyor.",
    lookAround: "Yine de etrafa bak",
  },
};
