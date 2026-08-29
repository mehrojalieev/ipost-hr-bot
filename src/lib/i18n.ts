// Ikki tilli (UZ/RU) matnlar. Barcha bot matnlari shu yerda.

export type Lang = "uz" | "ru";

export const LANGS: Lang[] = ["uz", "ru"];

type Dict = {
  // Til
  chooseLanguage: string;
  langChanged: string;
  // Menyu tugmalari
  btnVacancies: string;
  btnAbout: string;
  btnContact: string;
  btnMyApps: string;
  btnSearch: string;
  btnLang: string;
  btnBackMenu: string;
  btnBackVacancies: string;
  btnWebsite: string;
  // Umumiy
  welcome: (name?: string) => string;
  // Vakansiyalar
  vacanciesTitle: string;
  vacanciesCount: (n: number) => string;
  noVacancies: string;
  selectVacancy: string;
  vDepartment: string;
  vEmployment: string;
  vSalary: string;
  vLocation: string;
  vDescription: string;
  vRequirements: string;
  applyHint: string;
  btnApply: string;
  // Qidiruv
  searchPrompt: string;
  searchNoResults: string;
  searchResults: (n: number) => string;
  // Aloqa
  contactTitle: string;
  contactHr: string;
  contactPhone: string;
  contactTg: string;
  contactHours: string;
  contactFooter: string;
  // Yordam
  help: string;
  // Anketa
  applyIntro: (title: string) => string;
  stepName: string;
  stepPhone: string;
  stepAge: string;
  stepExp: string;
  stepResume: string;
  btnSendPhone: string;
  btnSkipResume: string;
  btnCancel: string;
  askNameAgain: string;
  askPhoneAgain: string;
  askAgeAgain: string;
  askExpAgain: string;
  askResumeAgain: string;
  received: string;
  summaryTitle: string;
  sLavozim: string;
  sName: string;
  sPhone: string;
  sAge: string;
  sExp: string;
  sResume: string;
  resumeAttached: string;
  resumeNone: string;
  summaryFooter: string;
  btnSubmit: string;
  applyCancelled: string;
  applySuccess: string;
  applyError: string;
  backToMenu: string;
  // Mening arizalarim
  myAppsTitle: string;
  myAppsEmpty: string;
  myAppsCount: (n: number) => string;
  statusPending: string;
  // Progress
  progress: (step: number, total: number) => string;
};

function bar(step: number, total: number): string {
  return "▰".repeat(step) + "▱".repeat(Math.max(0, total - step)) + `  <b>${step}/${total}</b>`;
}

