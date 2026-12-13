import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getStoredLanguage, LANGUAGE_STORAGE_KEY, type SupportedLanguage } from "@/i18n";

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const language = i18n.resolvedLanguage ?? "es";

  // Start with the same language as the server, then apply the local preference.
  useEffect(() => {
    void i18n.changeLanguage(getStoredLanguage());
  }, [i18n]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t("meta.title");
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t("meta.description"));
  }, [language, t]);

  function select(code: SupportedLanguage) {
    void i18n.changeLanguage(code);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
    } catch {
      // The selected language still works without local storage.
    }
  }

  return (
    <div role="group" aria-label={t("nav.languageAriaLabel")} className="languages">
      {(["es", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={language === code}
          onClick={() => select(code)}
          lang={code}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
