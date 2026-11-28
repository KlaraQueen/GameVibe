import { createContext, useContext, useEffect, useState } from "react";
import translations from "../data/translations";

const LanguageContext = createContext();
const storageKey = "gamevibe.language";

function readLanguage() {
  try {
    return window.localStorage.getItem(storageKey) === "en" ? "en" : "pl";
  } catch {
    return "pl";
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(readLanguage);

  useEffect(() => {
    document.documentElement.lang = language;

    try {
      window.localStorage.setItem(storageKey, language);
    } catch {
      // The selected language still applies during this visit.
    }
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, text: translations[language] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
