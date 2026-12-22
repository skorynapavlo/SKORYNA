import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { translations, type Locale, type Translations } from "./translations";

interface I18nContextType {
  locale: Locale;
  t: Translations;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

/** The language comes from the URL (/uk or /en), so each version has its own address. */
export const I18nProvider = ({ locale, children }: { locale: Locale; children: ReactNode }) => {
  useEffect(() => {
    try {
      localStorage.setItem("locale", locale);
    } catch {
      /* storage may be unavailable */
    }
  }, [locale]);

  const value = useMemo(() => ({ locale, t: translations[locale] }), [locale]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
};
