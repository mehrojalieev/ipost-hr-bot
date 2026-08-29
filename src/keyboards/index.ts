import { InlineKeyboard, Keyboard } from "grammy";
import { localize, Vacancy } from "../data/vacancies";
import { company } from "../data/company";
import { Lang, t } from "../lib/i18n";

// Pastdagi doimiy tugmalar (reply keyboard) — tilга mos
export function mainReplyKeyboard(lang: Lang): Keyboard {
  const d = t(lang);
  return new Keyboard()
    .text(d.btnVacancies)
    .row()
    .text(d.btnAbout)
    .text(d.btnContact)
    .row()
    .text(d.btnMyApps)
    .text(d.btnSearch)
    .row()
    .text(d.btnLang)
    .resized()
    .persistent();
}

// hears uchun — har ikkala tildagi tugma matnlari
export const BTN = {
  vacancies: [t("uz").btnVacancies, t("ru").btnVacancies],
  about: [t("uz").btnAbout, t("ru").btnAbout],
  contact: [t("uz").btnContact, t("ru").btnContact],
  myApps: [t("uz").btnMyApps, t("ru").btnMyApps],
  search: [t("uz").btnSearch, t("ru").btnSearch],
  lang: [t("uz").btnLang, t("ru").btnLang],
  cancel: [t("uz").btnCancel, t("ru").btnCancel],
  skipResume: [t("uz").btnSkipResume, t("ru").btnSkipResume],
};

// Til tanlash (inline)
export function languageKeyboard(): InlineKeyboard {
  return new InlineKeyboard()
    .text("🇺🇿 O'zbekcha", "lang:uz")
    .text("🇷🇺 Русский", "lang:ru");
}

// Asosiy menyu (inline) — "Bosh menyu" navigatsiyasi uchun
export function mainMenu(lang: Lang): InlineKeyboard {
  const d = t(lang);
  return new InlineKeyboard()
    .text(d.btnVacancies, "vacancies")
    .row()
    .text(d.btnAbout, "about")
    .text(d.btnContact, "contact");
}

// Vakansiyalar ro'yxati (inline) — lokalizatsiyalangan sarlavhalar
export function vacanciesList(lang: Lang, vacancies: Vacancy[]): InlineKeyboard {
  const kb = new InlineKeyboard();
  for (const v of vacancies) {
    kb.text(`${v.emoji} ${localize(v, lang).title}`, `vac:${v.id}`).row();
  }
  kb.text(t(lang).btnBackMenu, "menu");
  return kb;
}

// Bitta vakansiya kartasi ostidagi tugmalar
export function vacancyDetail(lang: Lang, vacancyId: string): InlineKeyboard {
  const d = t(lang);
  return new InlineKeyboard()
    .text(d.btnApply, `apply:${vacancyId}`)
    .row()
    .text(d.btnBackVacancies, "vacancies")
    .text(d.btnBackMenu, "menu");
}

export function backToMenu(lang: Lang): InlineKeyboard {
  return new InlineKeyboard().text(t(lang).btnBackMenu, "menu");
}

// "Biz haqimizda" ostidagi tugmalar — vebsayt (URL) + bosh menyu
export function aboutKeyboard(lang: Lang): InlineKeyboard {
  return new InlineKeyboard()
    .url(t(lang).btnWebsite, company.site)
    .row()
    .text(t(lang).btnBackMenu, "menu");
}

// Telefon so'rash (reply keyboard)
export function requestPhone(lang: Lang): Keyboard {
  return new Keyboard()
    .requestContact(t(lang).btnSendPhone)
    .row()
    .text(t(lang).btnCancel)
    .resized()
    .oneTime();
}

// Anketani bekor qilish (reply keyboard)
export function cancelKeyboard(lang: Lang): Keyboard {
  return new Keyboard().text(t(lang).btnCancel).resized().oneTime();
}

// Rezyume bosqichi (reply keyboard)
export function resumeKeyboard(lang: Lang): Keyboard {
  return new Keyboard()
    .text(t(lang).btnSkipResume)
    .row()
    .text(t(lang).btnCancel)
    .resized()
    .oneTime();
}

// HR guruhidagi ariza xabari ostidagi tugmalar
export function hrNotificationKeyboard(user: {
  username?: string;
}): InlineKeyboard {
  const kb = new InlineKeyboard();
  if (user.username) {
    kb.url("💬 Yozish", `https://t.me/${user.username}`);
  }
  kb.text("✅ Ko'rildi", `seen:${user.username || "-"}`);
  return kb;
}

// "Ko'rildi" bosilgandan keyingi (o'zgargan) tugmalar
export function hrSeenKeyboard(username: string): InlineKeyboard {
  const kb = new InlineKeyboard();
  if (username && username !== "-") {
    kb.url("💬 Yozish", `https://t.me/${username}`);
  }
  kb.text("👁 Ko'rilgan", "noop");
  return kb;
}

// Tasdiqlash (inline)
export function confirmKeyboard(lang: Lang): InlineKeyboard {
  return new InlineKeyboard()
    .text(t(lang).btnSubmit, "submit")
    .text(t(lang).btnCancel, "cancel");
}
