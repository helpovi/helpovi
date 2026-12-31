import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "እንደገና ሞክር",
  copyFailed: "መቅዳት አልተቻለም። ራስዎ መርጠው ይቅዱት።",
  loadFailed: "የዚህ ገጽ አንድ ክፍል አልተጫነም።",
  refreshFailed: "ማደስ አልተቻለም። የሚያዩት ጊዜው ያለፈበት ሊሆን ይችላል።",
  ownerOnly: "ይህን መክፈት የሚችሉት ባለቤቶች ብቻ ናቸው። ከፈለጉት አንዱን ይጠይቁ።",
  loading: "በመጫን ላይ…",
  refreshing: "ገጹን እንደገና በመጫን ላይ…",
  back: "ተመለስ",
  previousPicture: "ቀዳሚ ምስል",
  nextPicture: "ቀጣይ ምስል",
  pictureOf: "{{at}}/{{count}}",
  close: "ዝጋ",
  fullScreen: "ሙሉ ማያ ገጽ",
  print: "አትም ወይም እንደ PDF አስቀምጥ",
  search: "ፈልግ",
  noMatch: "ከ«{{query}}» ጋር የሚዛመድ ነገር የለም",
  serverDays: "እዚህ ያሉት ቀኖች የሰርቨሩን ሰዓት ይከተላሉ ({{zone}})።",
  colour: {
    system: "የቀለም መምረጫውን ክፈት",
    label: "ብጁ ቀለም፣ በhex ወይም በrgb",
    placeholder: "ብጁ፣ ለምሳሌ #0ea5e9",
    invalid: "ቀለሙን እንደ #0ea5e9 ወይም rgb(14, 165, 233) አድርገው ይጻፉ።",
  },
  time: {
    hour: "ሰዓት",
    minute: "ደቂቃ",
    half: "ጠዋት ወይም ከሰዓት",
  },
  date: {
    previousMonth: "ያለፈው ወር",
    nextMonth: "ቀጣዩ ወር",
  },
};
