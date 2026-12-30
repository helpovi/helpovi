import type { Translated } from "../../translation";

export const steps: Translated = {
  command: {
    running: "ينفّذ أمرًا",
    done: "نفّذ أمرًا",
    failed: "لم يكتمل تنفيذ الأمر",
  },
  read: {
    running: "يقرأ",
    done: "قرأ",
    failed: "تعذّرت القراءة",
  },
  write: {
    running: "يكتب",
    done: "كتب",
    failed: "تعذّرت الكتابة",
  },
  edit: {
    running: "يعدّل",
    done: "عدّل",
    failed: "تعذّر التعديل",
  },
  searchFiles: {
    running: "يبحث في الملفات",
    done: "بحث في الملفات",
    failed: "لم يكتمل البحث في الملفات",
  },
  webSearch: {
    running: "يبحث في الويب",
    done: "بحث في الويب",
    failed: "لم يكتمل البحث في الويب",
  },
  webRead: {
    running: "يقرأ صفحة",
    done: "قرأ صفحة",
    failed: "تعذّرت قراءة الصفحة",
  },
  browser: {
    running: "يستخدم المتصفح",
    done: "استخدم المتصفح",
    failed: "لم يكتمل العمل في المتصفح",
  },
  look: {
    running: "ينظر إلى صورة",
    done: "نظر إلى صورة",
    failed: "تعذّرت رؤية الصورة",
  },
  image: {
    running: "ينشئ صورة",
    done: "أنشأ صورة",
    failed: "تعذّر إنشاء الصورة",
  },
  helpers: {
    running: "يستعين بمساعدين",
    done: "استعان بمساعدين",
    failed: "تعذّرت الاستعانة بمساعدين",
  },
  list: {
    running: "يعمل على قائمة",
    done: "أنجز العمل على قائمة",
    failed: "لم تكتمل القائمة",
  },
  plan: {
    running: "يخطّط",
    done: "حدّث الخطة",
    failed: "تعذّر تحديث الخطة",
  },
  ask: {
    running: "يسألك",
    done: "سألك",
    failed: "تعذّر سؤالك",
  },
  memory: {
    running: "يحفظ في الذاكرة",
    done: "حفظ في الذاكرة",
    failed: "تعذّر الحفظ في الذاكرة",
  },
  knowHow: {
    running: "يبحث عن طريقة التنفيذ",
    done: "بحث عن طريقة التنفيذ",
    failed: "تعذّر البحث عن الطريقة",
  },
  skill: {
    running: "يدوّن طريقة القيام بذلك",
    done: "دوّن طريقة القيام بذلك",
    failed: "تعذّر تدوينها",
  },
  code: {
    running: "يشغّل كودًا",
    done: "شغّل كودًا",
    failed: "لم يكتمل تشغيل الكود",
  },
  chats: {
    running: "يبحث في المحادثات السابقة",
    done: "بحث في المحادثات السابقة",
    failed: "لم يكتمل البحث في المحادثات",
  },
  routine: {
    running: "يُعدّ روتينًا",
    done: "أعدّ روتينًا",
    failed: "تعذّر إعداد الروتين",
  },
  board: {
    running: "يحدّث اللوحة",
    done: "حدّث اللوحة",
    failed: "تعذّر تحديث اللوحة",
  },
  audio: {
    running: "يسجّل صوتًا",
    done: "سجّل صوتًا",
    failed: "تعذّر تسجيل الصوت",
  },
  message: {
    running: "يرسل رسالة",
    done: "أرسل رسالة",
    failed: "لم تُرسل الرسالة",
  },
  findTool: {
    running: "يبحث عن أداة",
    done: "وجد أداة",
    failed: "لم يجد أداة",
  },
  computer: {
    running: "يستخدم الكمبيوتر",
    done: "استخدم الكمبيوتر",
    failed: "لم يستجب الكمبيوتر",
  },
  connect: {
    running: "يتحقّق من خدمة مرتبطة",
    done: "تحقّق من خدمة مرتبطة",
    failed: "تعذّر التحقق من الخدمة المرتبطة",
  },
  takeover: {
    running: "يطلب منك تولّي التحكم",
    done: "طلب منك تولّي التحكم",
    failed: "تعذّر طلب تولّيك التحكم",
  },
  review: {
    running: "يطلب مراجعتك",
    done: "طلب مراجعتك",
    failed: "تعذّر طلب مراجعتك",
  },
  secret: {
    running: "يطلب مفتاحًا أو كلمة مرور",
    done: "طلب مفتاحًا أو كلمة مرور",
    failed: "تعذّر طلب المفتاح أو كلمة المرور",
  },
  scan: {
    running: "يطلب مسح رمز",
    done: "طلب مسح رمز",
    failed: "تعذّر طلب مسح الرمز",
  },
  settings: {
    running: "يقترح إعدادات",
    done: "اقترح إعدادات",
    failed: "تعذّر اقتراح الإعدادات",
  },
  share: {
    running: "يسأل هل يمكن أن يعرف آخرون",
    done: "سأل هل يمكن أن يعرف آخرون",
    failed: "تعذّر السؤال عن معرفة الآخرين",
  },
  checkReply: {
    running: "يراجع شكل الرد",
    done: "راجع شكل الرد",
    failed: "تعذّرت مراجعة شكل الرد",
  },
  workspace: {
    running: "يعمل في مساحة العمل",
    done: "عمل في مساحة العمل",
    failed: "تعذّر القيام بذلك في مساحة العمل",
  },
  newBot: {
    running: "يُعدّ بوتًا",
    done: "أعدّ بوتًا",
    failed: "تعذّر إعداد البوت",
  },
  decision: {
    running: "يسجّل قرارًا",
    done: "سجّل قرارًا",
    failed: "تعذّر تسجيل القرار",
  },
  bring: {
    running: "يحضره إليك",
    done: "أحضره إليك",
    failed: "تعذّر إحضاره إليك",
  },
  precedent: {
    running: "يطّلع على قرارات سابقة",
    done: "اطّلع على قرارات سابقة",
    failed: "تعذّر الاطلاع على القرارات السابقة",
  },
  goal: {
    running: "يحدّث هدفًا",
    done: "حدّث هدفًا",
    failed: "تعذّر تحديث الهدف",
  },
  report: {
    running: "ينشر تقريرًا",
    done: "نشر تقريرًا",
    failed: "تعذّر نشر التقرير",
  },
  react: {
    running: "يتفاعل مع رسالة",
    done: "تفاعل مع رسالة",
    failed: "تعذّر التفاعل مع الرسالة",
  },
  video: {
    running: "يُعدّ فيديو",
    done: "أعدّ فيديو",
    failed: "تعذّر إعداد الفيديو",
  },
  other: {
    running: "يعمل",
    done: "عمل على ذلك",
    failed: "لم يكتمل",
  },
};
