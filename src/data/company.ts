// Kompaniya haqidagi mock ma'lumot (UZ/RU). Keyinchalik bazadan/admindan keladi.

export const company = {
  name: "iPOST Jobs",
  site: "https://ipost.uz",
  hr: {
    name: { uz: "Nematova Dildora (HR menejer)", ru: "Нематова Дильдора (HR-менеджер)" },
    phone: "+998 95 832 70 72",
    username: "@hripost",
    workingHours: { uz: "Du–Sha, 09:00–18:00", ru: "Пн–Сб, 09:00–18:00" },
  },
  about: {
    uz: [
      "🏢 <b>iPOST Jobs</b> — logistika va mijozlarga xizmat ko'rsatish sohasida",
      "yetakchi kompaniya. Biz jamoamizni oila deb bilamiz va har bir xodimning",
      "o'sishi uchun sharoit yaratamiz.",
      "",
      "✨ <b>Nega aynan biz?</b>",
      "• Rasmiy ish va o'z vaqtida oylik",
      "• Do'stona va professional jamoa",
      "• Karyera o'sishi va bepul o'qitish",
      "• Qulay ish jadvali",
      "",
      "📍 Manzil: Toshkent sh., Yakkasaroy tumani",
      "🕘 Ish vaqti: Du–Sha, 09:00–18:00",
      "🌐 Vebsayt: <a href=\"https://ipost.uz\">ipost.uz</a>",
    ].join("\n"),
    ru: [
      "🏢 <b>iPOST Jobs</b> — ведущая компания в сфере логистики и",
      "клиентского сервиса. Мы считаем команду семьёй и создаём условия",
      "для роста каждого сотрудника.",
      "",
      "✨ <b>Почему мы?</b>",
      "• Официальная работа и своевременная зарплата",
      "• Дружная и профессиональная команда",
      "• Карьерный рост и бесплатное обучение",
      "• Удобный график работы",
      "",
      "📍 Адрес: г. Ташкент, Яккасарайский район",
      "🕘 Часы работы: Пн–Сб, 09:00–18:00",
      "🌐 Веб-сайт: <a href=\"https://ipost.uz\">ipost.uz</a>",
    ].join("\n"),
  },
};
