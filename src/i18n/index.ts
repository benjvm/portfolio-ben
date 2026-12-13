import { createInstance } from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./en.json";
import es from "./es.json";

export const LANGUAGE_STORAGE_KEY = "i18nextLng";
export const supportedLanguages = ["en", "es"] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];
export const defaultLanguage: SupportedLanguage = "es";

export const resources = {
  en: { translation: en },
  es: { translation: es },
} as const;

export { en, es };

export function getStoredLanguage(): SupportedLanguage {
  if (typeof window === "undefined") return defaultLanguage;
  try {
    if (window.localStorage.getItem(LANGUAGE_STORAGE_KEY)?.startsWith("en")) return "en";
  } catch {
    // Storage may be disabled.
  }
  return defaultLanguage;
}

// Keep translations scoped to this module so edits also refresh the SSR dictionary.
const i18n = createInstance();
void i18n.use(initReactI18next).init({
  resources,
  fallbackLng: defaultLanguage,
  supportedLngs: supportedLanguages,
  nonExplicitSupportedLngs: true,
  interpolation: { escapeValue: false },
  lng: defaultLanguage,
});

export default i18n;
