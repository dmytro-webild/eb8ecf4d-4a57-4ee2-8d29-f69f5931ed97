import { useContext } from "react";
import { LanguageContext, type Language } from "./language-context";

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      lang: "en" as Language,
      setLang: () => {},
      toggleLang: () => {},
      t: (enText: string) => enText
    };
  }
  return context;
};