const uz: Dict = {
  chooseLanguage: "🌐 Tilni tanlang / Выберите язык:",
  langChanged: "✅ Til o'zbekchaga o'zgartirildi.",
  btnVacancies: "💼 Vakansiyalar",
  btnAbout: "🏢 Biz haqimizda",
  btnContact: "☎️ HR bilan bog'lanish",
  btnMyApps: "📋 Mening arizalarim",
  btnSearch: "🔎 Qidirish",
  btnLang: "🌐 Til / Язык",
  btnBackMenu: "🏠 Bosh menyu",
  btnBackVacancies: "⬅️ Vakansiyalar",
  btnWebsite: "🌐 Vebsaytga o'tish",
  welcome: (name) =>
    [
      name ? `Assalomu alaykum, <b>${name}</b>! 👋` : "Assalomu alaykum! 👋",
      "",
      "<b>iPOST Jobs</b> — vakansiya va ish platformasiga xush kelibsiz!",
      "",
      "Ushbu bot orqali siz:",
      "💼 Ochiq vakansiyalarni ko'rish va ariza topshirish,",
      "📋 O'z arizalaringiz holatini kuzatish,",
      "☎️ HR bo'limi bilan bog'lanish imkoniga egasiz.",
      "",
      "Pastdagi tugmalardan foydalaning 👇",
    ].join("\n"),
  vacanciesTitle: "💼 <b>Ochiq vakansiyalar</b>",
  vacanciesCount: (n) => `Hozirda <b>${n} ta</b> ish o'rni mavjud. Birini tanlang 👇`,
  noVacancies: "😔 Hozircha ochiq vakansiyalar yo'q. Keyinroq urinib ko'ring.",
  selectVacancy: "Batafsil ma'lumot uchun vakansiyani tanlang 👇",
  vDepartment: "Bo'lim",
  vEmployment: "Bandlik",
  vSalary: "Maosh",
  vLocation: "Manzil",
  vDescription: "Ish tavsifi",
  vRequirements: "Talablar",
  applyHint: "Ushbu lavozimga qiziqsangiz — <b>Ariza topshirish</b> tugmasini bosing 👇",
  btnApply: "✅ Ariza topshirish",
  searchPrompt: "🔎 Qidiruv so'zini yozing (lavozim yoki bo'lim nomi):",
  searchNoResults: "😔 Hech narsa topilmadi. Boshqa so'z bilan urinib ko'ring.",
  searchResults: (n) => `🔎 <b>${n} ta</b> natija topildi:`,
  contactTitle: "☎️ <b>HR bo'limi bilan bog'lanish</b>",
  contactHr: "HR menejer",
  contactPhone: "Telefon",
  contactTg: "Telegram",
  contactHours: "Ish vaqti",
  contactFooter: "Savollaringiz bo'lsa — bemalol murojaat qiling! 🙌",
  help: [
    "ℹ️ <b>Yordam</b>",
    "",
    "/start — Bosh menyu",
    "/vakansiyalar — Ochiq vakansiyalar",
    "/aloqa — HR bilan bog'lanish",
    "/til — Tilni o'zgartirish",
    "/help — Yordam",
  ].join("\n"),
  applyIntro: (title) =>
    `📝 <b>${title}</b> lavozimiga ariza\n\nAnketani birgalikda to'ldiramiz (5 qadam). Istalgan payt <b>❌ Bekor qilish</b> bilan to'xtatishingiz mumkin.`,
  stepName: "👤 <b>Ism va familiyangizni</b> yozing:",
  stepPhone: "📱 <b>Telefon raqamingizni</b> yuboring yoki yozing:",
  stepAge: "🎂 <b>Yoshingizni</b> yozing (masalan: 22):",
  stepExp: "💼 <b>Ish tajribangiz</b> haqida qisqacha yozing (bo'lmasa \"yo'q\"):",
  stepResume:
    "📎 <b>Rezyumengizni</b> yuboring (PDF, Word yoki rasm), yoki tugmani bosing:",
  btnSendPhone: "📱 Raqamni yuborish",
  btnSkipResume: "⏭ Rezyumesiz davom etish",
  btnCancel: "❌ Bekor qilish",
  askNameAgain: "Iltimos, ism-familiyangizni to'liq yozing:",
  askPhoneAgain: "Iltimos, telefon raqamingizni yuboring yoki yozing:",
  askAgeAgain: "Iltimos, yoshingizni raqamda yozing (masalan: 22):",
  askExpAgain: "Iltimos, tajribangiz haqida yozing (yoki \"yo'q\"):",
  askResumeAgain:
    "Iltimos, rezyumeni fayl/rasm ko'rinishida yuboring yoki \"Rezyumesiz davom etish\" tugmasini bosing:",
  received: "Rahmat! Ma'lumotlar qabul qilindi.",
  summaryTitle: "📋 <b>Arizangizni tekshiring</b>",
  sLavozim: "Lavozim",
  sName: "Ism-familiya",
  sPhone: "Telefon",
  sAge: "Yosh",
  sExp: "Tajriba",
  sResume: "Rezyume",
  resumeAttached: "biriktirilgan ✅",
  resumeNone: "yo'q",
  summaryFooter: "Ma'lumotlar to'g'ri bo'lsa — <b>Yuborish</b> tugmasini bosing.",
  btnSubmit: "✅ Yuborish",
  applyCancelled: "❌ Ariza bekor qilindi.",
  applySuccess:
    "✅ <b>Arizangiz muvaffaqiyatli yuborildi!</b>\n\nHR bo'limimiz tez orada siz bilan bog'lanadi. E'tiboringiz uchun rahmat! 🙌",
  applyError:
    "⚠️ Arizani saqlashda vaqtinchalik xatolik. Iltimos, birozdan so'ng qayta urinib ko'ring.",
  backToMenu: "Bosh menyuga qaytish uchun 👇",
  myAppsTitle: "📋 <b>Mening arizalarim</b>",
  myAppsEmpty:
    "Siz hali ariza topshirmagansiz.\n💼 <b>Vakansiyalar</b> bo'limidan ariza topshiring.",
  myAppsCount: (n) => `Jami <b>${n} ta</b> ariza topshirgansiz:`,
  statusPending: "🕓 Ko'rib chiqilmoqda",
  progress: bar,
};

