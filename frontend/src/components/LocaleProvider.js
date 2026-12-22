'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_LOCALE, isRtl, normalizeLocale, translate } from '@/lib/i18n';

const LocaleContext = createContext({ locale: DEFAULT_LOCALE, setLocale: () => {}, t: (key) => key });
export function useLocale() { return useContext(LocaleContext); }
export function LocaleProvider({ children }) {
  const [locale, setLocaleState] = useState(DEFAULT_LOCALE);
  useEffect(() => { setLocaleState(normalizeLocale(window.localStorage.getItem('lets-do-it-locale'))); }, []);
  useEffect(() => { document.documentElement.lang = locale === 'ur' ? 'ur' : 'en'; document.documentElement.dir = isRtl(locale) ? 'rtl' : 'ltr'; window.localStorage.setItem('lets-do-it-locale', locale); }, [locale]);
  const value = useMemo(() => ({ locale, setLocale: (next) => setLocaleState(normalizeLocale(next)), t: (key, fallback) => translate(locale, key, fallback) }), [locale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
