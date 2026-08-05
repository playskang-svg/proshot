"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { translations, Language } from "../lib/translations";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: keyof typeof translations.kr) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("kr");

  useEffect(() => {
    const saved = localStorage.getItem("proshot_lang") as Language;
    if (saved && (saved === "kr" || saved === "en")) {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("proshot_lang", lang);
  };

  const toggleLanguage = () => {
    setLanguage(language === "kr" ? "en" : "kr");
  };

  const t = (key: keyof typeof translations.kr): string => {
    const dict = translations[language] || translations.kr;
    return dict[key] || translations.kr[key] || String(key);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
