export const assistants = {
  title: "Yapay zekâ asistanları",
  intro:
    "Başka yerde kullandığın bir yapay zekâ asistanı, örneğin ChatGPT ya da Claude, Helpovi’de senin adına çalışabilir. Burada senin yapabildiğin her şeyi yapabilir.",
  loadFailed: "Asistanlar yüklenemedi.",
  address: {
    title: "Asistanlar için adres",
    row: "Bu Helpovi’nin adresi",
    copy: "Adresi kopyala",
    copied: "Kopyalandı",
    footer:
      "Adresi yalnızca kendi kullandığın bir asistana ver. Asistan bir şey yapmadan önce burada sana sorar.",
    localOnly:
      "Bu adres yalnızca bu bilgisayardaki bir asistan uygulamasında çalışır. ChatGPT ve internetteki diğer asistanlar için bu Helpovi’ye dışarıdan ulaşan bir https adresi gerekir.",
    setUp: "Uzaktan erişimi kur",
    askOwner: "Bunu bir sahip Ayarlar, Uzaktan erişim bölümünden kurar.",
  },
  steps: {
    title: "Nasıl bağlanır",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "ChatGPT’nin ayarlarında özel bir bağlayıcı ekle. Buna MCP sunucusu da denir. Yukarıdaki adresi yapıştır ve giriş yöntemi olarak OAuth’u seç. ChatGPT bu Helpovi’yi açar. Burada giriş yapıp İzin ver’i seçersin.",
    othersTitle: "Claude, Cursor, Codex ve diğerleri",
    others:
      "Yukarıdaki adresle uzak bir MCP sunucusu ekle. Asistan bu Helpovi’yi açar ve sana aynı şekilde sorar.",
  },
  connected: {
    title: "Bağlı asistanlar",
    empty: "Henüz yok. İzin verdiğin asistan burada görünür.",
    lastUsed: "Son kullanım: {{time}}",
    neverUsed: "Henüz kullanılmadı",
    where: "{{host}} · {{used}}",
    disconnect: "Bağlantıyı kes",
    disconnectFailed: "Bağlantı kesilemedi. Tekrar dene.",
    footer: "Bağlantısı kesilen asistan hemen durur. Sana yeniden sorabilir.",
  },
  consent: {
    title: "Asistan bağla",
    signInFirst:
      "Önce giriş yap. Sonra asistanın burada senin adına çalışıp çalışmayacağına karar ver.",
    body: "{{assistant}}, Helpovi’de {{name}} olarak çalışmak istiyor.",
    unnamed: "Bir asistan",
    can: "Burada senin yapabildiğin her şeyi yapabilecek: Bot’larınla konuşmak, görev verip takip etmek, dosyaları okumak ve ayarları değiştirmek.",
    returns:
      "Seçiminden sonra {{host}} adresine dönersin. Yalnızca bu işlemi orada kendin başlattıysan izin ver.",
    returnsToApp:
      "Seçiminden sonra bu bilgisayardaki bir uygulamaya dönersin. Yalnızca bu işlemi o uygulamada kendin başlattıysan izin ver.",
    undo: "Bağlantıyı istediğin zaman Ayarlar, Yapay zekâ asistanları bölümünden kesebilirsin.",
    allow: "İzin ver",
    deny: "Reddet",
    working: "Bağlanıyor…",
    left: "Tamam. Asistanına dönebilirsin.",
    nothing:
      "Burada onaylanacak bir şey yok. Asistanında başla. Sana ihtiyacı olduğunda bu sayfayı o açar.",
    stale: "Bu istek artık geçerli değil. Asistanında yeniden başla.",
    failed: "Sunucuya ulaşılamadı. Tekrar dene.",
  },
};