const ru: Dict = {
  chooseLanguage: "🌐 Tilni tanlang / Выберите язык:",
  langChanged: "✅ Язык изменён на русский.",
  btnVacancies: "💼 Вакансии",
  btnAbout: "🏢 О нас",
  btnContact: "☎️ Связаться с HR",
  btnMyApps: "📋 Мои заявки",
  btnSearch: "🔎 Поиск",
  btnLang: "🌐 Til / Язык",
  btnBackMenu: "🏠 Главное меню",
  btnBackVacancies: "⬅️ Вакансии",
  btnWebsite: "🌐 Перейти на сайт",
  welcome: (name) =>
    [
      name ? `Здравствуйте, <b>${name}</b>! 👋` : "Здравствуйте! 👋",
      "",
      "<b>iPOST Jobs</b> — платформа вакансий и работы. Добро пожаловать!",
      "",
      "С помощью этого бота вы можете:",
      "💼 Просматривать вакансии и подавать заявки,",
      "📋 Отслеживать статус своих заявок,",
      "☎️ Связаться с отделом HR.",
      "",
      "Используйте кнопки ниже 👇",
    ].join("\n"),
  vacanciesTitle: "💼 <b>Открытые вакансии</b>",
  vacanciesCount: (n) => `Сейчас доступно <b>${n}</b> вакансий. Выберите одну 👇`,
  noVacancies: "😔 Пока нет открытых вакансий. Загляните позже.",
  selectVacancy: "Выберите вакансию для подробностей 👇",
  vDepartment: "Отдел",
  vEmployment: "Занятость",
  vSalary: "Зарплата",
  vLocation: "Адрес",
  vDescription: "Описание",
  vRequirements: "Требования",
  applyHint: "Если интересует — нажмите кнопку <b>Подать заявку</b> 👇",
  btnApply: "✅ Подать заявку",
  searchPrompt: "🔎 Введите слово для поиска (название вакансии или отдела):",
  searchNoResults: "😔 Ничего не найдено. Попробуйте другое слово.",
  searchResults: (n) => `🔎 Найдено <b>${n}</b> результатов:`,
  contactTitle: "☎️ <b>Связь с отделом HR</b>",
  contactHr: "HR-менеджер",
  contactPhone: "Телефон",
  contactTg: "Telegram",
  contactHours: "Часы работы",
  contactFooter: "Есть вопросы — обращайтесь! 🙌",
  help: [
    "ℹ️ <b>Помощь</b>",
    "",
    "/start — Главное меню",
    "/vakansiyalar — Вакансии",
    "/aloqa — Связаться с HR",
    "/til — Сменить язык",
    "/help — Помощь",
  ].join("\n"),
  applyIntro: (title) =>
    `📝 Заявка на вакансию <b>${title}</b>\n\nЗаполним анкету вместе (5 шагов). В любой момент можно остановиться кнопкой <b>❌ Отменить</b>.`,
  stepName: "👤 Напишите <b>ваше имя и фамилию</b>:",
  stepPhone: "📱 Отправьте или напишите <b>ваш номер телефона</b>:",
  stepAge: "🎂 Напишите <b>ваш возраст</b> (например: 22):",
  stepExp: "💼 Кратко напишите об <b>опыте работы</b> (если нет — «нет»):",
  stepResume:
    "📎 Отправьте <b>резюме</b> (PDF, Word или фото), либо нажмите кнопку:",
  btnSendPhone: "📱 Отправить номер",
  btnSkipResume: "⏭ Продолжить без резюме",
  btnCancel: "❌ Отменить",
  askNameAgain: "Пожалуйста, напишите имя и фамилию полностью:",
  askPhoneAgain: "Пожалуйста, отправьте или напишите номер телефона:",
  askAgeAgain: "Пожалуйста, укажите возраст числом (например: 22):",
  askExpAgain: "Пожалуйста, напишите об опыте (или «нет»):",
  askResumeAgain:
    "Пожалуйста, отправьте резюме файлом/фото или нажмите «Продолжить без резюме»:",
  received: "Спасибо! Данные приняты.",
  summaryTitle: "📋 <b>Проверьте вашу заявку</b>",
  sLavozim: "Вакансия",
  sName: "Имя и фамилия",
  sPhone: "Телефон",
  sAge: "Возраст",
  sExp: "Опыт",
  sResume: "Резюме",
  resumeAttached: "прикреплено ✅",
  resumeNone: "нет",
  summaryFooter: "Если всё верно — нажмите кнопку <b>Отправить</b>.",
  btnSubmit: "✅ Отправить",
  applyCancelled: "❌ Заявка отменена.",
  applySuccess:
    "✅ <b>Ваша заявка успешно отправлена!</b>\n\nОтдел HR скоро свяжется с вами. Спасибо за внимание! 🙌",
  applyError:
    "⚠️ Временная ошибка при сохранении заявки. Пожалуйста, попробуйте ещё раз чуть позже.",
  backToMenu: "Вернуться в главное меню 👇",
  myAppsTitle: "📋 <b>Мои заявки</b>",
  myAppsEmpty:
    "Вы ещё не подавали заявок.\nПодайте заявку в разделе 💼 <b>Вакансии</b>.",
  myAppsCount: (n) => `Всего вы подали <b>${n}</b> заявок:`,
  statusPending: "🕓 На рассмотрении",
  progress: bar,
};

const DICT: Record<Lang, Dict> = { uz, ru };

export function t(lang: Lang): Dict {
  return DICT[lang] || uz;
}
