import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { translations, type Lang, type Translations } from './translations';

interface LangContextValue {
  lang: Lang;
  t: Translations;
  setLang: (lang: Lang) => void;
}

const LangContext = createContext<LangContextValue | null>(null);
const LANGUAGE_COOKIE = 'inochi-language';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function readSavedLanguage(): Lang {
  if (typeof document === 'undefined') return 'en';
  const match = document.cookie.match(/(?:^|; )inochi-language=(en|es)(?:;|$)/);
  return match?.[1] === 'es' ? 'es' : 'en';
}

function saveLanguage(language: Lang) {
  if (typeof document === 'undefined') return;
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${LANGUAGE_COOKIE}=${language}; Max-Age=${COOKIE_MAX_AGE}; Path=/; SameSite=Lax${secure}`;
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLanguage] = useState<Lang>(readSavedLanguage);
  const setLang = (nextLanguage: Lang) => {
    setLanguage(nextLanguage);
    saveLanguage(nextLanguage);
  };
  const t = translations[lang] as Translations;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, t, setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within LangProvider');
  return ctx;
}
