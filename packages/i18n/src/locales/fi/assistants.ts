import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Tekoälyavustajat",
  intro:
    "Muualla käyttämäsi tekoälyavustaja, kuten ChatGPT tai Claude, voi työskennellä Helpovissa puolestasi. Se voi tehdä kaiken, mitä sinäkin voit tehdä täällä.",
  loadFailed: "Avustajia ei voitu ladata.",
  address: {
    title: "Osoite avustajille",
    row: "Tämän Helpovin osoite",
    copy: "Kopioi osoite",
    copied: "Kopioitu",
    footer:
      "Anna se avustajalle, jota käytät itse. Avustaja kysyy sinulta täällä, ennen kuin voi tehdä mitään.",
    localOnly:
      "Tämä osoite toimii vain tällä tietokoneella olevassa avustajasovelluksessa. ChatGPT ja muut verkossa toimivat avustajat tarvitsevat https-osoitteen, joka tavoittaa tämän Helpovin ulkopuolelta.",
    setUp: "Määritä etäkäyttö",
    askOwner: "Omistaja määrittää sen kohdassa Asetukset > Etäkäyttö.",
  },
  steps: {
    title: "Näin yhdistät",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "Lisää ChatGPT:n asetuksissa mukautettu liitin, jota kutsutaan myös MCP-palvelimeksi. Liitä yllä oleva osoite ja valitse kirjautumistavaksi OAuth. ChatGPT avaa sitten tämän Helpovin, jossa kirjaudut sisään ja valitset ”Salli”.",
    othersTitle: "Claude, Cursor, Codex ja muut",
    others:
      "Lisää etä-MCP-palvelin yllä olevalla osoitteella. Avustaja avaa tämän Helpovin ja kysyy sinulta samalla tavalla.",
  },
  connected: {
    title: "Yhdistetyt avustajat",
    empty: "Ei vielä avustajia. Avustaja näkyy täällä, kun olet sallinut sen.",
    lastUsed: "Käytetty: {{time}}",
    neverUsed: "Ei vielä käytetty",
    where: "{{host}} · {{used}}",
    disconnect: "Katkaise yhteys",
    disconnectFailed: "Yhteyttä ei voitu katkaista. Yritä uudelleen.",
    footer: "Kun yhteys katkaistaan, avustaja pysähtyy heti. Se voi kysyä sinulta uudelleen.",
  },
  consent: {
    title: "Yhdistä avustaja",
    signInFirst: "Kirjaudu ensin sisään. Päätä sitten, saako avustaja työskennellä täällä sinuna.",
    body: "{{assistant}} pyytää lupaa työskennellä Helpovissa käyttäjänä {{name}}.",
    unnamed: "Avustaja",
    can: "Se voi tehdä kaiken, mitä sinäkin voit tehdä täällä: keskustella Bottiesi kanssa, antaa ja seurata tehtäviä, lukea tiedostoja ja muuttaa asetuksia.",
    returns:
      "Valinnan jälkeen palaat osoitteeseen {{host}}. Salli vain, jos aloitit tämän siellä itse.",
    returnsToApp:
      "Valinnan jälkeen palaat tällä tietokoneella olevaan sovellukseen. Salli vain, jos aloitit tämän siinä sovelluksessa itse.",
    undo: "Voit katkaista yhteyden milloin tahansa kohdassa Asetukset > Tekoälyavustajat.",
    allow: "Salli",
    deny: "Hylkää",
    working: "Yhdistetään…",
    left: "Valmis. Voit palata avustajaasi.",
    nothing:
      "Täällä ei ole mitään hyväksyttävää. Aloita avustajassasi. Se avaa tämän sivun, kun se tarvitsee sinua.",
    stale: "Tämä pyyntö ei enää toimi. Aloita uudelleen avustajassasi.",
    failed: "Palvelimeen ei saatu yhteyttä. Yritä uudelleen.",
  },
};
