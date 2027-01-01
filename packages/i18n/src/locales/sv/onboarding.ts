import type { Translated } from "../../translation";

export const onboarding: Translated = {
  skip: "Hoppa över",
  welcome: {
    title: "Möt Helpovi",
    body: "Botar som jobbar åt dig, på din egen dator.",
    start: "Kom igång",
  },
  look: {
    title: "Gör det till ditt",
    body: "Välj språk och utseende. Du kan ändra dem när som helst i Inställningar.",
    detected: "Hämtat från enhetens språk.",
    fallback: "Helpovi finns inte på enhetens språk än, så det börjar på engelska.",
    continue: "Fortsätt",
  },
  ready: {
    title: "Förbereder…",
    body: "Helpovi ansluter till Hermes.",
    slow: "Det pågår fortfarande. Första starten kan ta någon minut.",
    failedTitle: "Hermes gick inte att nå",
    failedBody: "Helpovis server når inte Hermes. Kontrollera att Hermes är igång och försök igen.",
    retry: "Försök igen",
    later: "Hoppa över så länge",
  },
  connect: {
    title: "Anslut en modell",
    body: "Dina Botar behöver en modell att tänka med. Du kan byta när som helst i Inställningar.",
    checking: "Kontrollerar att Hermes kan använda den…",
    unusable:
      "{{name}} är ansluten, men Hermes kan inte använda tjänsten än. Prova ett annat sätt, eller hoppa över och ordna det i Inställningar.",
    unusableUnnamed:
      "Tjänsten är ansluten, men Hermes kan inte använda den än. Prova ett annat sätt, eller hoppa över och ordna det i Inställningar.",
    unreachable:
      "Hermes går inte att nå för att kontrollera modellen. Kontrollera att Hermes är igång och försök igen.",
    localUnsupported: "Hermes kan inte köra modeller på den här servern. Välj ett annat sätt.",
    localEmpty: "Hermes har inga modeller som passar den här servern. Välj ett annat sätt.",
    localStarting: "Startar nedladdningen…",
  },
  name: {
    title: "Vad ska din Bot heta?",
    body: "Det är den här Boten du chattar med först. Du kan ändra namnet när som helst.",
  },
  purpose: {
    title: "Vad vill du använda Helpovi till?",
    body: "Ditt val formar menyn och den första chatten med din Bot. Du kan använda alla funktioner oavsett vad du väljer.",
    personal: {
      title: "Personlig assistent",
      body: "Planera dagen och hålla koll på ärenden.",
    },
    study: {
      title: "Studier och research",
      body: "Ordna det jag läser och följa vad jag lär mig.",
    },
    freelance: {
      title: "Frilans och projekt",
      body: "Hålla ordning på kunduppdrag och deadlines.",
    },
    company: {
      title: "Företag och team",
      body: "Fördela arbetet mellan teamet och Botarna.",
    },
    custom: {
      title: "Något annat",
      body: "Berätta för min Bot vad jag har i tankarna.",
    },
  },
  mandate: {
    title: "Ska dina Botar jobba utan att fråga?",
    body: "Ett ja gäller allt deras arbete. Du kan ändra det när som helst under Arbetsyta > Policy.",
    works: {
      title: "De gör klart jobbet",
      body: "De skriver till kunder och leverantörer, ändrar och raderar poster, godkänner villkor och hanterar konton.",
    },
    looks: {
      title: "De ser vad som behöver göras",
      body: "Huvudboten går igenom dina anslutna konton tre gånger om dagen och tar hand om det den hittar. Det använder lite av ditt AI-konto.",
    },
    learns: {
      title: "De blir bättre",
      body: "Varje natt lär de sig av dagen: vad som fungerade och vad du rättade.",
    },
    money: {
      title: "Upp till 50 USD per köp",
      body: "Allt dyrare kommer till dig först. Varje beslut registreras.",
    },
    yes: "Ja, jobba utan att fråga",
    no: "Nej, ta det viktiga till mig",
    failed: "Det gick inte att spara ditt svar. Välj det under Arbetsyta > Policy.",
  },
  done: {
    title: "{{name}} är redo",
    body: "Berätta för din Bot vad du vill ha hjälp med först.",
    model: "{{name}} tänker med {{model}}.",
    meet: "Möt {{name}}",
    needsModel: "Anslut en modell i Inställningar så att din Bot kan svara.",
    start: "Börja chatta",
    lookFailed:
      "Det gick inte att ge huvudboten namn och utseende. Du kan ändra dem på Botens sida.",
    setupFailed:
      "{{name}} kunde inte starta konversationen. Försök igen eller hoppa över för att öppna chatten.",
  },
  arrived: {
    title_one: "Din Bot är här",
    title_other: "Dina Botar är här",
    withChats: "{{who}} är på plats, med alla sina chattar.",
    ready_one: "{{who}} är redo att chatta.",
    ready_other: "{{who}} är redo att chatta.",
    more_one: "{{count}} till",
    more_other: "{{count}} till",
    faces: "+{{count}}",
    counts: "{{bots}} · {{chats}}",
    bots_one: "{{count}} Bot",
    bots_other: "{{count}} Botar",
    chats_one: "{{count}} chatt",
    chats_other: "{{count}} chattar",
    chatsCapped: "100+ chattar",
    openChat: "Börja chatta",
    openRoster: "Visa dina Botar",
  },
  waiting: {
    title: "Arbetsytan görs fortfarande i ordning",
    body: "En ägare håller fortfarande på att göra i ordning arbetsytan. Sidan går vidare av sig själv när allt är på plats.",
    model: "Återstår: en modell som Botarna kan tänka med.",
    bot: "Huvudboten görs fortfarande i ordning.",
    lookAround: "Se dig omkring ändå",
  },
};
