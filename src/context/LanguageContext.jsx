import { createContext, useContext, useEffect, useMemo, useState } from "react";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem("autohub-language") || "fa");
  const [currency, setCurrency] = useState(() => localStorage.getItem("autohub-currency") || "USD");

  useEffect(() => {
    const isPersian = language === "fa";
    document.documentElement.lang = language;
    document.documentElement.dir = isPersian ? "rtl" : "ltr";
    localStorage.setItem("autohub-language", language);
  }, [language]);

  useEffect(() => localStorage.setItem("autohub-currency", currency), [currency]);

  const value = useMemo(() => ({ language, isPersian: language === "fa", setLanguage, currency, setCurrency }), [language, currency]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}

export function LocalizedText({ fa, en }) {
  const { isPersian } = useLanguage();
  return isPersian ? fa : en;
}
