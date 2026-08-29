// Vakansiyalar — endi panel backend'idan (Postgres) olinadi.
// Qisqa muddatli kesh bilan (panelni har bosishda bezovta qilmaslik uchun).

import { Lang } from "../lib/i18n";
import { fetchActiveVacancies } from "../lib/panelApi";

export interface VacancyContent {
  title: string;
  department: string;
  employment: string;
  salary: string;
  location: string;
  description: string;
  requirements: string[];
}

export interface Vacancy {
  id: string;
  emoji: string;
  active: boolean;
  uz: VacancyContent;
  ru: VacancyContent;
}

// --- Kesh ---
let cache: { data: Vacancy[]; at: number } | null = null;
const TTL_MS = 30_000;

export async function getActiveVacancies(): Promise<Vacancy[]> {
  const now = Date.now();
  if (cache && now - cache.at < TTL_MS) return cache.data;
  try {
    const data = await fetchActiveVacancies();
    cache = { data, at: now };
    return data;
  } catch (e) {
    console.error("Vakansiyalarni olishda xatolik:", e);
    // Panel javob bermasa — eski kesh (bo'lsa), aks holda bo'sh
    return cache?.data ?? [];
  }
}

export async function getVacancyById(id: string): Promise<Vacancy | undefined> {
  const list = await getActiveVacancies();
  return list.find((v) => v.id === id);
}

// Qidiruv — lavozim yoki bo'lim nomi bo'yicha (ikkala tilda)
export async function searchVacancies(query: string): Promise<Vacancy[]> {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const list = await getActiveVacancies();
  return list.filter((v) =>
    [v.uz.title, v.uz.department, v.ru.title, v.ru.department]
      .join(" ")
      .toLowerCase()
      .includes(q)
  );
}

export function localize(v: Vacancy, lang: Lang): VacancyContent {
  return lang === "ru" ? v.ru : v.uz;
}
