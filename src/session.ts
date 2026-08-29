import { Context, SessionFlavor } from "grammy";
import { Lang } from "./lib/i18n";

// Anketa bosqichlari (step-by-step state machine)
export type ApplicationStep =
  | "idle"
  | "search"
  | "name"
  | "phone"
  | "age"
  | "experience"
  | "resume"
  | "confirm";

export interface ApplicationDraft {
  vacancyId?: string;
  name?: string;
  phone?: string;
  age?: string;
  experience?: string;
  resumeFileId?: string;
  resumeType?: "document" | "photo";
  resumeName?: string;
  resumeMime?: string;
}

// Nomzod topshirgan ariza (xotirada — "Mening arizalarim" uchun)
export interface SavedApplication {
  vacancyId: string;
  vacancyTitle: string;
  createdAt: number;
}

export interface SessionData {
  lang: Lang;
  step: ApplicationStep;
  draft: ApplicationDraft;
  myApplications: SavedApplication[];
}

export function initialSession(): SessionData {
  return { lang: "uz", step: "idle", draft: {}, myApplications: [] };
}

export type BotContext = Context & SessionFlavor<SessionData>;
