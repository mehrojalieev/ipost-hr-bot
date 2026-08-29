import { company } from "../data/company";
import { localize, Vacancy } from "../data/vacancies";
import { ApplicationDraft, SavedApplication } from "../session";
import { Lang, t } from "./i18n";

const DIVIDER = "➖➖➖➖➖➖➖➖➖➖";

export function progressBar(lang: Lang, step: number, total: number): string {
  return t(lang).progress(step, total);
}

export function welcomeText(lang: Lang, firstName?: string): string {
  return t(lang).welcome(firstName ? escapeHtml(firstName) : undefined);
}

export function aboutText(lang: Lang): string {
  return company.about[lang];
}

export function contactText(lang: Lang): string {
  const d = t(lang);
  return [
    d.contactTitle,
    "",
    DIVIDER,
    "",
    `🧕  <b>${escapeHtml(company.hr.name[lang])}</b>`,
    `📞  ${d.contactPhone}: <b>${escapeHtml(company.hr.phone)}</b>`,
    `✈️  ${d.contactTg}: ${escapeHtml(company.hr.username)}`,
    `🕘  ${d.contactHours}: ${escapeHtml(company.hr.workingHours[lang])}`,
    "",
    DIVIDER,
    "",
    d.contactFooter,
  ].join("\n");
}

export function vacanciesIntro(lang: Lang, count: number): string {
  const d = t(lang);
  if (count === 0) return d.noVacancies;
  return [d.vacanciesTitle, "", DIVIDER, "", d.vacanciesCount(count)].join("\n");
}

export function vacancyCard(lang: Lang, v: Vacancy): string {
  const d = t(lang);
  const c = localize(v, lang);
  return [
    `${v.emoji} <b>${escapeHtml(c.title)}</b>`,
    "",
    DIVIDER,
    "",
    `🏬  <b>${d.vDepartment}:</b> ${escapeHtml(c.department)}`,
    `🕒  <b>${d.vEmployment}:</b> ${escapeHtml(c.employment)}`,
    `💰  <b>${d.vSalary}:</b> ${escapeHtml(c.salary)}`,
    `📍  <b>${d.vLocation}:</b> ${escapeHtml(c.location)}`,
    "",
    `📝  <b>${d.vDescription}:</b>`,
    escapeHtml(c.description),
    "",
    `✅  <b>${d.vRequirements}:</b>`,
    ...c.requirements.map((r) => `   •  ${escapeHtml(r)}`),
    "",
    DIVIDER,
    "",
    d.applyHint,
  ].join("\n");
}

export function applicationSummary(
  lang: Lang,
  v: Vacancy,
  draft: ApplicationDraft
): string {
  const d = t(lang);
  const c = localize(v, lang);
  return [
    d.summaryTitle,
    "",
    DIVIDER,
    "",
    `${v.emoji}  <b>${d.sLavozim}:</b> ${escapeHtml(c.title)}`,
    `👤  <b>${d.sName}:</b> ${escapeHtml(draft.name || "—")}`,
    `📱  <b>${d.sPhone}:</b> ${escapeHtml(draft.phone || "—")}`,
    `🎂  <b>${d.sAge}:</b> ${escapeHtml(draft.age || "—")}`,
    `💼  <b>${d.sExp}:</b> ${escapeHtml(draft.experience || "—")}`,
    `📎  <b>${d.sResume}:</b> ${draft.resumeFileId ? d.resumeAttached : d.resumeNone}`,
    "",
    DIVIDER,
    "",
    d.summaryFooter,
  ].join("\n");
}

// HR guruhiga tushadigan xabar (HR uchun — o'zbekcha, uz kontenti)
export function hrNotification(
  v: Vacancy,
  draft: ApplicationDraft,
  user: { id: number; username?: string; firstName?: string },
  lang: Lang
): string {
  const c = v.uz;
  const uname = user.username ? `@${escapeHtml(user.username)}` : "—";
  const time = formatDate(Date.now(), "uz");
  const LINE = "━━━━━━━━━━━━━━━━━━━━";
  return [
    "🆕  <b>YANGI ARIZA</b>",
    LINE,
    `${v.emoji}  <b>${escapeHtml(c.title)}</b>`,
    `<i>${escapeHtml(c.department)} · ${escapeHtml(c.salary)}</i>`,
    "",
    `👤  <b>${escapeHtml(draft.name || "—")}</b>${draft.age ? ` · ${escapeHtml(draft.age)} yosh` : ""}`,
    `📞  ${escapeHtml(draft.phone || "—")}`,
    `✈️  ${uname}`,
    `💬  <b>Tajriba:</b> ${escapeHtml(draft.experience || "—")}`,
    "",
    LINE,
    `🕗  ${time}   ·   🌐  ${lang.toUpperCase()}`,
    draft.resumeFileId ? "📎  Rezyume biriktirilgan  ⬇️" : "📎  Rezyume: yo‘q",
  ].join("\n");
}

export function myApplicationsText(
  lang: Lang,
  apps: SavedApplication[]
): string {
  const d = t(lang);
  if (apps.length === 0) {
    return [d.myAppsTitle, "", d.myAppsEmpty].join("\n");
  }
  const lines = [d.myAppsTitle, "", DIVIDER, "", d.myAppsCount(apps.length), ""];
  apps
    .slice()
    .reverse()
    .forEach((a, i) => {
      lines.push(
        `${i + 1}. <b>${escapeHtml(a.vacancyTitle)}</b>`,
        `    ${d.statusPending} · ${formatDate(a.createdAt, lang)}`,
        ""
      );
    });
  return lines.join("\n").trimEnd();
}

function formatDate(ts: number, lang: Lang): string {
  const dt = new Date(ts);
  const monthsUz = [
    "yan", "fev", "mar", "apr", "may", "iyn",
    "iyl", "avg", "sen", "okt", "noy", "dek",
  ];
  const monthsRu = [
    "янв", "фев", "мар", "апр", "май", "июн",
    "июл", "авг", "сен", "окт", "ноя", "дек",
  ];
  const m = (lang === "ru" ? monthsRu : monthsUz)[dt.getMonth()];
  const hh = String(dt.getHours()).padStart(2, "0");
  const mm = String(dt.getMinutes()).padStart(2, "0");
  return `${dt.getDate()}-${m}, ${hh}:${mm}`;
}

export function helpText(lang: Lang): string {
  return t(lang).help;
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
