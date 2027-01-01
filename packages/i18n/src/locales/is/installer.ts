import type { Translated } from "../../translation";

export const installer: Translated = {
  common: {
    yes: "já",
    no: "nei",
    cancelled:
      "Stöðvað. Skrefin sem er lokið halda sér. Keyrðu skipunina aftur til að halda áfram.",
    needsAnswer:
      'Ekkert svar við "{{question}}". Keyrðu skipunina í skipanaglugga eða gefðu svarið sem valkost (helpovi help).',
  },
  companion: {
    title: "Tengja Hermes við vinnusvæði sem þegar er til",
    origin:
      "Sláðu inn HTTPS-veffang vinnusvæðisins. Á netþjóninum sjálfum geturðu notað http://127.0.0.1 með porti netþjónsins.",
    name: "Gefðu Hermes-uppsetningunni á þessari tölvu nafn. Notaðu sama nafn til að tengja hana aftur.",
    invalidName:
      "Notaðu 1 til 32 stafi: lágstafi frá a til z, tölustafi eða bandstrik. Byrjaðu á bókstaf eða tölustaf.",
    invalidOrigin: "Sláðu aðeins inn veffang vinnusvæðisins. Fjartenging krefst HTTPS.",
    secret: "Sláðu inn einnota pörunarkóðann úr Stillingar > Netþjónn í vinnusvæðinu þínu.",
    code: "Sláðu inn allan pörunarkóðann.",
    restore: "Endurheimta glataða Hermes-uppsetningu úr öryggisafriti vinnusvæðis á þessari tölvu?",
    renewCode:
      "Endurnýjaðu kóðann fyrir glötuðu uppsetninguna í Stillingar > Netþjónn og sláðu hann inn hér. Kóðinn segir til um vinnusvæðið.",
    backupFile: "Sláðu inn fulla slóð að .age-öryggisafriti eigandans á þessari tölvu.",
    invalidFile: "Sláðu inn fulla slóð að .age-skrá sem þegar er til.",
    installation:
      "Afritaðu auðkenni glötuðu uppsetningarinnar úr Stillingar > Netþjónn og sláðu það inn hér.",
    invalidInstallation: "Sláðu inn allt auðkenni uppsetningarinnar með bandstrikunum.",
    restoring: "Endurheimtir valda Hermes-uppsetningu",
    restoreFailed:
      "Ekki tókst að endurheimta þessa uppsetningu. Athugaðu öryggisafritið, vinnusvæðið og auðkenni uppsetningarinnar. Notaðu nýtt nafn ef þú vilt endurheimta aðra uppsetningu.",
    incomplete:
      "Í þessari möppu eru þegar gögn. Byrjaðu aftur með ónotuðu nafni til að endurheimta öryggisafritið.",
    retry:
      "Þessi uppsetning bíður pörunar. Opnaðu uppsetningarforritið, notaðu sama nafn og sama veffang vinnusvæðis og endurnýjaðu kóða uppsetningarinnar í Stillingar > Netþjónn.",
    foreign: "Þetta nafn tilheyrir öðru vinnusvæði. Veldu nýtt nafn.",
    busy: "Pörun eða viðhald er þegar í gangi á þessari Hermes-uppsetningu. Bíddu þar til því lýkur.",
    protected:
      "Í þessari möppu eru aðskildar Hermes-uppsetningar. Fjarlægðu Helpovi án þess að eyða gögnunum.",
    options:
      "Þú getur sinnt viðhaldi á þessari tengingu án þess að uppfæra Hermes eða eyða gögnum þess. Slepptu --hermes og --purge.",
    missing:
      "Engin pöruð uppsetning fannst með þessu nafni. Athugaðu nafnið eða paraðu Hermes aftur.",
    incompatible:
      "Þessi uppsetning þarf Hermes {{min}} eða nýrra ásamt gáttarbiðlara þess. Athugaðu hvaða útgáfa er á þessari tölvu.",
    working:
      "Ekki tókst að staðfesta að Bottarnir séu lausir. Athugaðu Hermes og bíddu þar til vinnu í gangi lýkur.",
    older: "Þessi pakki er eldri en uppsetta útgáfan. Notaðu rollback með sama nafni uppsetningar.",
    affected: "Þessi breyting nær til uppsetningarinnar {{name}}. Bottar: {{bots}}.",
    maintained: "{{name}} tengdist vinnusvæðinu aftur með Helpovi {{version}}.",
    removed:
      "Tengiþjónustan og uppsettar útgáfur voru fjarlægðar. Hermes-mappan, pörunin og vinnusvæðið eru óbreytt.",
    maintenanceFailed:
      "Viðhaldið mistókst. Athugaðu skrár uppsetningarinnar og tenginguna við vinnusvæðið áður en þú reynir aftur.",
    recovered: "Fyrri útgáfa var endurheimt. Keyrðu skipunina aftur til að reyna breytinguna á ný.",
    recoveryFailed:
      "Ekki tókst að ljúka endurheimtinni. Athugaðu Hermes og tenginguna við vinnusvæðið og keyrðu svo repair með sama nafni.",
    unavailable: "Þessi tölva getur ekki keyrt bakgrunnsþjónustu.",
    pairing: "Athugar vinnusvæðið og Hermes-uppsetninguna",
    failed:
      "Ekki tókst að staðfesta tenginguna. Athugaðu veffangið og fáðu nýjan kóða hjá eiganda vinnusvæðisins.",
    done: "Hermes er parað. Stöðu aðgangsathugana sérðu í Stillingar > Netþjónn.",
  },
  help: {
    companion: "Tengja aðskilda Hermes-uppsetningu við vinnusvæði sem þegar er til",
    usage: "Notkun: helpovi <command> [valkostir]",
    onboard: "Setja Helpovi upp á þessari tölvu eða keyra uppsetninguna aftur",
    doctor: "Athuga þessa tölvu, Hermes og uppsetninguna án þess að breyta neinu",
    repair: "Finna Hermes aftur og laga það sem hindrar samband við Helpovi",
    status: "Sýna uppsetninguna og hvort hún svarar",
    control: "Ræsa, stöðva eða endurræsa netþjóninn (og göngin)",
    logs: "Sýna úttak netþjónsins; -f fylgist áfram með því, --tunnel sýnir úttak ganganna",
    update:
      "Setja þessa útgáfu upp og endurræsa; uppfærir Hermes fyrst ef útgáfan þarf það eða með --hermes",
    updateCheck:
      "Prófa uppfærsluna á afriti af gögnunum og segja hvað hún myndi gera; útgáfan í gangi helst óbreytt",
    rollback:
      "Fara aftur í útgáfuna sem var uppsett á undan þessari; --data endurheimtir líka gögnin sem voru vistuð fyrir uppfærsluna",
    connect: "Breyta því hvernig fólk opnar Helpovi",
    quick: "Opna tímabundið, opinbert veffang án Cloudflare-reiknings, þar til ýtt er á Ctrl+C",
    serve: "Keyra netþjóninn í þessum skipanaglugga (þjónustan keyrir þetta)",
    uninstall: "Fjarlægja þjónusturnar og uppsettar útgáfur; --purge eyðir líka gögnunum",
    backup: "Taka núna öryggisafrit af allri uppsetningunni, eins og eftir tímaáætlun",
    restore: "Setja öryggisafrit í stað gagna þessarar uppsetningar; biður um endurheimtarlykilinn",
    options: "Valkostir:",
    home: "Mappa uppsetningarinnar (sjálfgefið ~/.helpovi)",
    lang: "Tungumál þessara skilaboða",
    yes: "Spyrja einskis og nota sjálfgefið svar við hverri spurningu",
    access: "Hvernig fólk opnar Helpovi, án þess að spyrja",
    memory: "Undirbúa Honcho fyrir minnið í Docker eða ekki, án þess að spyrja",
  },
  system: {
    title: "Þessi tölva",
    checking: "Athugar þessa tölvu",
    checked: "Tölvan athuguð",
    lowMemory:
      "Þessi tölva er með minna en 2 GB af vinnsluminni. Bottar gætu orðið hægir eða stöðvast.",
    lowDisk: "Minna en 5 GB eru laus á diskinum.",
    inContainer:
      "Þetta virðist vera gámur. Í gámi er einfaldara að nota Docker-mynd Helpovi (deploy/docker).",
  },
  node: {
    looking: "Leitar að Node til að keyra netþjón Helpovi",
    hermes: "Node {{version}} úr Hermes",
    system: "Node {{version}} á þessari tölvu ({{path}})",
    installing: "Biður Hermes að setja upp sitt eigið Node",
    installFailed: "Hermes gat ekki sett upp sitt eigið Node (kóði {{code}}).",
    missing:
      "Hvorki Hermes né þessi tölva er með Node {{min}} eða nýrra og Hermes gat ekki sett það upp.",
  },
  report: {
    os: "{{name}} ({{arch}})",
    memory: "Vinnsluminni: {{free}} GB laus af {{total}} GB",
    disk: "Diskur: {{free}} GB laus",
    service: "Bakgrunnsþjónustur: {{manager}}",
    serviceNone:
      "Enginn þjónustustjóri fyrir bakgrunnsþjónustur; Helpovi keyrir aðeins meðan skipanagluggi heldur því opnu",
    linger:
      "Þjónustur notandans {{user}} stöðvast við útskráningu. Keyrðu þetta einu sinni til að halda Helpovi gangandi: sudo loginctl enable-linger {{user}}",
    container: "Keyrir í gámi",
    root: "Keyrir sem root. Venjulegur notandareikningur er öruggari fyrir Botta.",
    tools: "Fannst: {{tools}}",
    hermesNone: "Ekkert Hermes á þessari tölvu",
    hermesWsl:
      "Hermes er uppsett innan í Linux á þessari tölvu (WSL): {{path}}. Helpovi þarf Hermes á Windows sjálfu. Til að færa fulltrúana yfir skaltu keyra hermes backup í Linux. Þegar Hermes er uppsett á Windows skaltu keyra hermes import þar með skránni sem varð til.",
    hermesBroken: "keyrir ekki: {{error}}",
    hermesMethod: "sett upp með {{method}} í {{dir}}",
    hermesOld: "eldra en {{min}}, elsta útgáfa Hermes sem Helpovi virkar með",
    hermesNoClient: "þetta Hermes er ekki með gáttarbiðlara fyrir Node; uppfærðu það",
    hermesDesktop: "Tölvuforrit Hermes er uppsett: {{path}}",
    hermesContainer: "Hermes-gámur er í gangi: {{name}}",
    homeMissing: "{{path}} er ekki til enn",
    home: "{{path}}",
    homeProfiles_one: "{{count}} prófíll: {{names}}",
    homeProfiles_other: "{{count}} prófílar: {{names}}",
    homeModel: "Líkan: {{model}} ({{provider}})",
    homeNoModel: "Ekkert líkan valið enn",
    homeGatewayUp: "Gáttin er í gangi (v{{version}})",
    homeGatewayDown: "Gáttin er ekki í gangi",
    homePluginOn: "Kveikt er á viðbót Helpovi ({{target}})",
    homePluginOff: "Viðbót Helpovi er tengd, en slökkt er á henni ({{target}})",
    homeBotMode: "Hér eru þegar Bottar frá Helpovi",
  },
  hermes: {
    title: "Hermes",
    looking: "Leitar að Hermes",
    shared:
      "Stöðvað því breyting á Hermes gæti truflað vinnu í þessum uppsetningum: {{names}}. Athugaðu hvaða uppsetningar deila Hermes áður en þú uppfærir það eða lagar.",
    unknown: "óþekkt uppsetning á þessari tölvu",
    found_one: "Fann {{count}} Hermes-uppsetningu",
    found_other: "Fann {{count}} Hermes-uppsetningar",
    oldQuestion: "Hermes {{version}} er eldra en {{min}}. Hvað á að gera?",
    update: "Uppfæra þetta Hermes",
    install: "Setja upp nýtt Hermes með opinbera uppsetningarforritinu",
    folder: "Það er í annarri möppu",
    folderQuestion: "Í hvaða möppu er Hermes?",
    folderEmpty:
      "Í þessari möppu er enginn Hermes. Veldu möppuna þar sem config.yaml skrá Hermes er.",
    folderTaken: "Þessi mappa tilheyrir Helpovi sem er uppsett á þessari tölvu. Veldu aðra möppu.",
    folderNoProgram:
      "Í þessari möppu eru fulltrúar Hermes en ekki forritið sem keyrir þá. Veldu aðra möppu. Til að halda þessum fulltrúum skaltu hætta við, byrja aftur, setja upp nýjan Hermes og nefna þessa möppu þegar spurt er hvar Bottarnir eiga að vera.",
    stop: "Hætta hér",
    stopHint: "Settu Hermes upp og keyrðu þetta svo aftur",
    missingQuestion: "Þessi tölva er ekki með Hermes sem Helpovi getur notað. Setja það upp núna?",
    namedBroken:
      "Hermes sem var valið fyrir Helpovi keyrir ekki ({{bin}}: {{problem}}). Engu var breytt. Lagaðu það eða veldu annað og keyrðu þetta svo aftur.",
    namedNoClient:
      "Hermes sem var valið fyrir Helpovi ({{bin}}) er ekki með gáttarbiðlara fyrir Helpovi. Engu var breytt. Uppfærðu það eða veldu annað og keyrðu þetta svo aftur.",
    stopped: "Stöðvað. Settu Hermes upp ({{url}}) og keyrðu svo helpovi onboard aftur.",
    stopped_app:
      "Stöðvað. Settu Hermes upp ({{url}}) og settu svo Helpovi aftur upp á þessari tölvu.",
    updating: "Uppfærir Hermes með uppfærsluforriti þess",
    updateFailed: "Uppfærslu Hermes lauk með kóðanum {{code}}.",
    installing: "Keyrir uppsetningarforrit Hermes ({{url}})",
    installFailed: "Uppsetningarforriti Hermes lauk með kóðanum {{code}}.",
    installerChanged:
      "Niðurhalaða uppsetningarforrit Hermes er ekki það sem Helpovi býst við ({{url}}). Ekkert var keyrt.",
    installerUnreachable:
      "Ekki tókst að sækja uppsetningarforrit Hermes ({{url}}). Ekkert var keyrt. Athugaðu nettengingu tölvunnar.",
    retry: "Reyna aftur",
    installed: "Hermes uppsett",
    notSettled:
      "Eftir uppsetningu og uppfærslu er enn ekkert Hermes sem Helpovi getur notað. Sjá helpovi doctor.",
    notSettled_app:
      "Eftir uppsetningu og uppfærslu er enn ekkert Hermes sem Helpovi getur notað. Veldu Helpovi á þessari tölvu > Athuga þessa tölvu í valmyndinni.",
    preparing: "Undirbýr Hermes fyrir vinnusvæðið",
    prepared: "Hermes er tilbúið",
  },
  home: {
    title: "Hermes-möppur",
    question: "Hvar eiga Bottar vinnusvæðisins að vera?",
    separate: "Í sinni eigin Hermes-möppu (mælt með)",
    separateHint: "{{path}}; þitt eigið Hermes helst óbreytt",
    existing: "Í þínu Hermes",
    existingHint_one: "{{path}}; {{count}} prófíll þar verður að Botta",
    existingHint_other: "{{path}}; {{count}} prófílar þar verða að Bottum",
    existingNew: "{{path}}, búin til núna",
    folder: "Í Hermes í annarri möppu",
    sharedGateway: "Gáttin í þínu Hermes er í gangi og Helpovi notar hana líka.",
  },
  workspace: {
    question: "Mappa fyrir skrár og vinnu Botta",
    absolute: "Gefðu upp fulla slóð sem byrjar á / eða á drifstaf í Windows.",
    inRepository:
      "{{repository}} er git-hugbúnaðarsafn. Bottar sem vinna þar inni myndu telja það hluta af sinni eigin vinnu.",
  },
  port: {
    invalid: "{{port}} er ekki portnúmer (frá 1 til 65535).",
    moved: "Port {{from}} er upptekið; Helpovi notar {{to}}.",
    busy: "Annað forrit notar port {{port}}.",
  },
  access: {
    question: "Hvernig á fólk að opna Helpovi?",
    addressUsed: "Annað vinnusvæði notar þetta veffang. Veldu annað.",
    invalidHostname: "Gefðu upp hýsilheiti eins og helpovi.example.com, án https://.",
    local: {
      label: "Aðeins þessi tölva",
      hint: "http://localhost; þú getur hvenær sem er bætt við aðgangi annars staðar frá í Stillingar > Fjaraðgangur eða með helpovi connect",
      hint_app:
        "http://localhost; þú getur hvenær sem er bætt við aðgangi annars staðar frá undir „Helpovi á þessari tölvu“ í valmyndinni",
    },
    lan: {
      label: "Staðarnet",
      hint: "Símar á sama neti opna {{address}}",
      none: "Þessi tölva er ekki með vistfang á staðarneti.",
      passkeys:
        "Vafrar leyfa aðgangslykla og tilkynningar aðeins yfir HTTPS eða á localhost. Skráðu þig inn með lykilorði á staðarneti.",
    },
    cloudflare: {
      label: "Cloudflare Tunnel (mælt með fyrir aðgang annars staðar frá)",
      hint: "Fast https-veffang á þínu léni án þess að opna port; þarf Cloudflare-reikning með léninu",
      hostname: "Veffang á léninu þínu",
      downloading: "Sækir cloudflared",
      downloaded: "cloudflared sótt",
      needsLogin:
        "Innskráning í Cloudflare þarf vafra. Keyrðu helpovi connect í skipanaglugga eða veldu leiðina með token (cloudflare-token).",
      loginNote:
        "Cloudflare-síða opnast í vafranum: skráðu þig inn, veldu lénið og samþykktu. Ef enginn vafri opnast skaltu opna tengilinn sem cloudflared birtir.",
      loginFailed: "Innskráningu í Cloudflare lauk ekki.",
      downloadFailed: "Ekki tókst að sækja cloudflared.",
      creating: "Setur upp göngin",
      tunnelFailed: "Ekki tókst að setja göngin upp.",
      routing: "Beinir veffanginu að göngunum",
      recordExists: "{{host}} vísar þegar annað. Beina veffanginu að þessum göngum í staðinn?",
      routeFailed: "Ekki tókst að búa til DNS-færsluna.",
    },
    cloudflareToken: {
      label: "Cloudflare Tunnel með token",
      hint: "Búðu göngin til á stjórnborði Cloudflare og límdu token inn hér; þarf engan vafra á þessari tölvu",
      steps:
        "1. Á stjórnborði Cloudflare: Zero Trust > Networks > Tunnels > Create a tunnel (Cloudflared).\n2. Bættu við public hostname og stilltu þjónustuna á {{service}}\n3. Afritaðu token úr uppsetningarskipuninni sem birtist þar (langi textinn á eftir --token).",
      token: "Token fyrir göngin",
      invalid: "Þetta lítur ekki út eins og token fyrir göng.",
    },
    tailscale: {
      label: "Tailscale (einkanet)",
      ready: "Tækin þín á tailnet opna https://{{name}}",
      stopped: "Tailscale er uppsett, en ekki tengt. Keyrðu fyrst tailscale up.",
      missing: "Tailscale er ekki uppsett (tailscale.com/download).",
      serving: "Kveikir á tailnet-veffanginu",
      serveFailed:
        "tailscale serve mistókst. Hugsanlega þarf að kveikja á HTTPS fyrir tailnet í stjórnborði Tailscale, og án sudo þarf Tailscale þetta einu sinni: sudo tailscale set --operator=$USER",
    },
    proxy: {
      address:
        "IP-tala proxy-tölvunnar (Helpovi treystir henni einni til að segja hver er að tengjast)",
      invalidAddress: "Gefðu upp IP-tölu, til dæmis 192.168.1.10.",
      label: "Mitt eigið lén og proxy-þjónn",
      hint: "Caddy, nginx, Traefik eða annar proxy-þjónn framan við þessa tölvu",
      url: "Veffangið sem fólk opnar",
      invalid: "Sláðu inn fullt veffang, til dæmis https://helpovi.example.com.",
      remote:
        "Keyrir proxy-þjónninn á annarri tölvu? Þá hlustar Helpovi á netinu, en ekki aðeins á þessari tölvu.",
      snippet: "Stillingar fyrir proxy-þjón (líka vistaðar í {{folder}})",
    },
  },
  app: {
    installing: "Setur Helpovi upp",
    installed: "Helpovi {{folder}} uppsett",
  },
  plugin: {
    enabling: "Kveikir á Hermes-viðbót Helpovi",
    enabled: "Kveikt á viðbótinni",
    keptFolder: "Viðbótarmappan helst óbreytt",
    keptFolderNote:
      "Hermes er þegar með sína eigin möppu, plugins/helpovi, og hún helst því óbreytt. Fjarlægðu hana og keyrðu þetta aftur til að nota viðbótina í þessari útgáfu.",
    reloading: "Hleður nýju viðbótinni í Hermes",
    reloaded_one: "Hermes keyrir nýju viðbótina fyrir {{count}} Botta",
    reloaded_other: "Hermes keyrir nýju viðbótina fyrir {{count}} Botta",
    noGateway: "Hermes-gáttin er ekki í gangi; hún hleður nýju viðbótinni þegar hún ræsist",
    notReloaded: "Hermes hélt fyrri viðbót",
    reloadFailed:
      "Hermes notar fyrri viðbót þar til gáttin er endurræst (hermes gateway restart). Bottar: {{bots}}.",
    reloadFailed_app:
      "Hermes notar fyrri viðbót þar til gáttin er endurræst, til dæmis þegar tölvan er endurræst. Bottar: {{bots}}.",
  },
  gateway: {
    installing: "Setur Hermes-gáttina upp sem þjónustu",
    installed: "Gáttarþjónusta Hermes er tilbúin",
    failed:
      "Ekki tókst að setja upp gáttarþjónustu Hermes; netþjónn Helpovi ræsir gáttina þegar hennar er þörf",
    stopping: "Stöðvar Hermes-gáttina fyrir Botta Helpovi",
    stopped: "Hermes-gáttin stöðvuð",
    notStopped: "Hermes-gáttin stöðvaðist ekki; Bottar hennar vinna áfram þar til hún hættir",
    checking: "Athugar samband Helpovi við Hermes",
    reachable: "Helpovi er í sambandi við Hermes",
    unreachable: "Helpovi nær ekki sambandi við Hermes",
    reasonTitle: "Svar frá Hermes",
    repairLater:
      "Bottarnir geta ekki svarað fyrr en Helpovi nær sambandi við Hermes. Þegar orsökin hér að ofan er leyst athugar helpovi repair tenginguna og lagar hana.",
    repairLater_app:
      "Bottarnir geta ekki svarað fyrr en Helpovi nær sambandi við Hermes. Þegar orsökin hér að ofan er leyst skaltu velja Helpovi á þessari tölvu > Laga tengingu við Hermes í valmyndinni.",
  },
  service: {
    installing: "Setur bakgrunnsþjónustuna upp",
    installed: "Þjónustan er tilbúin ({{manager}})",
    starting: "Ræsir Helpovi",
    started: "Helpovi ræst",
    unavailable:
      "Þessi tölva er ekki með þjónustustjóra fyrir bakgrunnsþjónustur; ræstu Helpovi handvirkt.",
    linger:
      "Þjónustur notandans {{user}} stöðvast við útskráningu. Keyrðu þetta einu sinni til að halda Helpovi gangandi: sudo loginctl enable-linger {{user}}",
    lingerOn: "Helpovi keyrir áfram eftir að þú skráir þig út",
    runYourself: "Ræstu Helpovi með",
  },
  health: {
    waiting: "Bíður eftir svari frá netþjóninum",
    up: "Netþjónninn svarar (v{{version}})",
    timeout: "Netþjónninn svaraði ekki innan 90 sekúndna",
    failed: "Helpovi ræstist ekki.",
    logsTitle: "Sjáðu ástæðuna með",
  },
  done: {
    title: "Helpovi er tilbúið",
    open: "Opnaðu {{url}}",
    addresses: "Það svarar líka hér:",
    ownerLink:
      "Stofnaðu eigandareikning vinnusvæðisins með þessum tengli; uppsetningarkóðinn er í honum:",
    ownerCode: "Uppsetningarkóði, ef þú slærð veffangið inn: {{code}}",
    model: "Næst biður forritið um reikning fyrir líkan og fyrsti Bottinn bíður í spjallinu sínu.",
    connectLater: "Til að opna Helpovi í síma eða annars staðar frá: helpovi connect",
    outro: "Lokið.",
  },
  onboard: {
    title: "Helpovi {{version}}",
    again:
      "Helpovi {{version}} er þegar uppsett í {{home}}. Þessi keyrsla heldur gögnum vinnusvæðisins og breytir aðeins því sem þú velur.",
    applying: "Setur upp",
    stopped: "Uppsetningin var stöðvuð.",
  },
  doctor: {
    title: "Athugun á Helpovi",
    noInstall: "Helpovi er ekki uppsett í {{home}} enn (helpovi onboard).",
    noInstall_app: "Helpovi er ekki uppsett í {{home}} enn.",
    done: "Athugun lokið; engu var breytt.",
  },
  status: {
    title: "Uppsetning",
    version: "Útgáfa {{version}} ({{root}})",
    address: "Veffang: {{url}}",
    access: "Aðgangsleið: {{kind}}",
    workspace: "Vinnumappa: {{path}}",
    hermes: "Hermes: {{bin}}, mappa: {{home}}",
    server: "Þjónusta netþjónsins: {{state}}",
    tunnel: "Þjónusta ganganna: {{state}}",
    noService: "Engin bakgrunnsþjónusta; ræst handvirkt",
    up: "Svarar (v{{version}})",
    down: "Svarar ekki",
    ownerLink: "Skráning eiganda (þar til fyrsti reikningurinn er stofnaður): {{link}}",
    memory: "Minni (Honcho): {{url}}, {{state}}",
    memoryUp: "í gangi",
    memoryDown: "stöðvað",
    memoryUnknown: "Docker svarar ekki",
    kinds: {
      local: "aðeins þessi tölva",
      lan: "staðarnet",
      cloudflare: "Cloudflare Tunnel",
      "cloudflare-token": "Cloudflare Tunnel með token",
      tailscale: "Tailscale",
      proxy: "eigið lén og proxy-þjónn",
    },
  },
  manage: {
    notInstalled: "Helpovi er ekki uppsett í {{home}} (helpovi onboard).",
    notInstalled_app: "Helpovi er ekki uppsett í {{home}}.",
    noService: "Þessi uppsetning er ekki með bakgrunnsþjónustu; keyrðu hana með helpovi serve.",
    noService_app:
      "Þessi uppsetning keyrir án bakgrunnsþjónustu og því getur forritið hvorki ræst hana né stöðvað.",
    started: "Ræst",
    stopped: "Stöðvað",
    restarted: "Endurræst",
    restartYourself: "Endurræstu helpovi serve sem er í gangi til að nota nýju útgáfuna.",
    restartYourself_app: "Endurræstu Helpovi þar sem það keyrir til að nota nýju útgáfuna.",
  },
  memory: {
    ask: "Setja upp minni á þessari tölvu? Helpovi sækir núna minnisþjónustuna Honcho í Docker og ræsir hana þegar þú velur líkön fyrir minnið í forritinu.",
    preparing: "Sækir Honcho fyrir minnið (tekur nokkrar mínútur í fyrsta sinn)",
    prepared: "Honcho fyrir minnið sótt",
    turnOn:
      "Til að kveikja á minni velurðu líkön fyrir það í forritinu undir Stillingar > Minni og svo „Setja upp minni“.",
    elsewhere:
      "Minnið keyrir á Honcho. Helpovi setur það sjálft upp á Linux og macOS. Hér þarftu að keyra þitt eigið Honcho og tengja það í forritinu undir Stillingar > Minni.",
    docker: {
      missing:
        "Minnið keyrir á Honcho í Docker, sem þessi tölva er ekki með. Settu upp Docker með Compose og settu svo upp minnið í forritinu undir Stillingar > Minni.",
      stopped:
        "Minnið keyrir á Honcho í Docker, sem er ekki í gangi. Ræstu Docker og settu svo upp minnið í forritinu undir Stillingar > Minni.",
      denied:
        "Minnið keyrir á Honcho í Docker, sem hafnar þessum notanda. Bættu notandanum við hópinn docker og settu svo upp minnið í forritinu undir Stillingar > Minni.",
    },
    problems: {
      unsupported: "Helpovi getur aðeins sett minnisþjónustuna Honcho upp sjálft á Linux og macOS.",
      noDocker: "Docker með Compose vantar.",
      dockerStopped: "Docker er ekki í gangi.",
      dockerDenied: "Docker hafnar þessum notanda.",
      portsBusy: "Annað forrit notar portin sem Honcho þarf fyrir minnið.",
      download:
        "Ekki tókst að sækja Honcho fyrir minnið. Reyndu aftur í forritinu undir Stillingar > Minni.",
      start: "Honcho fyrir minnið ræstist ekki.",
      timeout: "Honcho fyrir minnið svaraði ekki í tæka tíð.",
      database: "Ekki tókst að lesa eða skrifa í gagnagrunn minnisins.",
    },
    failed:
      "Ekki tókst að undirbúa Honcho fyrir minnið. Reyndu aftur í forritinu undir Stillingar > Minni.",
    updating: "Uppfærir Honcho fyrir minnið",
    updated: "Nýjasta útgáfa Honcho er uppsett fyrir minnið",
    updateFailed: "Honcho fyrir minnið var ekki uppfært",
    updateFailedNote:
      "Honcho fyrir minnið keyrir áfram á fyrri útgáfu. Athugaðu hvort Docker sé í gangi og uppfærðu svo aftur.",
  },
  update: {
    title: "Uppfærir Helpovi",
    done: "Uppfært.",
    same: "Nákvæmlega þessi útgáfa af Helpovi, {{version}}, er þegar í gangi.",
    older:
      "Þessi pakki er útgáfa {{version}}, eldri en sú uppsetta, {{installed}}. Farðu aftur í fyrri útgáfu með helpovi rollback.",
    older_app:
      "Þetta forrit er með útgáfu {{version}}, eldri en þá uppsettu, {{installed}}. Til að fara aftur í fyrri útgáfu velurðu Helpovi á þessari tölvu > Fara aftur í fyrri útgáfu í valmyndinni.",
    busy: "Verið er að taka öryggisafrit eða endurheimta. Uppfærðu þegar því lýkur.",
    checkTitle: "Prófar uppfærsluna í Helpovi {{version}}",
    checkInstalled: "Pakkar nýju útgáfunnar setjast upp án vandræða",
    checkBefore: "Áður en þú uppfærir",
    checkOneWay:
      "Þessi uppfærsla gefur Bottum ný auðkenni og helpovi rollback getur ekki afturkallað hana þegar hún hefur tekist. Taktu fyrst afrit af diski tölvunnar.",
    checkHermes:
      "Uppfærslan færir Hermes líka í nýjustu útgáfu og ekki er hægt að taka það til baka.",
    checkUntried:
      "Prófunin nær ekki til ræsingar nýju útgáfunnar. Ef hún ræsist ekki setur uppfærslan þessa útgáfu aftur á sinn stað.",
    checkDone:
      "Uppfærslan stóðst prófun á afriti af gögnunum þínum. Ekkert breyttist: Helpovi {{version}} var í gangi allan tímann. Keyrðu helpovi update til að setja hana upp.",
    checkFailed:
      "Uppfærslan myndi stöðvast hér. Ekkert breyttist: Helpovi {{version}} var í gangi allan tímann.",
    diskFilled:
      "Diskurinn fylltist meðan verið var að vista gagnagrunn minnisins. Losaðu um pláss og uppfærðu svo aftur.",
    noRoom: "Uppfærslan þarf {{needed}} af lausu plássi á þessum diski, en þar eru {{free}}.",
    hermesNeeded:
      "Þessi útgáfa þarf Hermes {{min}} eða nýrra, en {{version}} er uppsett. Hermes verður uppfært þegar búið er að prófa nýju útgáfuna á afriti af gögnunum þínum.",
    hermesOld:
      "Hermes er enn í útgáfu {{version}}, en þessi útgáfa af Helpovi þarf {{min}} eða nýrri. Helpovi var ekki breytt. Uppfærðu Hermes og uppfærðu svo Helpovi aftur.",
    hermesUntested:
      "Þessi útgáfa af Helpovi hefur ekki verið prófuð með Hermes {{version}} enn; nýjasta prófaða útgáfan er {{tested}}. Í Stillingar > Netþjónn sérðu hvort þetta hefur áhrif á einhvern hluta Helpovi.",
    stopping: "Stöðvar netþjóninn",
    stopped: "Netþjónn stöðvaður",
    saving: "Vistar gagnagrunninn eins og hann er",
    saved: "Gagnagrunnur vistaður í {{file}}",
    savingMemory: "Vistar gagnagrunn minnisins",
    memorySaved: "Gagnagrunnur minnisins vistaður í {{file}}",
    memoryNotSaved:
      "Ekki tókst að vista gagnagrunn minnisins og því heldur minnið núverandi útgáfu í þetta sinn.",
    memoryKept: "Minnið heldur núverandi útgáfu því ekki tókst að vista gagnagrunn þess fyrst.",
    trying: "Prófar gagnagrunnsbreytingar nýju útgáfunnar á afriti",
    tried_one: "{{count}} gagnagrunnsbreyting gengur upp",
    tried_other: "{{count}} gagnagrunnsbreytingar ganga upp",
    noChanges: "Þessi útgáfa breytir engu í gagnagrunninum",
    transferring: "Staðfestir auðkenni Botta og gögn vinnusvæðisins",
    transferred: "Gögn vinnusvæðisins og tengingar Botta staðfest",
    incompatible: "Þessi útgáfa getur ekki opnað öll vinnusvæðin. Veldu útgáfu sem styður þau.",
    protected:
      "Þessi uppsetning geymir fleiri vinnusvæði. Fjarlægðu hana án þess að eyða gögnum þeirra.",
    savedTransfer:
      "Eldri gagnagrunnur fyrir þessa útgáfu er þegar til. Endurheimtarskrár hans voru varðveittar.",
    uncertain:
      "Ekki tókst að staðfesta sum gögnin. Notaðu upprunalegu Hermes-uppsetninguna, sögu Bottanna og vinnumöppuna.",
    unverified: {
      home: "{{subject}} er ekki það sem þessi uppsetning var sett upp með. Settu upprunalegu Hermes-möppuna, tengil viðbótarinnar og vinnumöppuna aftur á sinn stað og uppfærðu svo aftur.",
      renamed:
        "Bottinn {{subject}} hét áður öðru nafni og því er ekki hægt að greina eldri gögn hans frá gögnum annars Botta.",
      older:
        "{{subject}} er eldra en Bottinn með því nafni og gæti því tilheyrt fyrri Botta. Afrituð eða endurheimt Hermes-mappa virðist líka nýrri en gögnin í henni.",
      history:
        "Aðgerðirnar sem eru skráðar á Bottann {{subject}} eru í sögu annars Botta og gætu því tilheyrt honum.",
      folder: "{{subject}} er tengill. Settu möppuna sjálfa þar í staðinn og uppfærðu svo aftur.",
      database: "Engin útgefin útgáfa skrifaði þennan gagnagrunn ({{subject}}).",
      record: "Ekki tókst að lesa þessa færslu: {{subject}}.",
      changed: "{{subject}} breyttist meðan á uppfærslunni stóð. Uppfærðu aftur.",
    },
    deletedBots: "Gögn og skrár eyddra Botta voru geymd undir þeirra eigin auðkenni: {{names}}.",
    severalPeople:
      "Nú á hver og einn sín eigin samtöl. Fyrsti eigandinn heldur samtölunum sem þegar eru til og allir aðrir reikningar mega spjalla við alla Botta og fela þeim verkefni. Breyttu þessu í Stillingar > Fólk.",
    unclaimed_one:
      "Ekki sést hver setti upp {{count}} rútínu eða kort. Slíkt atriði getur aðeins lesið gögn í bili. Opnaðu það og vistaðu til að það vinni í þínu nafni.",
    unclaimed_other:
      "Ekki sést hver setti upp {{count}} rútínur og kort. Slík atriði geta aðeins lesið gögn í bili. Opnaðu hvert þeirra og vistaðu til að það vinni í þínu nafni.",
    trialFailed: "Gagnagrunnsbreytingar nýju útgáfunnar mistókust á afritinu",
    stoppedBy: "Það sem stöðvaði uppfærsluna",
    unchanged: "Ekkert breyttist: Helpovi {{version}} er aftur í gangi með óbreytt gögn.",
    stillDown:
      "Ekkert breyttist, en Helpovi {{version}} svaraði ekki eftir endurræsingu. Sjáðu ástæðuna með helpovi logs.",
    stillDown_app:
      "Ekkert breyttist, en Helpovi {{version}} svaraði ekki eftir endurræsingu. Ástæðan sést undir Helpovi á þessari tölvu > Úttak netþjóns í valmyndinni.",
    waiting: "Bíður eftir svari frá Helpovi {{version}}",
    noAnswer: "Helpovi {{version}} svaraði ekki",
    didNotStart: "Helpovi {{version}} ræstist ekki.",
    serverOutput: "Síðasta úttak netþjónsins:",
    reverting: "Fer aftur í {{version}} með gagnagrunninn eins og hann var fyrir uppfærsluna",
    reverted:
      "Helpovi {{version}} er aftur í gangi með gögnin eins og þau voru fyrir uppfærsluna. Uppfærslan tók ekki gildi.",
    revertFailed:
      "Helpovi {{version}} ræstist ekki heldur. Gagnagrunnurinn eins og hann var fyrir uppfærsluna er í {{file}}. Sjáðu ástæðuna með helpovi logs.",
    revertFailed_app:
      "Helpovi {{version}} ræstist ekki heldur. Gagnagrunnurinn eins og hann var fyrir uppfærsluna er í {{file}}. Ástæðan sést undir Helpovi á þessari tölvu > Úttak netþjóns í valmyndinni.",
    cannotRevert: "Engin fyrri útgáfa er til að fara aftur í. Sjáðu ástæðuna með helpovi logs.",
    cannotRevert_app:
      "Engin fyrri útgáfa er til að fara aftur í. Ástæðan sést undir Helpovi á þessari tölvu > Úttak netþjóns í valmyndinni.",
  },
  connect: {
    title: "Hvernig fólk opnar Helpovi",
    address: "Nýja veffangið",
    done: "Fólk opnar nú Helpovi á {{url}}.",
  },
  quick: {
    starting: "Opnar tímabundið veffang",
    ready: "Tímabundið veffang (þar til ýtt er á Ctrl+C)",
    temporary:
      "Allir sem hafa þetta veffang komast á innskráningarsíðuna. Það breytist við hverja keyrslu; notaðu helpovi connect til að fá fast veffang.",
    closed: "Tímabundna veffanginu hefur verið lokað.",
  },
  backup: {
    title: "Tekur öryggisafrit af Helpovi",
    off: "Öryggisafritin eru ekki með endurheimtarlykil enn. Kveiktu á þeim í forritinu undir Stillingar > Öryggisafrit; lykillinn birtist aðeins einu sinni.",
    steps: {
      hermes:
        "Tekur öryggisafrit af Hermes: öllum Bottum, samtölum þeirra, minni, færni, rútínum og innskráningum",
      database: "Tekur öryggisafrit af gagnagrunni og leynilyklum Helpovi",
      memory: "Tekur öryggisafrit af gagnagrunni minnisins",
      archive: "Dulkóðar öryggisafritið með endurheimtarlyklinum, vinnumappan meðtalin",
      folder: "Afritar það í öryggisafritamöppuna",
      s3: "Hleður því upp í geymsluna",
    },
    problems: {
      off: "Öryggisafritin eru ekki með endurheimtarlykil enn.",
      notInstalled: "Helpovi er ekki uppsett hér.",
      busy: "Önnur öryggisafritun eða endurheimt er í gangi.",
      changed:
        "Bottar voru að vinna meðan öryggisafritið var tekið. Reyndu aftur þegar þeir eru búnir.",
      hermes: "Hermes gat ekki tekið öryggisafrit af sér.",
      database: "Ekki tókst að lesa gagnagrunn Helpovi.",
      archive: "Ekki tókst að skrifa öryggisafritið. Athugaðu laust pláss á diskinum.",
    },
    done: "Öryggisafrit tekið: {{file}} ({{size}})",
    missingMachines:
      "Í þetta öryggisafrit vantar gögn úr einni eða fleiri Hermes-uppsetningum. Athugaðu tengingar þeirra í Stillingar > Netþjónn og taktu nýtt öryggisafrit.",
    missingMemory: "Gagnagrunnur minnisins er ekki í þessu öryggisafriti: Honcho var ekki í gangi.",
    missingHermesFiles:
      "Hermes sleppti nokkrum skrám úr sínum hluta; afgangurinn er í öryggisafritinu.",
    missingMemoryElsewhere:
      "Gagnagrunnur minnisins er ekki í þessu afriti: þjónusta þess keyrir sér utan Helpovi. Taktu afrit af honum þar sem hann keyrir.",
    otherUser:
      "Þessa skipun þarf að keyra sem notandinn sem Helpovi keyrir undir, annars skilur hún eftir skrár sem Helpovi getur ekki lesið. Í gámi skaltu bæta við --user hermes strax á eftir docker exec eða docker compose exec.",
    folderFailed: "Ekki tókst að afrita í öryggisafritamöppuna.",
    s3Failed: "Ekki tókst að hlaða upp í geymsluna.",
  },
  restore: {
    title: "Endurheimtir öryggisafrit",
    noFile: "Engin skrá er á slóðinni {{file}}.",
    askKey: "Endurheimtarlykill öryggisafritsins",
    notAKey: "Endurheimtarlykill byrjar á AGE-SECRET-KEY-PQ-1.",
    fetching: "Sækir öryggisafritið úr geymslunni",
    opening: "Opnar öryggisafritið",
    opened: "Öryggisafrit opnað, tekið {{date}}",
    wrongKey: "Þessi endurheimtarlykill opnar ekki öryggisafritið.",
    notABackup: "Þessi skrá er ekki öryggisafrit úr Helpovi eða hún er skemmd.",
    otherVersion:
      "Nýrri útgáfa af Helpovi eða Hermes tók þetta afrit, svo engu var breytt. Uppfærðu Helpovi hér fyrst og endurheimtu svo afritið.",
    otherAccess:
      "Þetta Helpovi er þegar með reikninga og þeir eru ólíkir þeim sem eru í afritinu, svo engu var breytt. Endurheimtu afritið inn í nýtt og tómt Helpovi áður en nokkur stofnar þar reikning.",
    nextStart:
      "Afritið hefur verið athugað og er tilbúið. Helpovi stöðvast núna og setur það á sinn stað þegar gámurinn ræsist aftur. Ef gámurinn ræsist ekki sjálfur innan mínútu skaltu ræsa hann. Atburðaskrá hans segir hvenær endurheimtinni er lokið.",
    nextStartUndo:
      "Til að afturkalla þetta síðar skaltu endurheimta {{file}} með sama endurheimtarlykli.",
    summaryTitle: "Í öryggisafritinu",
    summary: "Tekið {{date}} með Helpovi {{helpovi}} og Hermes {{hermes}}.",
    summaryMemory: "Gagnagrunnur minnisins er með.",
    summaryNoMemory: "Gagnagrunnur minnisins er ekki með.",
    undoPoint:
      "Tekur fyrst öryggisafrit af þessari uppsetningu svo hægt sé að afturkalla endurheimtina",
    undoPointMade: "Öryggisafrit af þessari uppsetningu er í {{file}}",
    stopping: "Stöðvar Helpovi og Bottana",
    steps: {
      hermes: "Endurheimtir Hermes: alla Botta, samtöl þeirra, minni og innskráningar",
      database: "Endurheimtir gagnagrunn og leynilykil Helpovi",
      workspace: "Endurheimtir vinnumöppuna",
      memory: "Endurheimtir gagnagrunn minnisins og ræsir Honcho",
    },
    hermesNote: "Hermes sleppti nokkrum skrám:",
    hermesRefused:
      "Hermes hafnaði öryggisafritinu og endurheimti ekkert. Þessi uppsetning er óbreytt.",
    unchanged: "Helpovi er aftur í gangi eins og það var.",
    startYourself: "Ræstu Helpovi aftur: þessi uppsetning er ekki með þjónustu sem ræsir það.",
    workspaceAside: "Vinnumappan sem var hér er núna {{folder}}.",
    memoryFailed:
      "Ekki tókst að endurheimta Honcho fyrir minnið: {{problem}} Bottar ná ekki í minnið fyrr en það er aftur í gangi.",
    done: "Endurheimtinni er lokið. Til að afturkalla hana endurheimtirðu {{file}} með sama endurheimtarlykli.",
    failed: "Endurheimtin stöðvaðist áður en henni lauk.",
    undo: "Hluti öryggisafritsins er kominn á sinn stað. Til að fara til baka endurheimtirðu {{file}} með sama endurheimtarlykli.",
  },
  rollback: {
    incompatible:
      "Þessi útgáfa getur ekki lesið auðkenni Botta í vinnusvæðinu. Endurheimtu fyrri útgáfu með hennar eigin gagnagrunni og vinnumöppum.",
    newerData:
      "Engu var breytt. Útgáfan sem keyrir núna hefur breytt gögnunum, svo eldri útgáfan getur ekki notað þau eins og þau eru.",
    askData:
      "Þessi útgáfa breytti gögnunum, svo ef þú ferð til baka fara gögnin líka í fyrra horf ({{at}}). Það sem hefur verið skráð í Helpovi síðan þá mun vanta. Afrit af gagnagrunninum eins og hann er í dag verður geymt. Viltu fara til baka?",
    askMemory:
      "Þessi útgáfa breytti minni Bottanna, svo ef þú ferð til baka fer minnið líka í fyrra horf ({{at}}). Það sem Bottarnir hafa lært síðan þá mun vanta. Viltu fara til baka?",
    askBoth:
      "Þessi útgáfa breytti gögnunum og minni Bottanna, svo ef þú ferð til baka fer hvort tveggja líka í fyrra horf ({{at}}). Það sem hefur verið skráð í Helpovi og það sem Bottarnir hafa lært síðan þá mun vanta. Afrit af gagnagrunninum eins og hann er í dag verður geymt. Viltu fara til baka?",
    withData:
      "Til að fara samt til baka með gögnin í fyrra horfi ({{at}}) skaltu keyra helpovi rollback --data. Þá mun vanta það sem hefur verið skráð síðan; það sem er í notkun í dag verður geymt til hliðar.",
    stopFirst: "Engu var breytt. Stöðvaðu Helpovi fyrst og keyrðu þetta svo aftur.",
    dataBack:
      "Gögnin frá því fyrir uppfærsluna eru komin aftur. Gagnagrunnurinn sem var í notkun er geymdur hér: {{kept}}",
    dataFailed:
      "Ekki tókst að endurheimta gögnin frá því fyrir uppfærsluna, svo þessi útgáfa verður áfram.",
    memory: "Endurheimtir minnið frá því fyrir uppfærsluna",
    memoryBack: "Minnið er eins og það var fyrir uppfærsluna",
    memoryFailed:
      "Ekki tókst að færa minnið aftur í fyrri útgáfu. Bottar vinna án þess; gögn þess frá því fyrir uppfærsluna eru hér: {{file}}",
    none: "Engin fyrri útgáfa er til að fara aftur í.",
    done: "Helpovi er aftur í útgáfu {{folder}}.",
  },
  repair: {
    title: "Lagar tengingu Helpovi við Hermes",
    noVersion:
      "Í þessari uppsetningu er engin útgáfa sem hægt er að laga; keyrðu helpovi onboard til að setja hana upp aftur.",
    noVersion_app:
      "Í þessari uppsetningu er engin útgáfa sem hægt er að laga. Settu hana upp aftur með Helpovi á þessari tölvu > Keyra uppsetninguna aftur í valmyndinni.",
    moved: "Helpovi keyrir Hermes núna úr {{to}} (var áður {{from}})",
    gateway: "Uppfærir gáttarþjónustu Hermes",
    gatewayStarted: "Gáttarþjónusta Hermes er uppfærð og í gangi",
    gatewayFailed: "Gáttarþjónusta Hermes ræstist ekki",
    noGatewayService: "Engin gáttarþjónusta í þessari Hermes-möppu; netþjónn Helpovi ræsir gáttina",
    memory: "Endurræsir minnið",
    memoryStarted: "Minnið er aftur í gangi",
    memoryFailed: "Minnið ræstist ekki. {{reason}}",
    done: "Lagað: Helpovi er í sambandi við Hermes.",
    notDone:
      "Helpovi nær enn ekki sambandi við Hermes; ástæðan er í svarinu frá Hermes hér að ofan.",
    stopped: "Viðgerðin stöðvaðist.",
  },
  uninstall: {
    purgeQuestion:
      "Eyða {{home}} ásamt gagnagrunni vinnusvæðisins, leynilyklinum og Hermes-möppu Helpovi? Ekki er hægt að afturkalla þetta.",
    keptData:
      "Fjarlægt. Gögn vinnusvæðisins eru áfram í {{home}}; helpovi onboard finnur þau aftur.",
    keptData_app:
      "Fjarlægt. Gögn vinnusvæðisins eru áfram í {{home}}; ef þú setur Helpovi aftur upp á þessari tölvu finnast þau.",
    purged: "Fjarlægt ásamt öllum gögnum.",
  },
};
