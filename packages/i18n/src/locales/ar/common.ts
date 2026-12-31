import type { Translated } from "../../translation";

export const common: Translated = {
  retry: "إعادة المحاولة",
  copyFailed: "تعذّر النسخ. حدد النص وانسخه بنفسك.",
  loadFailed: "تعذّر تحميل جزء من هذه الصفحة.",
  refreshFailed: "تعذّر التحديث. قد يكون المعروض قديمًا.",
  ownerOnly: "لا يمكن فتح هذا إلا لمالك. اطلب من أحد المالكين إن كنت بحاجة إليه.",
  loading: "جارٍ التحميل…",
  refreshing: "جارٍ إعادة تحميل الصفحة…",
  back: "رجوع",
  previousPicture: "الصورة السابقة",
  nextPicture: "الصورة التالية",
  pictureOf: "{{at}} من {{count}}",
  close: "إغلاق",
  fullScreen: "ملء الشاشة",
  print: "طباعة أو حفظ بتنسيق PDF",
  search: "بحث",
  noMatch: "لا توجد نتائج مطابقة لـ «{{query}}»",
  serverDays: "تُحسب الأيام هنا بتوقيت الخادم ({{zone}}).",
  colour: {
    system: "فتح منتقي الألوان",
    label: "لون مخصص بصيغة hex أو rgb",
    placeholder: "لون مخصص، مثل #0ea5e9",
    invalid: "اكتب لونًا مثل #0ea5e9 أو rgb(14, 165, 233).",
  },
  time: {
    hour: "الساعة",
    minute: "الدقيقة",
    half: "ص أو م",
  },
  date: {
    previousMonth: "الشهر السابق",
    nextMonth: "الشهر التالي",
  },
};
