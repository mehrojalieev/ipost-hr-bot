# HR Telegram Bot 🤖

Kompaniya HR bo'limi uchun Telegram bot — **Express + TypeScript + grammY**.
Mock data bilan ishlaydigan demo/MVP.

## Imkoniyatlar

- 🏢 **Biz haqimizda** — kompaniya ma'lumoti
- 💼 **Vakansiyalar** — ochiq ish o'rinlari ro'yxati → karta ko'rinishida batafsil
- ✅ **Ariza topshirish** — 5 qadamli anketa (ism, telefon, yosh, tajriba, rezyume)
- 📎 **Rezyume qabul qilish** — PDF / Word / rasm
- ☎️ **HR bilan bog'lanish** — kontakt ma'lumotlari
- 📨 Arizalar HR guruhiga avtomatik tushadi

## Texnologiyalar

| Qism | Texnologiya |
|------|-------------|
| Til | TypeScript |
| Bot | grammY |
| Server | Express (health-check) |
| Ma'lumot | Mock data (`src/data/`) — keyin Postgres/Prisma |

## Ishga tushirish

```bash
npm install

# .env ni sozlang (BOT_TOKEN allaqachon qo'yilgan)
# HR_CHAT_ID ni olish uchun: botni guruhga qo'shing → /chatid yozing

npm run dev      # development (avto-qayta yuklash)
```

Production:

```bash
npm run build
npm start
```

## Loyiha strukturasi

```
src/
├── index.ts              # kirish nuqtasi (express + bot start)
├── config.ts             # .env
├── bot.ts                # bot yig'ilishi
├── session.ts            # anketa state (step machine)
├── data/
│   ├── company.ts        # kompaniya + HR mock
│   └── vacancies.ts      # vakansiyalar mock
├── keyboards/index.ts    # inline/reply tugmalar
├── lib/texts.ts          # barcha matnlar (HTML)
├── handlers/menu.ts      # start, about, vacancies, contact
└── flows/application.ts  # ariza topshirish flow'i
```

## Keyingi bosqichlar (production)

- [ ] Mock data → PostgreSQL + Prisma
- [ ] HR admin panel (vakansiya CRUD, arizalar, Excel eksport)
- [ ] Polling → Webhook + HTTPS
- [ ] VPS + PM2/Docker + backup
- [ ] Bot tokenni `/revoke` bilan yangilash

## Vakansiya qo'shish (hozircha)

`src/data/vacancies.ts` faylida massivga yangi obyekt qo'shing — bot avtomatik ko'rsatadi.
