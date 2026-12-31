import { useSyncExternalStore } from 'react';
import {
  UI_TRANSLATIONS,
  type Locale,
  type UITranslations,
} from './translations';

const STORAGE_KEY = 'portfolio_locale';

type Listener = () => void;

function syncDocumentLang(locale: Locale): void {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = locale;
  }
}

function readInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage errors (private mode / SSR)
  }
  return 'es';
}

let currentLocale: Locale = readInitialLocale();
syncDocumentLang(currentLocale);

const listeners = new Set<Listener>();

function emitChange(): void {
  listeners.forEach((listener) => listener());
}

function setLocale(locale: Locale): void {
  if (locale === currentLocale) return;

  currentLocale = locale;
  syncDocumentLang(locale);

  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Ignore storage errors
  }

  emitChange();
}

function toggleLocale(): void {
  setLocale(currentLocale === 'es' ? 'en' : 'es');
}

export const languageStore = {
  getSnapshot: (): Locale => currentLocale,
  subscribe: (listener: Listener): (() => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  setLocale,
  toggleLocale,
};

export interface UseLanguageResult {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: UITranslations;
}

export function useLanguage(): UseLanguageResult {
  const locale = useSyncExternalStore<Locale>(
    languageStore.subscribe,
    languageStore.getSnapshot,
    () => 'es'
  );

  return {
    locale,
    setLocale: languageStore.setLocale,
    toggleLocale: languageStore.toggleLocale,
    t: UI_TRANSLATIONS[locale],
  };
}
