import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "مؤكَّد",
  script: "تم ببرنامج نصي، ولم تؤكده الخدمة",
  unconfirmed: "غير مؤكَّد",
  title: {
    proven: "السجل يُظهر أنه تم",
    script: "لم تؤكده الخدمة",
    unconfirmed: "السجل لا يُظهره",
  },
  explain: {
    proven: "أجرى البوت {{name}} هذه العمليات، ونجحت.",
    script:
      "استخدم البوت {{name}} برنامجًا نصيًا أو صفحة ويب. تم التنفيذ، لكن الخدمة نفسها لم تقل إن الأمر قد تم.",
    unconfirmed: "يقول البوت {{name}} إن هذا قد تم، لكن لا توجد عملية ناجحة تسنده.",
  },
  said: "ما قاله {{name}}",
  open: "فتح في {{site}}",
  number: "الرقم: {{number}}",
  check: "التحقّق",
  ask: "تحقّق من الخدمة نفسها هل تم هذا فعلًا، وأخبرني بما تجد. لا تنفّذه مرة أخرى قبل أن تعرف:\n\n{{words}}",
  nobodyChecked: "لم يتحقّق أحد من هذا.",
};
