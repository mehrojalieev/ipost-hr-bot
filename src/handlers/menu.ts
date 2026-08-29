import { Composer } from "grammy";
import { BotContext } from "../session";
import {
  mainMenu,
  mainReplyKeyboard,
  vacanciesList,
  vacancyDetail,
  backToMenu,
  aboutKeyboard,
  languageKeyboard,
  cancelKeyboard,
  BTN,
} from "../keyboards";
import {
  welcomeText,
  aboutText,
  contactText,
  vacanciesIntro,
  vacancyCard,
  helpText,
  myApplicationsText,
} from "../lib/texts";
import { getActiveVacancies, getVacancyById } from "../data/vacancies";
import { Lang, t } from "../lib/i18n";

export const menu = new Composer<BotContext>();

// ---------- /start ----------
menu.command("start", async (ctx) => {
  ctx.session.step = "idle";
  ctx.session.draft = {};
  const lang = ctx.session.lang;
  await ctx.reply(welcomeText(lang, ctx.from?.first_name), {
    parse_mode: "HTML",
    reply_markup: mainReplyKeyboard(lang),
  });
});

// ---------- Til ----------
menu.command("til", async (ctx) => {
  await ctx.reply(t(ctx.session.lang).chooseLanguage, {
    reply_markup: languageKeyboard(),
  });
});

menu.callbackQuery(/^lang:(uz|ru)$/, async (ctx) => {
  await ctx.answerCallbackQuery();
  const lang = ctx.match[1] as Lang;
  ctx.session.lang = lang;
  ctx.session.step = "idle";
  await ctx.editMessageText(t(lang).langChanged);
  await ctx.reply(welcomeText(lang, ctx.from?.first_name), {
    parse_mode: "HTML",
    reply_markup: mainReplyKeyboard(lang),
  });
});

// ---------- Buyruq-yorliqlar ----------
menu.command("vakansiyalar", (ctx) => showVacancies(ctx));
menu.command("aloqa", (ctx) => showContact(ctx));
menu.command("help", async (ctx) => {
  await ctx.reply(helpText(ctx.session.lang), {
    parse_mode: "HTML",
    reply_markup: backToMenu(ctx.session.lang),
  });
});

// ---------- Pastdagi tugmalar (faqat anketada bo'lmaganda) ----------
menu.hears(BTN.lang, async (ctx, next) => {
  if (ctx.session.step !== "idle") return next();
  await ctx.reply(t(ctx.session.lang).chooseLanguage, {
    reply_markup: languageKeyboard(),
  });
});

menu.hears(BTN.vacancies, async (ctx, next) => {
  if (ctx.session.step !== "idle") return next();
  await showVacancies(ctx);
});

menu.hears(BTN.about, async (ctx, next) => {
  if (ctx.session.step !== "idle") return next();
  await ctx.reply(aboutText(ctx.session.lang), {
    parse_mode: "HTML",
    link_preview_options: { is_disabled: true },
    reply_markup: aboutKeyboard(ctx.session.lang),
  });
});

menu.hears(BTN.contact, async (ctx, next) => {
  if (ctx.session.step !== "idle") return next();
  await showContact(ctx);
});

menu.hears(BTN.myApps, async (ctx, next) => {
  if (ctx.session.step !== "idle") return next();
  await ctx.reply(
    myApplicationsText(ctx.session.lang, ctx.session.myApplications),
    { parse_mode: "HTML", reply_markup: backToMenu(ctx.session.lang) }
  );
});

menu.hears(BTN.search, async (ctx, next) => {
  if (ctx.session.step !== "idle") return next();
  ctx.session.step = "search";
  await ctx.reply(t(ctx.session.lang).searchPrompt, {
    parse_mode: "HTML",
    reply_markup: cancelKeyboard(ctx.session.lang),
  });
});

// ---------- Inline navigatsiya ----------
menu.callbackQuery("menu", async (ctx) => {
  await ctx.answerCallbackQuery();
  const lang = ctx.session.lang;
  await ctx.editMessageText(welcomeText(lang, ctx.from?.first_name), {
    parse_mode: "HTML",
    reply_markup: mainMenu(lang),
  });
});

menu.callbackQuery("about", async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.editMessageText(aboutText(ctx.session.lang), {
    parse_mode: "HTML",
    link_preview_options: { is_disabled: true },
    reply_markup: aboutKeyboard(ctx.session.lang),
  });
});

menu.callbackQuery("contact", async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.editMessageText(contactText(ctx.session.lang), {
    parse_mode: "HTML",
    reply_markup: backToMenu(ctx.session.lang),
  });
});

menu.callbackQuery("vacancies", async (ctx) => {
  await ctx.answerCallbackQuery();
  const lang = ctx.session.lang;
  const list = await getActiveVacancies();
  await ctx.editMessageText(vacanciesIntro(lang, list.length), {
    parse_mode: "HTML",
    reply_markup: list.length > 0 ? vacanciesList(lang, list) : backToMenu(lang),
  });
});

menu.callbackQuery(/^vac:(.+)$/, async (ctx) => {
  await ctx.answerCallbackQuery();
  const lang = ctx.session.lang;
  const v = await getVacancyById(ctx.match[1]);
  if (!v) {
    const list = await getActiveVacancies();
    await ctx.editMessageText("😔", { reply_markup: vacanciesList(lang, list) });
    return;
  }
  await ctx.editMessageText(vacancyCard(lang, v), {
    parse_mode: "HTML",
    reply_markup: vacancyDetail(lang, v.id),
  });
});

// ---------- Yordamchilar ----------
async function showVacancies(ctx: BotContext) {
  ctx.session.step = "idle";
  const lang = ctx.session.lang;
  const list = await getActiveVacancies();
  await ctx.reply(vacanciesIntro(lang, list.length), {
    parse_mode: "HTML",
    reply_markup: list.length > 0 ? vacanciesList(lang, list) : backToMenu(lang),
  });
}

async function showContact(ctx: BotContext) {
  ctx.session.step = "idle";
  await ctx.reply(contactText(ctx.session.lang), {
    parse_mode: "HTML",
    reply_markup: backToMenu(ctx.session.lang),
  });
}
