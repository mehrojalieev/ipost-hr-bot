import { Bot, InlineKeyboard, session } from "grammy";
import { config } from "./config";
import { BotContext, initialSession, SessionData } from "./session";
import { menu } from "./handlers/menu";
import { application } from "./flows/application";
import { hrSeenKeyboard } from "./keyboards";

export function createBot(): Bot<BotContext> {
  const bot = new Bot<BotContext>(config.botToken);

  // Sessiya (xotira ichida — MVP uchun yetarli; keyin Redis/DB ga ko'chiriladi)
  bot.use(
    session({
      initial: (): SessionData => initialSession(),
    })
  );

  // Guruh ID ni aniqlash uchun yordamchi buyruq
  bot.command("chatid", async (ctx) => {
    await ctx.reply(
      `🆔 Bu chat ID: <code>${ctx.chat.id}</code>\n\n` +
        "Uni .env dagi HR_CHAT_ID ga qo'ying.",
      { parse_mode: "HTML" }
    );
  });

  // Foydalanuvchi o'z Telegram ID sini bilishi uchun
  bot.command("myid", async (ctx) => {
    await ctx.reply(
      `🆔 Sizning Telegram ID: <code>${ctx.from?.id}</code>\n\n` +
        "Uni HR ro'yxatiga (ADMIN_IDS / HR_TELEGRAM_IDS) qo'shish mumkin.",
      { parse_mode: "HTML" }
    );
  });

  // HR admin paneli (Mini App) — faqat HR ga tugma yuboradi
  bot.command("admin", async (ctx) => {
    // AVVAL ruxsat tekshiruvi: ADMIN_IDS to'ldirilgan bo'lsa — faqat shu ID lar.
    // (Bo'sh bo'lsa — hamma; productionda ADMIN_IDS majburiy to'ldirilsin.)
    if (config.adminIds.length > 0 && !config.adminIds.includes(ctx.from!.id)) {
      await ctx.reply("🔒 Bu bo'lim faqat HR bo'limi uchun.");
      return;
    }
    const url = config.adminPanelUrl;
    if (!url) {
      await ctx.reply(
        "⚙️ Admin panel URL hali sozlanmagan.\n" +
          "Tunnel/Vercel manzilini .env dagi ADMIN_PANEL_URL ga qo'ying."
      );
      return;
    }
    const kb = new InlineKeyboard().webApp("🗂 Panelni ochish", url);
    await ctx.reply(
      "🔐 <b>HR boshqaruv paneli</b>\n\n" +
        "Vakansiya va arizalarni boshqarish uchun tugmani bosing 👇",
      { parse_mode: "HTML", reply_markup: kb }
    );
  });

  // HR guruhidagi "Ko'rildi" tugmasi
  bot.callbackQuery(/^seen:(.*)$/, async (ctx) => {
    const who = ctx.from?.first_name || "HR";
    await ctx.answerCallbackQuery({ text: "✅ Ko'rildi deb belgilandi" });
    try {
      await ctx.editMessageReplyMarkup({
        reply_markup: hrSeenKeyboard(ctx.match[1]),
      });
    } catch {
      /* xabar o'zgartirib bo'lmasa — e'tiborsiz */
    }
    console.log(`👁 Ariza ko'rildi (belgiladi: ${who})`);
  });

  bot.callbackQuery("noop", (ctx) => ctx.answerCallbackQuery());

  // Asosiy menyu handlerlari (start, about, vacancies, contact)
  bot.use(menu);

  // Ariza topshirish flow'i
  bot.use(application);

  // Global xatoliklarni ushlash
  bot.catch((err) => {
    console.error("🛑 Bot xatoligi:", err.error);
  });

  return bot;
}
