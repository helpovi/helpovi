import type { Translated } from "../../translation";

export const mail: Translated = {
  title: "Netfang",
  open: "Netfang: {{name}}",
  none: "Ekkert enn",
  intro:
    "Áframsendu tölvupóst til Bottans {{name}}, skrifaðu fyrir ofan hvað þú vilt og svarið kemur í sama þræði, aðeins til þín. Verkið finnur þú líka hér í forritinu.",
  loadError: "Ekki tókst að sækja netfangið.",
  notSetUp: {
    title: "Ekkert netfang er komið fyrir: {{name}}",
    body: "Eigandi getur sett það upp með pósthólfi sem þú átt þegar.",
  },
  address: {
    copy: "Afrita netfangið",
    copied: "Afritað",
    contact: "Vista sem tengilið",
    looked: "Síðast athugað {{when}}",
    soon: "Pósthólfið er athugað innan mínútu.",
    behind: "Pósthólf: {{mailbox}}",
  },
  mine: {
    counts: "Póstur sem þú sendir frá þessum netföngum kemur vinnu af stað: {{addresses}}",
    none: "Enginn póstur frá þér kemur vinnu af stað enn. Staðfestu fyrst netfangið sem þú skrifar frá.",
    open: "Netföngin þín",
  },
  trouble: {
    signIn:
      "Pósthólfið tekur ekki lengur við lykilorðinu. Póstur bíður þar þar til þú slærð inn nýtt.",
    unreachable: "Ekki næst í pósthólfið núna. Póstur bíður þar.",
    channel:
      "Þessi Botti svarar nú pósti sem skilaboðaforrit. Slökktu á Tölvupósti þar eða fjarlægðu þetta netfang.",
    missing: "Innskráning pósthólfsins er horfin. Settu netfangið upp aftur.",
  },
  setUp: {
    title: "Nota pósthólf sem þú átt",
    change: "Skipta um pósthólf",
    note: "Taktu pósthólf sem tilheyrir þessum Botta, til dæmis nýtt hólf sem þú stofnaðir fyrir hann. {{name}} les aðeins nýjan póst sem er sendur á netfangið og lætur annað í friði.",
    mailbox: "Pósthólf",
    mailboxHint: "Netfangið sem þú skráir þig inn með",
    invalid: "Skrifaðu allt netfangið, til dæmis ada@fyrirtaeki.is.",
    password: "Lykilorð þess",
    passwordHint:
      "Gmail, iCloud, Yahoo og flestar þjónustur með tveggja þrepa innskráningu vilja hér forritslykilorð. Þú býrð það til í öryggisstillingum pósthólfsins.",
    imap: "Netþjónn fyrir innpóst (IMAP)",
    smtp: "Netþjónn fyrir útpóst (SMTP)",
    serverHint: "Tölvupóstþjónustan þín nefnir báða á hjálparsíðunum.",
    other: "Skrifað er á annað netfang",
    otherHint:
      "Aðeins þegar póstur á það netfang berst í þetta pósthólf, til dæmis áframsendingarnetfang á þínu eigin léni. Annars skaltu skilja reitinn eftir tóman.",
    submit: "Setja upp",
    working: "Skráir inn í pósthólfið. Þetta getur tekið mínútu.",
    done: "{{name}} er nú með netfang.",
    failed: "Ekki tókst að setja þetta upp. Reyndu aftur.",
  },
  refused: {
    signIn: "Pósthólfið samþykkti ekki þetta netfang og lykilorð.",
    unreachable: "Póstþjónninn svaraði ekki. Athugaðu nöfnin á netþjónunum tveimur.",
    channel:
      "Botti svarar þegar þessu pósthólfi sem skilaboðaforrit. Slökktu fyrst á Tölvupósti þar.",
    missing: "Ekki tókst að vista innskráninguna. Reyndu aftur.",
    receiver:
      "Þetta pósthólf sýnir ekki enn hver sendi póst í raun, svo falsari gæti falið Bottanum vinnu. Sendu minnst þrjá pósta í hólfið úr tveimur ólíkum póstþjónustum og reyndu svo aftur. Ef þetta breytist ekki skaltu nota pósthólf hjá annarri þjónustu.",
    taken: "Annar Botti fær þennan póst þegar. Veldu annað netfang.",
  },
  turnOff: {
    action: "Fjarlægja netfangið",
    title: "Fjarlægja netfangið?",
    body: "{{name}} les ekki lengur né svarar pósti og lykilorði pósthólfsins er eytt hér. Pósturinn verður áfram í pósthólfinu.",
    confirm: "Fjarlægja",
    done: "Netfangið var fjarlægt.",
    failed: "Ekki tókst að fjarlægja netfangið. Reyndu aftur.",
  },
  others: {
    title: "Póstur frá öðrum",
    note: "Þessi póstur kom engu af stað og enginn fékk svar. Hann er á listanum í 30 daga.",
    empty: "Enginn annar póstur barst.",
    loadError: "Ekki tókst að sækja hinn póstinn.",
    noSubject: "Ekkert efni",
    reason: {
      unknown: "Enginn hér hefur staðfest þetta netfang",
      automated: "Sent af vél, til dæmis sjálfvirkt fjarvistarsvar",
      unproven: "Ekki tókst að sannreyna sendandann",
      rights: "Þessi manneskja má ekki fela Bottanum vinnu",
      large: "Stærri en {{size}} MB",
      many_one: "Meira en {{count}} póstur frá sömu manneskju á einni klukkustund",
      many_other: "Fleiri en {{count}} póstar frá sömu manneskju á einni klukkustund",
    },
    add: "Bæta sendandanum við",
    addTitle: "Hver á þetta netfang?",
    addNote:
      "Tengill er sendur á {{address}}. Þegar viðkomandi opnar hann hér, með sinni innskráningu, kemur póstur þaðan vinnu af stað. Ekki er unnið með þennan póst, svo biddu um að hann verði sendur aftur.",
    person: "Manneskja",
    choose: "Veldu manneskju",
    send: "Senda tengilinn",
    sent: "Tengillinn er á leið til {{address}}.",
    delete: "Eyða",
    deleteLabel: "Eyða póstinum „{{subject}}“",
    deleted: "Fært í ruslið í pósthólfinu.",
    onlyHere: "Tekið af þessum lista. Pósturinn sjálfur er enn í pósthólfinu.",
    deleteFailed: "Ekki tókst að eyða póstinum. Reyndu aftur.",
  },
  my: {
    title: "Netföngin þín",
    row: "Póstur sem þú sendir Botta frá einhverju þeirra kemur vinnu af stað",
    intro:
      "Botti með netfang vinnur með það sem þú áframsendir honum. Hann telur póst vera frá þér aðeins þegar hann kemur frá netfangi sem þú hefur staðfest hér. Efnið helst þá í spjallinu þínu. Sendandi og efnislína eru geymd í 90 daga svo næsti póstur í sama þræði haldi áfram þar.",
    loadError: "Ekki tókst að sækja netföngin þín.",
    empty: "Þú hefur ekki staðfest neitt netfang enn.",
    confirmed: "Staðfest",
    waiting: "Bíður þess að þú opnir tengilinn",
    remove: "Fjarlægja",
    removeLabel: "Fjarlægja {{address}}",
    removed: "Póstur frá {{address}} kemur ekki lengur vinnu af stað.",
    removeFailed: "Ekki tókst að fjarlægja netfangið. Reyndu aftur.",
    label: "Bæta við netfangi",
    hint: "Þú færð tölvupóst með tengli sem gildir í einn sólarhring.",
    add: "Senda tengilinn",
    sent: "Tengillinn er á leið til {{address}}.",
    again: "Senda aftur",
    confirmTitle: "Staðfestu netfangið þitt",
    confirmBody:
      "Póstur frá netfanginu sem þessi tengill var sendur á mun koma vinnu af stað í þínu nafni. Staðfestu aðeins ef þú baðst um tengilinn eða eigandi sendi hann fyrir þig.",
    confirm: "Staðfesta",
    done: "Póstur frá {{address}} kemur nú vinnu af stað.",
    expired:
      "Þessi tengill er útrunninn, hefur þegar verið notaður eða var sendur á reikning annarrar manneskju. Biddu um nýjan hér fyrir neðan.",
    confirmFailed: "Ekki tókst að staðfesta netfangið. Reyndu aftur.",
  },
  link: {
    noMailbox:
      "Enginn Botti sem þú getur skrifað hefur netfang enn, svo ekkert getur sent tengilinn.",
    tooMany:
      "Netföngin eða tenglarnir eru orðin of mörg í bili. Reyndu aftur eftir klukkustund eða fjarlægðu eitt.",
    taken: "Þetta netfang er þegar staðfest fyrir reikning.",
    unsent: "Ekki tókst að senda póstinn. Athugaðu netfangið og reyndu aftur.",
    failed: "Ekki tókst að senda tengilinn. Reyndu aftur.",
  },
  notice: {
    list: "Póstur í þínu nafni",
    title: {
      unproven: "Póstur í þínu nafni barst og ekki tókst að sannreyna hann",
      unknown: "Póstur í þínu nafni kom engu af stað",
      automated: "Sjálfvirkur póstur í þínu nafni kom engu af stað",
      rights: "Þú getur ekki falið {{name}} vinnu í tölvupósti",
      large: "Pósturinn þinn var of stór fyrir {{name}}",
      many: "Þú sendir {{name}} marga pósta á einni klukkustund",
      read: "{{name}} gat ekki lesið póstinn þinn",
      work: "{{name}} lauk ekki vinnunni úr póstinum þínum",
      unsent: "Svar Bottans {{name}} við póstinum þínum barst ef til vill ekki",
    },
    body: {
      unproven:
        "Ekkert fór af stað og enginn fékk svar. Ef þú sendir póstinn skaltu setja netfang Bottans {{name}} í reitinn Til og senda hann aftur. Ef það var þar þegar gaf póstþjónustan þín enga sönnun þess að þetta hafi verið þú, svo skrifaðu frá öðru netfangi þínu. Ef þú sendir hann ekki notaði einhver netfangið þitt.",
      unknown: "Sendu hann aftur frá netfangi sem þú hefur staðfest.",
      automated:
        "Ekkert þarf að gera nema þú hafir skrifað þetta. Sendu það þá aftur sem nýjan póst.",
      rights: "Biddu eiganda um heimild til að fela þessum Botta vinnu og sendu póstinn svo aftur.",
      large:
        "Tekið er við pósti allt að {{size}} MB. Sendu hann með minni skrám eða bættu þeim við í spjallinu.",
      many_one:
        "Þessi fór yfir mörkin, {{count}} póst á klukkustund. Ekki var unnið með hann. Sendu hann aftur síðar.",
      many_other:
        "Þessi fór yfir mörkin, {{count}} pósta á klukkustund. Ekki var unnið með hann. Sendu hann aftur síðar.",
      read: "Pósturinn er ekki lengur í pósthólfinu eða ekki tókst að sannreyna sendandann aftur. Sendu hann einu sinni enn.",
      work: "Opnaðu spjallið til að sjá hve langt þetta komst eða sendu póstinn aftur.",
      unsent: "Svarið var ekki sent öðru sinni. Þú getur lesið það í spjallinu.",
    },
    line: "„{{subject}}“ til {{address}}, {{when}}",
    seen: "Í lagi",
    seenFailed: "Ekki tókst að fjarlægja þetta. Reyndu aftur.",
  },
  chat: {
    line: "Póstur frá {{name}}: {{subject}}",
    noSubject: "Póstur frá {{name}}",
    files: "Fylgiskjöl: {{files}}",
  },
  letter: {
    answer: "{{name}} svaraði þessu í Novogent. Allt samtalið: {{url}}",
    confirmSubject: "Staðfestu netfangið þitt fyrir Novogent",
    confirm:
      "Halló,\n\nef þú staðfestir {{address}} getur þú áframsent póst þaðan til Bottans {{name}} og fengið svarið hér.\n\nOpnaðu þennan tengil með þinni innskráningu í Novogent. Hann gildir í einn sólarhring:\n{{url}}\n\nEf þú veist ekki um hvað þetta snýst skaltu ekki gera neitt.",
  },
};
