import { Composer, InlineKeyboard } from "grammy";
import { BotContext } from "../session";
import {
  getVacancyById,
  localize,
  searchVacancies,
  Vacancy,
} from "../data/vacancies";
import {
  cancelKeyboard,
  requestPhone,
  resumeKeyboard,
  confirmKeyboard,
  mainReplyKeyboard,
  hrNotificationKeyboard,
  BTN,
} from "../keyboards";
import {
  applicationSummary,
  hrNotification,
  welcomeText,
  progressBar,
} from "../lib/texts";
import { t } from "../lib/i18n";
import { config } from "../config";
import { submitApplication } from "../lib/panelApi";

export const application = new Composer<BotContext>();

// "Ariza topshirish" bosilganda — anketani boshlash
application.callbackQuery(/^apply:(.+)$/, async (ctx) => {
  await ctx.answerCallbackQuery();
  const lang = ctx.session.lang;
  const d = t(lang);
  const vacancy = await getVacancyById(ctx.match[1]);
  if (!vacancy) {
    await ctx.reply(d.noVacancies);
    return;
  }
  ctx.session.step = "name";
  ctx.session.draft = { vacancyId: vacancy.id };

  await ctx.reply(
    `${d.applyIntro(localize(vacancy, lang).title)}\n\n${progressBar(lang, 1, 5)}\n\n${d.stepName}`,
    { parse_mode: "HTML", reply_markup: cancelKeyboard(lang) }
  );
});

// Anketa / qidiruv davomidagi javoblar
application.on("message", async (ctx, next) => {
  const step = ctx.session.step;
  if (step === "idle") return next();

  const lang = ctx.session.lang;
  const d = t(lang);
  const text = ctx.message.text?.trim();

  // Bekor qilish — istalgan qadamda
  if (text && BTN.cancel.includes(text)) {
    ctx.session.step = "idle";
    ctx.session.draft = {};
    await ctx.reply(d.applyCancelled, { reply_markup: { remove_keyboard: true } });
    await ctx.reply(welcomeText(lang, ctx.from?.first_name), {
      parse_mode: "HTML",
      reply_markup: mainReplyKeyboard(lang),
    });
    return;
  }

  switch (step) {
    // ---- Qidiruv ----
    case "search": {
      ctx.session.step = "idle";
      const results = text ? await searchVacancies(text) : [];
      if (results.length === 0) {
        await ctx.reply(d.searchNoResults, {
          reply_markup: mainReplyKeyboard(lang),
        });
        return;
      }
      const kb = new InlineKeyboard();
      for (const v of results) {
        kb.text(`${v.emoji} ${localize(v, lang).title}`, `vac:${v.id}`).row();
      }
      await ctx.reply(d.searchResults(results.length), {
        parse_mode: "HTML",
        reply_markup: kb,
      });
      await ctx.reply("👇", { reply_markup: mainReplyKeyboard(lang) });
      return;
    }

    case "name": {
      if (!text || text.length < 2) {
        await ctx.reply(d.askNameAgain);
        return;
      }
      ctx.session.draft.name = text;
      ctx.session.step = "phone";
      await ctx.reply(`${progressBar(lang, 2, 5)}\n\n${d.stepPhone}`, {
        parse_mode: "HTML",
        reply_markup: requestPhone(lang),
      });
      return;
    }

    case "phone": {
      const phone = ctx.message.contact?.phone_number || text;
      if (!phone) {
        await ctx.reply(d.askPhoneAgain);
        return;
      }
      ctx.session.draft.phone = phone;
      ctx.session.step = "age";
      await ctx.reply(`${progressBar(lang, 3, 5)}\n\n${d.stepAge}`, {
        parse_mode: "HTML",
        reply_markup: cancelKeyboard(lang),
      });
      return;
    }

    case "age": {
      if (!text || !/^\d{1,2}$/.test(text)) {
        await ctx.reply(d.askAgeAgain);
        return;
      }
      ctx.session.draft.age = text;
      ctx.session.step = "experience";
      await ctx.reply(`${progressBar(lang, 4, 5)}\n\n${d.stepExp}`, {
        parse_mode: "HTML",
        reply_markup: cancelKeyboard(lang),
      });
      return;
    }

    case "experience": {
      if (!text) {
        await ctx.reply(d.askExpAgain);
        return;
      }
      ctx.session.draft.experience = text;
      ctx.session.step = "resume";
      await ctx.reply(`${progressBar(lang, 5, 5)}\n\n${d.stepResume}`, {
        parse_mode: "HTML",
        reply_markup: resumeKeyboard(lang),
      });
      return;
    }

    case "resume": {
      if (text && BTN.skipResume.includes(text)) {
        // rezyumesiz davom
      } else if (ctx.message.document) {
        ctx.session.draft.resumeFileId = ctx.message.document.file_id;
        ctx.session.draft.resumeType = "document";
        ctx.session.draft.resumeName = ctx.message.document.file_name;
        ctx.session.draft.resumeMime = ctx.message.document.mime_type;
      } else if (ctx.message.photo && ctx.message.photo.length > 0) {
        ctx.session.draft.resumeFileId =
          ctx.message.photo[ctx.message.photo.length - 1].file_id;
        ctx.session.draft.resumeType = "photo";
        ctx.session.draft.resumeName = "rezyume.jpg";
        ctx.session.draft.resumeMime = "image/jpeg";
      } else {
        await ctx.reply(d.askResumeAgain);
        return;
      }

      const vacancy = await getVacancyById(ctx.session.draft.vacancyId!);
      if (!vacancy) {
        ctx.session.step = "idle";
        await ctx.reply("/start");
        return;
      }
      ctx.session.step = "confirm";
      await ctx.reply(d.received, { reply_markup: { remove_keyboard: true } });
      await ctx.reply(applicationSummary(lang, vacancy, ctx.session.draft), {
        parse_mode: "HTML",
        reply_markup: confirmKeyboard(lang),
      });
      return;
    }

    default:
      return next();
  }
});

