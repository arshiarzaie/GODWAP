import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

export type AppLocale = 'fa' | 'en';

export const LOCALE_STORAGE_KEY = 'godwap_locale_v1';

interface InitialLocaleState {
  locale: AppLocale;
  hasChosenLocale: boolean;
}

function getInitialLocaleState(): InitialLocaleState {
  if (typeof window === 'undefined') {
    return { locale: 'fa', hasChosenLocale: false };
  }

  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'fa' || paramLang === 'en') {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, paramLang);
      return { locale: paramLang, hasChosenLocale: true };
    }

    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === 'fa' || stored === 'en') {
      return { locale: stored, hasChosenLocale: true };
    }
  } catch {
    // Ignore storage access errors
  }

  return { locale: 'fa', hasChosenLocale: false };
}

interface LocaleContextValue {
  locale: AppLocale;
  hasChosenLocale: boolean;
  isRtl: boolean;
  dir: 'rtl' | 'ltr';
  setLocale: (next: AppLocale) => void;
  toggleLocale: () => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<InitialLocaleState>(getInitialLocaleState);

  const dir: 'rtl' | 'ltr' = state.locale === 'fa' ? 'rtl' : 'ltr';
  const isRtl = state.locale === 'fa';

  useEffect(() => {
    document.documentElement.lang = state.locale;
    document.documentElement.dir = dir;
  }, [state.locale, dir]);

  const setLocale = useCallback((next: AppLocale) => {
    setState({ locale: next, hasChosenLocale: true });
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setState((prev) => {
      const next: AppLocale = prev.locale === 'fa' ? 'en' : 'fa';
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
      } catch {
        // Ignore storage quota errors
      }
      return { locale: next, hasChosenLocale: true };
    });
  }, []);

  return (
    <LocaleContext.Provider
      value={{
        locale: state.locale,
        hasChosenLocale: state.hasChosenLocale,
        isRtl,
        dir,
        setLocale,
        toggleLocale,
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error('useLocale must be used inside LocaleProvider');
  }
  return ctx;
}
