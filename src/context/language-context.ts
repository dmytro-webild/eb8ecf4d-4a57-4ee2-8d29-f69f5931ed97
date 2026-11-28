import { createContext } from "react";

export type Language = "en" | "es";

export interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (enText: string, esText?: string) => string;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
