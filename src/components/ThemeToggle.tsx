import { Moon, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toggleTheme, useTheme } from "@/lib/theme";

export function ThemeToggle() {
  const theme = useTheme();
  const { t } = useTranslation();
  const action = t(theme === "dark" ? "theme.toLight" : "theme.toDark");

  return (
    <button
      type="button"
      className="icon-btn theme-toggle"
      onClick={toggleTheme}
      aria-label={action}
      title={action}
    >
      <Moon className="moon" size={19} aria-hidden="true" />
      <Sun className="sun" size={19} aria-hidden="true" />
    </button>
  );
}
