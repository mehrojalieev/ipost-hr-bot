// Panel backend bilan aloqa. Bot vakansiyalarni o'qiydi va arizalarni yozadi.
import { config } from "../config";
import type { Vacancy } from "../data/vacancies";

const headers = () => ({
  "Content-Type": "application/json",
  "x-api-key": config.botApiKey,
});

// Faol vakansiyalarni paneldan olish
export async function fetchActiveVacancies(): Promise<Vacancy[]> {
  const res = await fetch(`${config.panelApiUrl}/api/public/vacancies`, {
    headers: headers(),
  });
  if (!res.ok) {
    throw new Error(`panel vacancies ${res.status}`);
  }
  const data = (await res.json()) as { vacancies: Vacancy[] };
  return data.vacancies || [];
}

export interface SubmitPayload {
  vacancyId: string;
  name: string;
  phone: string;
  age?: string;
  experience?: string;
  telegramId: number | string;
  telegramUser?: string;
  lang: "uz" | "ru";
  resumeFileId?: string;
  resumeType?: string;
  resumeName?: string;
  resumeMime?: string;
}

// Arizani panelga (bazaga) yuborish
export async function submitApplication(
  payload: SubmitPayload
): Promise<{ ok: boolean; id?: string }> {
  try {
    const res = await fetch(`${config.panelApiUrl}/api/public/applications`, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      console.error("Ariza yuborishda panel xatosi:", res.status);
      return { ok: false };
    }
    const data = (await res.json()) as { ok: boolean; id?: string };
    return data;
  } catch (e) {
    console.error("Panelga ulanishda xatolik:", e);
    return { ok: false };
  }
}
