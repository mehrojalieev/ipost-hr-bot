import express from "express";
import { config } from "./config";
import { createBot } from "./bot";

async function main() {
  const bot = createBot();

  // Health-check server (VPS/monitoring uchun)
  const app = express();
  app.get("/", (_req, res) => res.send("🤖 HR bot ishlayapti"));
  app.get("/health", (_req, res) => res.json({ status: "ok" }));
  app.listen(config.port, () => {
    console.log(`🌐 Health server: http://localhost:${config.port}`);
  });

  // Telegram "Menu" tugmasi uchun buyruqlar ro'yxati
  await bot.api.setMyCommands([
    { command: "start", description: "🏠 Menyu / Меню" },
    { command: "vakansiyalar", description: "💼 Vakansiyalar / Вакансии" },
    { command: "aloqa", description: "☎️ HR bilan bog'lanish / Связь с HR" },
    { command: "til", description: "🌐 Til / Язык" },
    { command: "help", description: "ℹ️ Yordam / Помощь" },
  ]);

  // Botni ishga tushirish (polling — demo uchun)
  bot.start({
    onStart: (info) => {
      console.log(`✅ Bot ishga tushdi: @${info.username}`);
      if (!config.hrChatId) {
        console.log(
          "ℹ️  HR_CHAT_ID o'rnatilmagan — arizalar konsolga log qilinadi."
        );
      }
    },
  });

  // Toza to'xtatish
  const stop = () => {
    console.log("\n⏹  Bot to'xtatilmoqda...");
    bot.stop();
    process.exit(0);
  };
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
}

main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
