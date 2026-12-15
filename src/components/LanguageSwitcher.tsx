import { useTranslation } from "react-i18next";
import { LANGUAGE_STORAGE_KEY, type SupportedLanguage } from "@/i18n";

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const language = i18n.resolvedLanguage ?? "es";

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
