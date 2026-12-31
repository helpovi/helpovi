import type { Translated } from "../../translation";

export const security: Translated = {
  title: "Innskráning og öryggi",
  loadFailed: "Ekki tókst að sækja þetta. Reyndu aftur.",
  confirm: {
    title: "Staðfestu að þetta sért þú",
    body: "Til öryggis skaltu skrá þig aftur inn áður en þú heldur áfram.",
    passkey: "Staðfesta með aðgangslykli",
    password: "Lykilorð",
    submit: "Staðfesta með lykilorði",
    working: "Athugar…",
  },
  passkeys: {
    title: "Aðgangslyklar",
    footer:
      "Með aðgangslykli skráirðu þig inn með fingrafari, andliti eða PIN-númeri tækisins. Hann virkar á aðalveffangi vinnusvæðisins.",
    unnamed: "Aðgangslykill",
    added: "Bætt við {{date}}",
    empty: "Engir aðgangslyklar enn",
    add: "Bæta við aðgangslykli",
    adding: "Bíður eftir aðgangslyklinum…",
    remove: "Fjarlægja",
    lastWayIn:
      "Bættu við lykilorði eða öðrum aðgangslykli áður en þú fjarlægir eina aðgangslykilinn þinn.",
    notHere: "Aðgangslyklar virka ekki í þessum glugga eða á þessu veffangi.",
  },
  password: {
    title: "Lykilorð",
    footer: "Notaðu lykilorðið þar sem aðgangslyklar virka ekki, til dæmis í tölvuforritinu.",
    isSet: "Til staðar",
    none: "Ekkert",
    setUp: "Velja lykilorð til vara",
    change: "Breyta lykilorði",
    current: "Núverandi lykilorð",
    new: "Nýtt lykilorð",
    save: "Vista lykilorð",
    saving: "Vistar…",
    saved: "Lykilorð vistað.",
    changed:
      "Lykilorði breytt. Hin tækin þín hafa verið skráð út og gervigreindaraðstoðarmenn þínir aftengdir.",
    cancel: "Hætta við",
  },
  authenticator: {
    title: "Auðkenningarforrit",
    footer:
      "Á eftir lykilorðinu biður Helpovi um kóðann sem forrit í símanum sýnir. Aðgangslykill þarf engan kóða.",
    on: "Kveikt",
    off: "Slökkt",
    needsPassword: "Veldu fyrst lykilorð. Aðgangslykill þarf engan kóða.",
    turnOn: "Kveikja",
    turnOff: "Slökkva",
    newCodes: "Búa til nýja varakóða",
    password: "Lykilorðið þitt",
    continue: "Halda áfram",
    cancel: "Hætta við",
    codesTitle: "Geymdu varakóðana",
    codesBody:
      "Ef þú týnir símanum veitir hver þeirra eina innskráningu. Geymdu þá annars staðar en í símanum. Þeir eru ekki sýndir aftur.",
    codesReplace: "Eldri varakóðarnir virka ekki lengur.",
    copy: "Afrita",
    copied: "Afritað",
    download: "Sækja",
    share: "Vista eða deila",
    saved: "Ég hef geymt þá",
    fileName: "helpovi-varakodar",
    appTitle: "Bættu Helpovi við forritið þitt",
    appBody:
      "Skannaðu þetta með auðkenningarforritinu og sláðu svo inn sex tölustafina sem það sýnir.",
    appHere:
      "Bættu Helpovi við auðkenningarforritið í þessum síma og sláðu svo inn sex tölustafina sem það sýnir.",
    openApp: "Opna í forritinu",
    noApp:
      "Ekkert forrit í þessum síma tekur við lyklinum. Afritaðu hann og bættu honum við handvirkt.",
    key: "Eða sláðu inn þennan lykil",
    copyKey: "Afrita lykilinn",
    qr: "Uppsetningarkóði fyrir auðkenningarforrit",
    doneOn: "Kveikt er á auðkenningarforritinu.",
    doneOff: "Slökkt er á auðkenningarforritinu. Lykilorðið eitt skráir þig inn.",
    doneCodes: "Nýju varakóðarnir þínir eru tilbúnir.",
  },
  pairing: {
    title: "Símaforrit",
    body: "Skráðu þig inn í símanum án þess að slá inn veffang eða lykilorð.",
    show: "Sýna kóða",
    scan: "Skannaðu þennan kóða með símanum. Hann virkar einu sinni í fimm mínútur og skráir símann inn í þínu nafni. Sýndu hann engum öðrum.",
    done: "Síminn þinn er innskráður.",
    unreachable:
      "Sími nær ekki enn sambandi við þetta Helpovi því það svarar aðeins á eigin tölvu. Eigandinn getur breytt því undir Stillingar > Fjaraðgangur.",
    failed: "Ekki tókst að búa til kóðann. Athugaðu tenginguna og reyndu aftur.",
  },
  devices: {
    phoneApp: "Símaforrit Helpovi",
    title: "Tæki",
    footer:
      "Þegar þú skráir tæki út lýkur innskráningunni þar. Hægt er að skrá sig aftur inn á því. Ef þú skráir út á öllum öðrum tækjum aftengjast gervigreindaraðstoðarmenn þínir líka.",
    thisDevice: "Þetta tæki",
    lastActive: "Síðast í notkun: {{time}}",
    desktop: "Helpovi-tölvuforritið",
    unknown: "Óþekkt tæki",
    signOut: "Skrá út",
    signOutOthers: "Skrá út á öllum öðrum tækjum",
  },
};
