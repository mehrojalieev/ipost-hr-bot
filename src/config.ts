import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    console.error(`❌ .env da "${name}" topilmadi. .env.example ga qarang.`);
    process.exit(1);
  }
  return value;
}

function idList(name: string): number[] {
  return (process.env[name] || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map(Number)
    .filter((n) => !Number.isNaN(n));
}

export const config = {
  botToken: required("BOT_TOKEN"),
  hrChatId: process.env.HR_CHAT_ID?.trim() || null,
  port: Number(process.env.PORT) || 3000,
  // HR admin paneli (Mini App) URL — cloudflared/vercel manzili
  adminPanelUrl: process.env.ADMIN_PANEL_URL?.trim() || null,
  // /admin ga kira oladigan HR ID lari (bo'sh bo'lsa — hamma, faqat demo uchun)
  adminIds: idList("ADMIN_IDS"),

  // Panel backend API — bot vakansiyalarni o'qiydi va arizalarni shu yerga yozadi
  panelApiUrl:
    process.env.PANEL_API_URL?.trim().replace(/\/+$/, "") ||
    "http://localhost:3005",
  // Panel bilan umumiy maxfiy kalit (panel .env dagi BOT_API_KEY bilan bir xil)
  botApiKey: required("BOT_API_KEY"),
};
