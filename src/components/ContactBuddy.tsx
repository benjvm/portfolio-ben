import { useTranslation } from "react-i18next";
import { Figure } from "./Buddy";

export function ContactBuddy() {
  const { t } = useTranslation();
  return (
    <div className="buddy contact-buddy" aria-hidden="true">
      <Figure pose="pointing" pointing />
      <span className="buddy-note">{t("buddy.point")}</span>
    </div>
  );
}
