import type { Translated } from "../../translation";

export const installer: Translated = {
  common: {
    yes: "ja",
    no: "nej",
    cancelled:
      "Avbrutet. Stegen som redan är klara ligger kvar. Kör kommandot igen för att fortsätta.",
    needsAnswer:
      'Inget svar på "{{question}}". Kör kommandot i en terminal eller ange svaret med en flagga (helpovi help).',
  },
  companion: {
    title: "Anslut Hermes till en befintlig arbetsyta",
    origin:
      "Ange arbetsytans HTTPS-adress. På själva servern går det också bra med http://127.0.0.1 och serverns port.",
    name: "Ge Hermes-installationen på den här datorn ett namn. Använd samma namn när du ansluter den igen.",
    invalidName:
      "Använd 1–32 tecken: små bokstäver från a till z, siffror eller bindestreck. Börja med en bokstav eller en siffra.",
    invalidOrigin: "Ange bara arbetsytans adress. Anslutning utifrån kräver HTTPS.",
    secret: "Ange engångskoden för parkoppling från Inställningar > Server i arbetsytan.",
    code: "Ange hela parkopplingskoden.",
    restore:
      "Vill du återställa en förlorad Hermes-installation från en säkerhetskopia av arbetsytan på den här datorn?",
    renewCode:
      "Förnya koden för den förlorade installationen under Inställningar > Server och ange den här. Koden visar vilken arbetsyta det gäller.",
    backupFile: "Ange hela sökvägen till ägarens säkerhetskopia (.age) på den här datorn.",
    invalidFile: "Ange hela sökvägen till en .age-fil som finns.",
    installation:
      "Kopiera den förlorade installationens ID från Inställningar > Server och ange det här.",
    invalidInstallation: "Ange hela installations-ID:t, med bindestrecken.",
    restoring: "Återställer den valda Hermes-installationen",
    restoreFailed:
      "Det gick inte att återställa installationen. Kontrollera säkerhetskopian, arbetsytan och installations-ID:t. Välj ett nytt namn om du vill återställa en annan installation.",
    incomplete:
      "Mappen innehåller redan data. Börja om med ett namn som inte används om du vill återställa säkerhetskopian.",
    retry:
      "Installationen väntar på att parkopplas. Öppna installationsprogrammet, använd samma namn och samma adress till arbetsytan och förnya installationens kod under Inställningar > Server.",
    foreign: "Namnet hör till en annan arbetsyta. Välj ett nytt namn.",
    busy: "Hermes-installationen håller redan på att parkopplas eller underhållas. Vänta tills det är klart.",
    protected:
      "Mappen innehåller separata Hermes-installationer. Ta bort Helpovi utan att radera data.",
    options:
      "Anslutningen kan underhållas utan att Hermes uppdateras eller data raderas. Ta bort --hermes och --purge.",
    missing:
      "Det finns ingen parkopplad installation med det namnet. Kontrollera namnet eller parkoppla Hermes igen.",
    incompatible:
      "Installationen kräver Hermes {{min}} eller senare med tillhörande gateway-klient. Kontrollera vilken version som är installerad på den här datorn.",
    working:
      "Det gick inte att bekräfta att Botarna är lediga. Kontrollera Hermes och vänta tills pågående arbete är klart.",
    older:
      "Paketet är äldre än den installerade versionen. Använd rollback med samma installationsnamn.",
    affected: "Ändringen påverkar {{bots}} på {{name}}.",
    maintained: "{{name}} är ansluten till arbetsytan igen med Helpovi {{version}}.",
    removed:
      "Anslutningens bakgrundstjänst och de installerade versionerna har tagits bort. Hermes-mappen, parkopplingen och arbetsytan finns kvar.",
    maintenanceFailed:
      "Underhållet misslyckades. Kontrollera installationens filer och anslutningen till arbetsytan innan du försöker igen.",
    recovered:
      "Den tidigare versionen har återställts. Kör kommandot igen för att göra ett nytt försök.",
    recoveryFailed:
      "Återställningen blev inte klar. Kontrollera Hermes och anslutningen till arbetsytan och kör sedan repair med samma namn.",
    unavailable: "Den här datorn kan inte köra bakgrundstjänster.",
    pairing: "Kontrollerar arbetsytan och Hermes-installationen",
    failed:
      "Det gick inte att verifiera anslutningen. Kontrollera adressen och be arbetsytans ägare om en ny kod.",
    done: "Hermes är parkopplat. Under Inställningar > Server ser du hur det går med åtkomstkontrollerna.",
  },
  help: {
    companion: "Anslut en separat Hermes-installation till en befintlig arbetsyta",
    usage: "Användning: helpovi <command> [flaggor]",
    onboard: "Installera Helpovi på den här datorn eller kör installationen igen",
    doctor: "Kontrollera datorn, Hermes och installationen utan att ändra något",
    repair: "Hitta Hermes igen och åtgärda det som hindrar Helpovi från att nå det",
    status: "Visa installationen och om den svarar",
    control: "Starta, stoppa eller starta om servern (och tunneln)",
    logs: "Visa serverns logg; -f fortsätter följa den, --tunnel visar tunnelns",
    update:
      "Installera den här versionen och starta om; Hermes uppdateras före Helpovi om versionen kräver det eller om du anger --hermes",
    updateCheck:
      "Prova uppdateringen på en kopia av dina data och se vad den skulle göra; versionen som körs påverkas inte",
    rollback:
      "Gå tillbaka till versionen som var installerad före den här; --data återställer också de data som sparades före uppdateringen",
    connect: "Ändra hur Helpovi nås",
    quick: "Öppna en tillfällig publik adress utan Cloudflare-konto, fram till Ctrl+C",
    serve: "Kör servern i den här terminalen (det är det här bakgrundstjänsten kör)",
    uninstall:
      "Ta bort bakgrundstjänsterna och de installerade versionerna; --purge raderar också data",
    backup: "Säkerhetskopiera hela installationen nu, på samma sätt som enligt schemat",
    restore:
      "Ersätt installationens data med en säkerhetskopia; frågar efter återställningsnyckeln",
    options: "Flaggor:",
    home: "Installationens mapp (~/.helpovi som standard)",
    lang: "Språket i de här meddelandena",
    yes: "Ställ inga frågor och använd standardvärdet för varje fråga",
    access: "Hur Helpovi nås, utan att fråga",
    memory: "Förbered Honcho för minnet i Docker, eller låt bli, utan att fråga",
  },
  system: {
    title: "Den här datorn",
    checking: "Kontrollerar datorn",
    checked: "Datorn har kontrollerats",
    lowMemory: "Datorn har mindre än 2 GB arbetsminne. Botarna kan bli långsamma eller stanna.",
    lowDisk: "Mindre än 5 GB ledigt på disken.",
    inContainer:
      "Det här ser ut som en container. Då är det enklare att använda Helpovis avbildning (deploy/docker).",
  },
  node: {
    looking: "Letar efter den Node som ska köra Helpovis server",
    hermes: "Node {{version}} från Hermes",
    system: "Node {{version}} på den här datorn ({{path}})",
    installing: "Ber Hermes installera sin Node",
    installFailed: "Hermes kunde inte installera sin Node (felkod {{code}}).",
    missing:
      "Varken Hermes eller den här datorn har Node {{min}} eller senare, och Hermes kunde inte installera det.",
  },
  report: {
    os: "{{name}} ({{arch}})",
    memory: "Arbetsminne: {{free}} GB ledigt av {{total}} GB",
    disk: "Disk: {{free}} GB ledigt",
    service: "Bakgrundstjänster: {{manager}}",
    serviceNone:
      "Datorn har inget som hanterar bakgrundstjänster; Helpovi är bara igång så länge en terminal är öppen",
    linger:
      "Bakgrundstjänster för {{user}} stoppas vid utloggning. Kör det här en gång så fortsätter Helpovi vara igång: sudo loginctl enable-linger {{user}}",
    container: "Körs i en container",
    root: "Körs som root. Ett vanligt användarkonto är säkrare för Botarna.",
    tools: "Hittade: {{tools}}",
    hermesNone: "Hermes finns inte på den här datorn",
    hermesWsl:
      "En Hermes är installerad i Linux på den här datorn (WSL): {{path}}. Helpovi behöver en i själva Windows. För att ta med agenterna, kör hermes backup i Linux och kör sedan, när Hermes är installerat i Windows, hermes import där med filen den skapade.",
    hermesBroken: "går inte att köra: {{error}}",
    hermesMethod: "installerat med {{method}} i {{dir}}",
    hermesOld: "äldre än {{min}}, den äldsta version av Hermes som Helpovi fungerar med",
    hermesNoClient: "saknar gateway-klient för Node; uppdatera Hermes",
    hermesDesktop: "Hermes datorapp är installerad: {{path}}",
    hermesContainer: "En Hermes-container är igång: {{name}}",
    homeMissing: "{{path}} finns inte än",
    home: "{{path}}",
    homeProfiles_one: "{{count}} agent: {{names}}",
    homeProfiles_other: "{{count}} agenter: {{names}}",
    homeModel: "Modell: {{model}} ({{provider}})",
    homeNoModel: "Ingen modell vald än",
    homeGatewayUp: "Gatewayen är igång (v{{version}})",
    homeGatewayDown: "Gatewayen är inte igång",
    homePluginOn: "Helpovis tillägg är på ({{target}})",
    homePluginOff: "Helpovis tillägg är länkat men avstängt ({{target}})",
    homeBotMode: "Här finns redan Helpovis Botar",
  },
  hermes: {
    title: "Hermes",
    looking: "Letar efter Hermes",
    shared:
      "Avbrutet, eftersom en ändring av Hermes kan störa pågående arbete på {{names}}. Kontrollera vilka installationer som delar Hermes innan du uppdaterar eller reparerar.",
    unknown: "en okänd lokal installation",
    found_one: "Hittade {{count}} Hermes-installation",
    found_other: "Hittade {{count}} Hermes-installationer",
    oldQuestion: "Hermes {{version}} är äldre än {{min}}. Vad vill du göra?",
    update: "Uppdatera Hermes",
    install: "Installera ett nytt Hermes med det officiella installationsprogrammet",
    folder: "Den finns i en annan mapp",
    folderQuestion: "I vilken mapp ligger din Hermes?",
    folderEmpty: "Mappen innehåller ingen Hermes. Välj den som har Hermes filen config.yaml.",
    folderTaken:
      "Mappen tillhör ett Helpovi som är installerat på den här datorn. Välj en annan mapp.",
    folderNoProgram:
      "Mappen innehåller agenterna för en Hermes men inte programmet som kör dem. Välj en annan mapp. Vill du behålla agenterna, avbryt, börja om, installera en ny Hermes och ange den här mappen när du får frågan var Botarna ska finnas.",
    stop: "Avbryt här",
    stopHint: "Installera Hermes själv och kör det här igen",
    missingQuestion:
      "Den här datorn har inget Hermes som Helpovi kan använda. Vill du installera det nu?",
    namedBroken:
      "Det Hermes som valts för Helpovi går inte att köra ({{bin}}: {{problem}}). Inget har ändrats. Reparera det eller välj ett annat och kör det här igen.",
    namedNoClient:
      "Det Hermes som valts för Helpovi ({{bin}}) saknar en gateway-klient för Helpovi. Inget har ändrats. Uppdatera det eller välj ett annat och kör det här igen.",
    stopped: "Avbrutet. Installera Hermes ({{url}}) och kör helpovi onboard igen.",
    stopped_app:
      "Avbrutet. Installera Hermes ({{url}}) och installera sedan Helpovi på den här datorn igen.",
    updating: "Uppdaterar Hermes med det inbyggda uppdateringsprogrammet",
    updateFailed: "Uppdateringen av Hermes avslutades med kod {{code}}.",
    installing: "Kör installationsprogrammet för Hermes ({{url}})",
    installFailed: "Installationsprogrammet för Hermes avslutades med kod {{code}}.",
    installerChanged:
      "Det nedladdade installationsprogrammet för Hermes är inte vad Helpovi väntar sig ({{url}}). Inget kördes.",
    installerUnreachable:
      "Det gick inte att ladda ner installationsprogrammet för Hermes ({{url}}). Inget kördes. Kontrollera datorns uppkoppling.",
    retry: "Försök igen",
    installed: "Hermes har installerats",
    notSettled:
      "Det finns fortfarande inget Hermes som Helpovi kan använda, trots installation och uppdatering. Kör helpovi doctor för att se varför.",
    notSettled_app:
      "Det finns fortfarande inget Hermes som Helpovi kan använda, trots installation och uppdatering. Välj Helpovi på den här datorn > Kontrollera den här datorn i menyn.",
    preparing: "Förbereder arbetsytans Hermes",
    prepared: "Hermes är redo",
  },
  home: {
    title: "Hermes-mappar",
    question: "Var ska arbetsytans Botar bo?",
    separate: "I en egen Hermes-mapp (rekommenderas)",
    separateHint: "{{path}}; ditt eget Hermes påverkas inte",
    existing: "I ditt Hermes",
    existingHint_one: "{{path}}; agenten där blir en Bot",
    existingHint_other: "{{path}}; de {{count}} agenterna där blir Botar",
    existingNew: "{{path}}, skapas nu",
    folder: "I en Hermes i en annan mapp",
    sharedGateway: "Gatewayen i ditt Hermes är igång, så Helpovi använder den också.",
  },
  workspace: {
    question: "Mapp för Botarnas filer och projekt",
    absolute:
      "Ange en fullständig sökväg: den börjar med / eller, i Windows, med en enhetsbokstav.",
    inRepository:
      "{{repository}} är ett git-repo. Botar som jobbar där skulle ta det för sitt eget projekt.",
  },
  port: {
    invalid: "{{port}} är inget portnummer (från 1 till 65535).",
    moved: "Port {{from}} är upptagen, så Helpovi använder {{to}}.",
    busy: "Ett annat program använder port {{port}}.",
  },
  access: {
    question: "Hur ska Helpovi kunna nås?",
    addressUsed: "En annan arbetsyta använder adressen. Välj ett annat värdnamn.",
    invalidHostname: "Skriv ett värdnamn som helpovi.example.com, utan https://.",
    local: {
      label: "Bara den här datorn",
      hint: "http://localhost; du kan när som helst öppna för åtkomst utifrån under Inställningar > Fjärråtkomst eller med helpovi connect",
      hint_app:
        "http://localhost; du kan när som helst öppna för åtkomst utifrån i menyn under Helpovi på den här datorn",
    },
    lan: {
      label: "Lokalt nätverk",
      hint: "Öppna {{address}} på telefoner i samma nätverk",
      none: "Den här datorn har ingen adress på det lokala nätverket.",
      passkeys:
        "Webbläsare tillåter lösennycklar och notiser bara via HTTPS eller på localhost. På en lokal nätverksadress loggar du in med lösenord.",
    },
    cloudflare: {
      label: "Cloudflare Tunnel (rekommenderas för åtkomst utifrån)",
      hint: "En fast https-adress på din domän utan någon öppen port; kräver ett Cloudflare-konto där domänen ligger",
      hostname: "Adress på din domän",
      downloading: "Laddar ner cloudflared",
      downloaded: "cloudflared har laddats ner",
      needsLogin:
        "Det krävs en webbläsare för att logga in på Cloudflare. Kör helpovi connect i en terminal eller välj alternativet med token (cloudflare-token).",
      loginNote:
        "En Cloudflare-sida öppnas i webbläsaren. Logga in, välj domänen och godkänn. Om ingen webbläsare öppnas kan du öppna länken som cloudflared skriver ut.",
      loginFailed: "Inloggningen på Cloudflare blev inte klar.",
      downloadFailed: "Det gick inte att ladda ner cloudflared.",
      creating: "Ställer in tunneln",
      tunnelFailed: "Det gick inte att skapa tunneln.",
      routing: "Pekar adressen mot tunneln",
      recordExists: "{{host}} pekar redan någonstans. Ska den peka mot den här tunneln i stället?",
      routeFailed: "Det gick inte att skapa DNS-posten.",
    },
    cloudflareToken: {
      label: "Cloudflare Tunnel med token",
      hint: "Skapa tunneln i Cloudflares kontrollpanel och klistra in tunnelns token; ingen webbläsare behövs här",
      steps:
        "1. Gå till Zero Trust > Networks > Tunnels > Create a tunnel (Cloudflared) i Cloudflares kontrollpanel.\n2. Lägg till ett public hostname och ange {{service}} som service\n3. Kopiera token från installationskommandot som visas där (den långa texten efter --token).",
      token: "Tunnelns token",
      invalid: "Det där ser inte ut som en tunneltoken.",
    },
    tailscale: {
      label: "Tailscale (privat nätverk)",
      ready: "Öppna https://{{name}} på dina enheter i tailnetet",
      stopped: "Tailscale är installerat men inte anslutet. Kör tailscale up först.",
      missing: "Tailscale är inte installerat (tailscale.com/download).",
      serving: "Slår på adressen i tailnetet",
      serveFailed:
        "tailscale serve misslyckades. HTTPS kan behöva slås på för tailnetet i Tailscales administratörskonsol. Utan sudo måste du dessutom köra det här en gång: sudo tailscale set --operator=$USER",
    },
    proxy: {
      address:
        "IP-adress till datorn med proxyn (Helpovi litar bara på den datorns uppgifter om vem besökaren är)",
      invalidAddress: "Skriv en IP-adress, till exempel 192.168.1.10.",
      label: "Egen domän och omvänd proxy",
      hint: "Caddy, nginx, Traefik eller en annan proxy framför den här datorn",
      url: "Adressen där Helpovi öppnas",
      invalid: "Skriv en fullständig adress, till exempel https://helpovi.example.com.",
      remote:
        "Körs proxyn på en annan dator? I så fall lyssnar Helpovi på nätverket, inte bara på den här datorn.",
      snippet: "Proxyinställningar (sparas också i {{folder}})",
    },
  },
  app: {
    installing: "Installerar Helpovi",
    installed: "Helpovi {{folder}} har installerats",
  },
  plugin: {
    enabling: "Slår på Helpovis tillägg i Hermes",
    enabled: "Tillägget är på",
    keptFolder: "Tilläggets mapp har lämnats orörd",
    keptFolderNote:
      "Hermes har redan en egen mapp plugins/helpovi, så den har lämnats orörd. Ta bort den och kör det här igen för att använda tillägget i den här versionen.",
    reloading: "Laddar det nya tillägget i Hermes",
    reloaded_one: "Hermes kör det nya tillägget för {{count}} Bot",
    reloaded_other: "Hermes kör det nya tillägget för {{count}} Botar",
    noGateway: "Hermes gateway är inte igång; det nya tillägget laddas när den startar",
    notReloaded: "Hermes behöll det tidigare tillägget",
    reloadFailed:
      "Hermes använder det tidigare tillägget för {{bots}} tills gatewayen startas om (hermes gateway restart).",
    reloadFailed_app:
      "Hermes använder det tidigare tillägget för {{bots}} tills gatewayen startas om, till exempel när datorn startas om.",
  },
  gateway: {
    installing: "Installerar Hermes gateway som bakgrundstjänst",
    installed: "Hermes gateway är redo som bakgrundstjänst",
    failed:
      "Det gick inte att installera Hermes gateway som bakgrundstjänst; Helpovis server startar den när den behövs",
    stopping: "Stoppar Hermes gateway för Helpovis Botar",
    stopped: "Hermes gateway har stoppats",
    notStopped: "Hermes gateway stannade inte; Botarna fortsätter jobba tills den avslutas",
    checking: "Kontrollerar att Helpovi når Hermes",
    reachable: "Helpovi når Hermes",
    unreachable: "Helpovi når inte Hermes",
    reasonTitle: "Svar från Hermes",
    repairLater:
      "Botarna kan inte svara förrän Helpovi når Hermes. När felet ovan är åtgärdat kontrollerar och reparerar du anslutningen med helpovi repair.",
    repairLater_app:
      "Botarna kan inte svara förrän Helpovi når Hermes. När felet ovan är åtgärdat väljer du Helpovi på den här datorn > Reparera anslutningen till Hermes i menyn.",
  },
  service: {
    installing: "Installerar bakgrundstjänsten",
    installed: "Bakgrundstjänsten är redo ({{manager}})",
    starting: "Startar Helpovi",
    started: "Helpovi har startat",
    unavailable:
      "Den här datorn har inget som hanterar bakgrundstjänster, så du får starta Helpovi själv.",
    linger:
      "Bakgrundstjänster för {{user}} stoppas vid utloggning. Kör det här en gång så fortsätter Helpovi vara igång: sudo loginctl enable-linger {{user}}",
    lingerOn: "Helpovi fortsätter vara igång när du har loggat ut",
    runYourself: "Starta Helpovi med",
  },
  health: {
    waiting: "Väntar på att servern ska svara",
    up: "Servern svarar (v{{version}})",
    timeout: "Servern svarade inte inom 90 sekunder",
    failed: "Helpovi startade inte.",
    logsTitle: "Ta reda på varför med",
  },
  done: {
    title: "Helpovi är redo",
    open: "Öppna {{url}}",
    addresses: "Helpovi svarar också på:",
    ownerLink: "Skapa arbetsytans ägarkonto via den här länken. Installationskoden följer med:",
    ownerCode: "Installationskod, om du skriver in adressen själv: {{code}}",
    model: "Därefter frågar appen efter ett modellkonto, och den första Boten väntar i sin chatt.",
    connectLater: "För att nå Helpovi från telefonen eller någon annanstans: helpovi connect",
    outro: "Klart.",
  },
  onboard: {
    title: "Helpovi {{version}}",
    again:
      "Helpovi {{version}} är redan installerat i {{home}}. Arbetsytans data behålls den här gången, och bara det du väljer ändras.",
    applying: "Installerar",
    stopped: "Installationen avbröts.",
  },
  doctor: {
    title: "Kontroll av Helpovi",
    noInstall: "Helpovi är inte installerat i {{home}} än (helpovi onboard).",
    noInstall_app: "Helpovi är inte installerat i {{home}} än.",
    done: "Kontrollen är klar. Inget har ändrats.",
  },
  status: {
    title: "Installation",
    version: "Version {{version}} ({{root}})",
    address: "Adress: {{url}}",
    access: "Nås via: {{kind}}",
    workspace: "Arbetsmapp: {{path}}",
    hermes: "Hermes: {{bin}}, mapp {{home}}",
    server: "Serverns bakgrundstjänst: {{state}}",
    tunnel: "Tunnelns bakgrundstjänst: {{state}}",
    noService: "Ingen bakgrundstjänst; startas för hand",
    up: "Svarar (v{{version}})",
    down: "Svarar inte",
    ownerLink: "Skapa ägarkontot (tills det första kontot finns): {{link}}",
    memory: "Minne (Honcho): {{url}}, {{state}}",
    memoryUp: "igång",
    memoryDown: "stoppat",
    memoryUnknown: "Docker svarar inte",
    kinds: {
      local: "bara den här datorn",
      lan: "lokalt nätverk",
      cloudflare: "Cloudflare Tunnel",
      "cloudflare-token": "Cloudflare Tunnel med token",
      tailscale: "Tailscale",
      proxy: "egen domän och omvänd proxy",
    },
  },
  manage: {
    notInstalled: "Helpovi är inte installerat i {{home}} (helpovi onboard).",
    notInstalled_app: "Helpovi är inte installerat i {{home}}.",
    noService: "Installationen har ingen bakgrundstjänst. Kör den med helpovi serve.",
    noService_app:
      "Installationen körs utan bakgrundstjänst, så appen kan varken starta eller stoppa den.",
    started: "Startat",
    stopped: "Stoppat",
    restarted: "Omstartat",
    restartYourself: "Starta om helpovi serve för att använda den nya versionen.",
    restartYourself_app: "Starta om Helpovi där det körs för att använda den nya versionen.",
  },
  memory: {
    ask: "Vill du ha minnet på den här datorn? Helpovi laddar ner minnestjänsten Honcho i Docker nu och startar den när du har valt minnets modeller i appen.",
    preparing: "Laddar ner Honcho för minnet (första gången tar det några minuter)",
    prepared: "Honcho har laddats ner",
    turnOn:
      "För att slå på minnet väljer du minnets modeller i appen under Inställningar > Minne och sedan Ställ in minnet.",
    elsewhere:
      "Minnet använder Honcho. På Linux och macOS installerar Helpovi det åt dig. Här ansluter du i stället ett Honcho som du kör själv, i appen under Inställningar > Minne.",
    docker: {
      missing:
        "Minnet använder Honcho i Docker, som saknas på den här datorn. Installera Docker med Compose och ställ sedan in minnet i appen under Inställningar > Minne.",
      stopped:
        "Minnet använder Honcho i Docker, som inte är igång. Starta Docker och ställ sedan in minnet i appen under Inställningar > Minne.",
      denied:
        "Minnet använder Honcho i Docker, som nekar det här användarkontot. Lägg till kontot i gruppen docker och ställ sedan in minnet i appen under Inställningar > Minne.",
    },
    problems: {
      unsupported: "Helpovi kan bara installera Honcho åt dig på Linux och macOS.",
      noDocker: "Docker med Compose saknas.",
      dockerStopped: "Docker är inte igång.",
      dockerDenied: "Docker nekar det här användarkontot.",
      portsBusy: "Ett annat program använder portarna som Honcho behöver.",
      download:
        "Det gick inte att ladda ner Honcho. Försök igen i appen under Inställningar > Minne.",
      start: "Honcho startade inte.",
      timeout: "Honcho svarade inte i tid.",
      database: "Det gick inte att läsa eller skriva i minnets databas.",
    },
    failed:
      "Det gick inte att förbereda Honcho för minnet. Försök igen i appen under Inställningar > Minne.",
    updating: "Uppdaterar Honcho",
    updated: "Honcho har senaste versionen",
    updateFailed: "Honcho uppdaterades inte",
    updateFailedNote:
      "Honcho fortsätter köra den tidigare versionen. Kontrollera att Docker är igång och uppdatera igen.",
  },
  update: {
    title: "Uppdaterar Helpovi",
    done: "Uppdaterat.",
    same: "Helpovi {{version}} kör redan det här bygget.",
    older:
      "Paketet innehåller {{version}}, som är äldre än den installerade versionen {{installed}}. Kör helpovi rollback för att gå tillbaka till en tidigare version.",
    older_app:
      "Appen innehåller {{version}}, som är äldre än den installerade versionen {{installed}}. Välj Helpovi på den här datorn > Gå tillbaka till förra versionen i menyn om du vill ha en tidigare version.",
    busy: "En säkerhetskopiering eller återställning pågår. Uppdatera när den är klar.",
    checkTitle: "Provar uppdateringen till Helpovi {{version}}",
    checkInstalled: "Den nya versionens paket går att installera",
    checkBefore: "Innan du uppdaterar",
    checkOneWay:
      "Uppdateringen ger Botarna nya identiteter, och när den väl har lyckats kan helpovi rollback inte ångra den. Ta en kopia av datorns disk först.",
    checkHermes:
      "Uppdateringen ger också Hermes den senaste versionen, och det går inte att ångra.",
    checkUntried:
      "Provet kan inte visa om den nya versionen startar. Om den inte gör det lägger uppdateringen tillbaka den här versionen.",
    checkDone:
      "Uppdateringen fungerar på en kopia av dina data. Inget har ändrats, och Helpovi {{version}} var igång hela tiden. Kör helpovi update för att installera.",
    checkFailed:
      "Uppdateringen skulle stanna här. Inget har ändrats, och Helpovi {{version}} var igång hela tiden.",
    diskFilled: "Disken blev full när minnets databas sparades. Frigör utrymme och uppdatera igen.",
    noRoom: "Uppdateringen behöver {{needed}} ledigt på disken, men där finns {{free}}.",
    hermesNeeded:
      "Den här versionen kräver Hermes {{min}} eller senare, och {{version}} är installerat. Hermes uppdateras när den nya versionen har provats på en kopia av dina data.",
    hermesOld:
      "Hermes är kvar på {{version}}, och den här versionen av Helpovi kräver {{min}} eller senare. Helpovi har inte ändrats. Uppdatera Hermes först och sedan Helpovi igen.",
    hermesUntested:
      "Den här versionen av Helpovi är inte testad med Hermes {{version}} än. Den senaste testade är {{tested}}. Under Inställningar > Server ser du om någon del av Helpovi påverkas.",
    stopping: "Stoppar servern",
    stopped: "Servern har stoppats",
    saving: "Sparar databasen som den är",
    saved: "Databasen har sparats i {{file}}",
    savingMemory: "Sparar minnets databas",
    memorySaved: "Minnets databas har sparats i {{file}}",
    memoryNotSaved:
      "Det gick inte att spara minnets databas, så minnet behåller sin nuvarande version den här gången.",
    memoryKept:
      "Minnet behåller sin nuvarande version, eftersom databasen inte kunde sparas först.",
    trying: "Provar den nya versionens databasändringar på en kopia",
    tried_one: "{{count}} databasändring fungerar utan problem",
    tried_other: "{{count}} databasändringar fungerar utan problem",
    noChanges: "Den här versionen ändrar inget i databasen",
    transferring: "Kontrollerar Botarnas identiteter och arbetsytans data",
    transferred: "Arbetsytans data och kopplingarna till Botarna har kontrollerats",
    incompatible:
      "Det här bygget kan inte öppna alla arbetsytor. Välj ett bygge som har stöd för dem.",
    protected:
      "Installationen innehåller fler arbetsytor. Avinstallera utan att radera deras data.",
    savedTransfer:
      "Det finns redan en tidigare databas för det här bygget. Återställningsfilerna finns kvar.",
    uncertain:
      "Vissa poster gick inte att verifiera. Använd den ursprungliga Hermes-installationen med Botarnas historik och arbetsmappen.",
    unverified: {
      home: "{{subject}} är inte det som installationen gjordes med. Lägg tillbaka den ursprungliga Hermes-mappen, länken till tillägget och arbetsmappen och uppdatera igen.",
      renamed:
        "Boten {{subject}} hade ett annat namn tidigare, så de äldre posterna går inte att skilja från en annan Bots.",
      older:
        "{{subject}} är äldre än Boten med det namnet och kan därför höra till en tidigare Bot. En Hermes-mapp som har kopierats eller återställts ser också nyare ut än sina poster.",
      history:
        "Det som har registrerats för Boten {{subject}} finns i en annan Bots historik och kan därför höra till den.",
      folder: "{{subject}} är en länk. Lägg själva mappen där och uppdatera igen.",
      database: "Databasen kommer inte från någon släppt version ({{subject}}).",
      record: "Posten gick inte att läsa: {{subject}}.",
      changed: "{{subject}} ändrades medan uppdateringen pågick. Uppdatera igen.",
    },
    deletedBots:
      "Data och filer från raderade Botar har behållits under deras egen identitet: {{names}}.",
    severalPeople:
      "Nu har varje person sina egna chattar. Den första ägaren behåller chattarna som finns, och alla andra konton får chatta med alla Botar och ge dem uppgifter. Du ändrar det under Inställningar > Personer.",
    unclaimed_one:
      "Det framgår inte vem som skapade {{count}} rutin eller kort, så tills vidare kan det bara läsa. Öppna och spara det så jobbar det åt dig.",
    unclaimed_other:
      "Det framgår inte vem som skapade {{count}} rutiner och kort, så tills vidare kan de bara läsa. Öppna och spara vart och ett så jobbar de åt dig.",
    trialFailed: "Den nya versionens databasändringar misslyckades på kopian",
    stoppedBy: "Det här stoppade uppdateringen",
    unchanged: "Inget har ändrats. Helpovi {{version}} är igång igen med samma data som förut.",
    stillDown:
      "Inget har ändrats, men Helpovi {{version}} svarade inte efter omstarten. Kör helpovi logs för att se varför.",
    stillDown_app:
      "Inget har ändrats, men Helpovi {{version}} svarade inte efter omstarten. Se varför i menyn under Helpovi på den här datorn > Serverlogg.",
    waiting: "Väntar på att Helpovi {{version}} ska svara",
    noAnswer: "Helpovi {{version}} svarade inte",
    didNotStart: "Helpovi {{version}} startade inte.",
    serverOutput: "Det sista i serverloggen:",
    reverting: "Går tillbaka till {{version}}, med databasen som den var före uppdateringen",
    reverted:
      "Helpovi {{version}} är igång igen med samma data som före uppdateringen. Uppdateringen genomfördes inte.",
    revertFailed:
      "Helpovi {{version}} startade inte heller. Databasen från före uppdateringen finns i {{file}}. Kör helpovi logs för att se varför.",
    revertFailed_app:
      "Helpovi {{version}} startade inte heller. Databasen från före uppdateringen finns i {{file}}. Se varför i menyn under Helpovi på den här datorn > Serverlogg.",
    cannotRevert:
      "Det finns ingen tidigare version att gå tillbaka till. Kör helpovi logs för att se varför.",
    cannotRevert_app:
      "Det finns ingen tidigare version att gå tillbaka till. Se vad som gick fel i menyn under Helpovi på den här datorn > Serverlogg.",
  },
  connect: {
    title: "Så nås Helpovi",
    address: "Den nya adressen",
    done: "Nu nås Helpovi på {{url}}.",
  },
  quick: {
    starting: "Öppnar en tillfällig adress",
    ready: "Tillfällig adress (fram till Ctrl+C)",
    temporary:
      "Alla som har adressen kommer till inloggningssidan. Den ändras varje gång du kör kommandot. Använd helpovi connect för en fast adress.",
    closed: "Den tillfälliga adressen är stängd.",
  },
  backup: {
    title: "Säkerhetskopierar Helpovi",
    off: "Säkerhetskopiorna har ingen återställningsnyckel än. Slå på dem i appen under Inställningar > Säkerhetskopior. Nyckeln visas bara en gång.",
    steps: {
      hermes:
        "Säkerhetskopierar Hermes: alla Botar med konversationer, minne, färdigheter, rutiner och inloggningar",
      database: "Säkerhetskopierar Helpovis databas och hemliga nycklar",
      memory: "Säkerhetskopierar minnets databas",
      archive: "Krypterar säkerhetskopian med återställningsnyckeln, arbetsmappen inräknad",
      folder: "Kopierar den till mappen för säkerhetskopior",
      s3: "Laddar upp den till lagringen",
    },
    problems: {
      off: "Säkerhetskopiorna har ingen återställningsnyckel än.",
      notInstalled: "Helpovi är inte installerat här.",
      busy: "En annan säkerhetskopiering eller återställning pågår.",
      changed: "Botar jobbade medan säkerhetskopian togs. Försök igen när de är klara.",
      hermes: "Hermes kunde inte säkerhetskopieras.",
      database: "Det gick inte att läsa Helpovis databas.",
      archive:
        "Det gick inte att skriva säkerhetskopian. Kontrollera att det finns ledigt utrymme på disken.",
    },
    done: "Säkerhetskopian är klar: {{file}} ({{size}})",
    missingMachines:
      "Säkerhetskopian saknar data från en eller flera Hermes-installationer. Kontrollera anslutningarna under Inställningar > Server och säkerhetskopiera igen.",
    missingMemory: "Minnets databas är inte med i säkerhetskopian: Honcho var inte igång.",
    missingHermesFiles:
      "Hermes hoppade över några filer i sin del. Resten finns i säkerhetskopian.",
    missingMemoryElsewhere:
      "Minnets databas finns inte med i säkerhetskopian: tjänsten körs skild från Helpovi. Säkerhetskopiera den där den körs.",
    otherUser:
      "Kommandot måste köras som den användare som Helpovi körs som, annars lämnar det filer som Helpovi inte kan läsa. I en container, lägg till --user hermes direkt efter docker exec eller docker compose exec.",
    folderFailed: "Det gick inte att kopiera till mappen för säkerhetskopior.",
    s3Failed: "Det gick inte att ladda upp till lagringen.",
  },
  restore: {
    title: "Återställer en säkerhetskopia",
    noFile: "Det finns ingen fil på {{file}}.",
    askKey: "Säkerhetskopians återställningsnyckel",
    notAKey: "En återställningsnyckel börjar med AGE-SECRET-KEY-PQ-1.",
    fetching: "Laddar ner säkerhetskopian från lagringen",
    opening: "Öppnar säkerhetskopian",
    opened: "Öppnade säkerhetskopian från {{date}}",
    wrongKey: "Återställningsnyckeln passar inte till säkerhetskopian.",
    notABackup: "Filen är ingen säkerhetskopia från Helpovi, eller så är den skadad.",
    otherVersion:
      "Säkerhetskopian togs av en nyare version av Helpovi eller Hermes, så inget ändrades. Uppdatera Helpovi här först och återställ den sedan.",
    otherAccess:
      "Det här Helpovi har redan konton som skiljer sig från dem i säkerhetskopian, så inget ändrades. Återställ kopian i ett nytt, tomt Helpovi innan någon skapar ett konto där.",
    nextStart:
      "Säkerhetskopian är kontrollerad och klar. Helpovi stannar nu och lägger den på plats när containern startar igen. Startar containern inte av sig själv inom en minut, starta den. I loggen står det när återställningen är klar.",
    nextStartUndo: "För att ångra det efteråt, återställ {{file}} med samma återställningsnyckel.",
    summaryTitle: "I säkerhetskopian",
    summary: "Skapad {{date}} av Helpovi {{helpovi}} med Hermes {{hermes}}.",
    summaryMemory: "Minnets databas är med.",
    summaryNoMemory: "Minnets databas är inte med.",
    undoPoint:
      "Säkerhetskopierar först den här installationen, så att återställningen går att ångra",
    undoPointMade: "Den här installationen har säkerhetskopierats i {{file}}",
    stopping: "Stoppar Helpovi och Botarna",
    steps: {
      hermes: "Återställer Hermes: alla Botar med konversationer, minne och inloggningar",
      database: "Återställer Helpovis databas och hemliga nyckel",
      workspace: "Återställer arbetsmappen",
      memory: "Återställer minnets databas och startar Honcho",
    },
    hermesNote: "Hermes hoppade över några filer:",
    hermesRefused:
      "Hermes godtog inte säkerhetskopian och återställde ingenting. Installationen är oförändrad.",
    unchanged: "Helpovi är igång igen som förut.",
    startYourself: "Starta Helpovi igen: installationen har ingen bakgrundstjänst som gör det.",
    workspaceAside: "Arbetsmappen som låg här heter nu {{folder}}.",
    memoryFailed:
      "Det gick inte att återställa Honcho: {{problem}} Botarna når inte minnet förrän Honcho är igång igen.",
    done: "Återställt. Om du vill ångra det återställer du {{file}} med samma återställningsnyckel.",
    failed: "Återställningen avbröts innan den var klar.",
    undo: "En del av säkerhetskopian är på plats. Om du vill gå tillbaka återställer du {{file}} med samma återställningsnyckel.",
  },
  rollback: {
    incompatible:
      "Den här versionen kan inte läsa Botarnas ID:n i arbetsytan. Återställ den tidigare versionen tillsammans med databasen och arbetsmapparna som hör till den.",
    newerData:
      "Inget ändrades. Versionen du kör nu har ändrat dina data, så den tidigare versionen kan inte använda dem som de är.",
    askData:
      "Den här versionen har ändrat dina data. Om du går tillbaka återställs därför även de, som de var {{at}}. Det som har sparats i Helpovi efter det kommer att saknas. En kopia av dagens databas behålls. Vill du gå tillbaka?",
    askMemory:
      "Den här versionen har ändrat Botarnas minne. Om du går tillbaka återställs därför även minnet, som det var {{at}}. Det som Botarna har lärt sig efter det kommer att saknas. Vill du gå tillbaka?",
    askBoth:
      "Den här versionen har ändrat både dina data och Botarnas minne. Om du går tillbaka återställs därför båda, som de var {{at}}. Det som har sparats i Helpovi och det som Botarna har lärt sig efter det kommer att saknas. En kopia av dagens databas behålls. Vill du gå tillbaka?",
    withData:
      "Kör helpovi rollback --data om du ändå vill gå tillbaka, med dina data som de var {{at}}. Det som har sparats efter det kommer då att saknas; det som används i dag sparas vid sidan av.",
    stopFirst: "Inget ändrades. Stoppa Helpovi först och kör det här igen.",
    dataBack:
      "Dina data från före uppdateringen är tillbaka. Databasen som användes finns kvar här: {{kept}}",
    dataFailed:
      "Det gick inte att återställa dina data från före uppdateringen, så den här versionen är kvar.",
    memory: "Återställer minnet från före uppdateringen",
    memoryBack: "Minnet är som det var före uppdateringen",
    memoryFailed:
      "Minnet kunde inte gå tillbaka till sin tidigare version. Botarna jobbar utan det; minnets data från före uppdateringen finns här: {{file}}",
    none: "Det finns ingen tidigare version att gå tillbaka till.",
    done: "Tillbaka på {{folder}}.",
  },
  repair: {
    title: "Reparerar Helpovis anslutning till Hermes",
    noVersion:
      "Det finns ingen installerad version att reparera. Kör helpovi onboard för att installera igen.",
    noVersion_app:
      "Det finns ingen installerad version att reparera. Installera igen med Helpovi på den här datorn > Kör installationen igen i menyn.",
    moved: "Helpovi kör nu Hermes från {{to}} (tidigare {{from}})",
    gateway: "Uppdaterar bakgrundstjänsten för Hermes gateway",
    gatewayStarted: "Bakgrundstjänsten för Hermes gateway är uppdaterad och igång",
    gatewayFailed: "Bakgrundstjänsten för Hermes gateway startade inte",
    noGatewayService:
      "Hermes-mappen har ingen bakgrundstjänst för gatewayen, så Helpovis server startar den",
    memory: "Startar om minnet",
    memoryStarted: "Minnet är igång igen",
    memoryFailed: "Minnet startade inte. {{reason}}",
    done: "Reparerat: Helpovi når Hermes.",
    notDone: "Helpovi når fortfarande inte Hermes. Orsaken framgår av svaret från Hermes ovan.",
    stopped: "Reparationen avbröts.",
  },
  uninstall: {
    purgeQuestion:
      "Vill du radera {{home}} med arbetsytans databas och hemliga nyckel samt Helpovis Hermes-mapp? Det går inte att ångra.",
    keptData:
      "Borttaget. Arbetsytans data finns kvar i {{home}}, och helpovi onboard hittar dem igen.",
    keptData_app:
      "Borttaget. Arbetsytans data finns kvar i {{home}} och hittas igen om du installerar Helpovi på den här datorn på nytt.",
    purged: "Borttaget, med alla data.",
  },
};
