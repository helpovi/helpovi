import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "מאומת",
  script: "בוצע בסקריפט, השירות לא אימת",
  unconfirmed: "לא אומת",
  title: {
    proven: "הרשומות מראות שזה בוצע",
    script: "השירות לא אימת את זה",
    unconfirmed: "זה לא מופיע ברשומות",
  },
  explain: {
    proven: "הבוט {{name}} ביצע את הקריאות האלה, והן הצליחו.",
    script:
      "הבוט {{name}} השתמש בסקריפט או בדף אינטרנט. הוא רץ, אבל השירות עצמו לא אמר שהדבר בוצע.",
    unconfirmed: "הבוט {{name}} אומר שזה בוצע, אבל אין מאחורי זה אף קריאה מוצלחת.",
  },
  said: "מה אמר הבוט {{name}}",
  open: "פתיחה ב-{{site}}",
  number: "מספר: {{number}}",
  check: "בדיקה",
  ask: "בדוק בשירות עצמו אם זה באמת בוצע, וספר לי מה מצאת. אל תבצע שוב לפני שתדע:\n\n{{words}}",
  nobodyChecked: "אף אחד לא בדק את זה.",
};