// Tasdiqlash: Yuborish
application.callbackQuery("submit", async (ctx) => {
  await ctx.answerCallbackQuery();
  const lang = ctx.session.lang;
  const d = t(lang);
  if (ctx.session.step !== "confirm") {
    await ctx.reply("/start");
    return;
  }
  const draft = ctx.session.draft;
  const vacancy = await getVacancyById(draft.vacancyId!);
  if (!vacancy) {
    ctx.session.step = "idle";
    return;
  }

  const user = {
    id: ctx.from!.id,
    username: ctx.from?.username,
    firstName: ctx.from?.first_name,
  };

  // 1) Arizani panelga (bazaga) yozamiz — asosiy manba
  const saved = await submitApplication({
    vacancyId: vacancy.id,
    name: draft.name || user.firstName || "—",
    phone: draft.phone || "—",
    age: draft.age,
    experience: draft.experience,
    telegramId: user.id,
    telegramUser: user.username ? `@${user.username}` : "",
    lang,
    resumeFileId: draft.resumeFileId,
    resumeType: draft.resumeType,
    resumeName: draft.resumeName,
    resumeMime: draft.resumeMime,
  });

  if (!saved.ok) {
    // Baza saqlamadi — foydalanuvchini yo'qotmaymiz, qayta urinishga imkon
    await ctx.answerCallbackQuery({ text: d.applyError, show_alert: true });
    return;
  }

  // 2) HR guruhiga tezkor xabar (ping) — ixtiyoriy, xato bo'lsa ariza baribir saqlangan
  await deliverToHr(ctx, vacancy, draft, user, lang);

  // "Mening arizalarim" uchun saqlash (xotirada)
  ctx.session.myApplications.push({
    vacancyId: vacancy.id,
    vacancyTitle: localize(vacancy, lang).title,
    createdAt: Date.now(),
  });

  ctx.session.step = "idle";
  ctx.session.draft = {};

  await ctx.editMessageText(d.applySuccess, { parse_mode: "HTML" });
  await ctx.reply(d.backToMenu, { reply_markup: mainReplyKeyboard(lang) });
});

// Tasdiqlash: Bekor qilish
application.callbackQuery("cancel", async (ctx) => {
  await ctx.answerCallbackQuery();
  const lang = ctx.session.lang;
  ctx.session.step = "idle";
  ctx.session.draft = {};
  await ctx.editMessageText(t(lang).applyCancelled);
  await ctx.reply(t(lang).backToMenu, { reply_markup: mainReplyKeyboard(lang) });
});

// Arizani HR guruhiga yetkazish
async function deliverToHr(
  ctx: BotContext,
  vacancy: Vacancy,
  draft: BotContext["session"]["draft"],
  user: { id: number; username?: string; firstName?: string },
  lang: BotContext["session"]["lang"]
) {
  const text = hrNotification(vacancy, draft, user, lang);

  if (!config.hrChatId) {
    console.log("⚠️  HR_CHAT_ID o'rnatilmagan. Ariza (demo log):\n" + text);
    return;
  }

  try {
    await ctx.api.sendMessage(config.hrChatId, text, {
      parse_mode: "HTML",
      reply_markup: hrNotificationKeyboard(user),
    });
    if (draft.resumeFileId) {
      const caption = `📎 ${draft.name} — ${vacancy.uz.title}`;
      if (draft.resumeType === "document") {
        await ctx.api.sendDocument(config.hrChatId, draft.resumeFileId, { caption });
      } else if (draft.resumeType === "photo") {
        await ctx.api.sendPhoto(config.hrChatId, draft.resumeFileId, { caption });
      }
    }
  } catch (err) {
    console.error("❌ HR guruhiga yuborishda xatolik:", err);
  }
}
