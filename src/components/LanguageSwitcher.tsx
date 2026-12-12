import { Globe2 } from "lucide-react";
import { LOCALE_LABELS } from "@/i18n";
import { useTranslation } from "@/hooks/useTranslation";

export function LanguageSwitcher() {
  const { toggleLocale, locale } = useTranslation();
  const next = locale === "zh" ? "en" : "zh";

  return (
    <button
      type="button"
      onClick={toggleLocale}
      className="flex items-center justify-center gap-1.5 h-11 min-w-11 text-textSecondary hover:text-textPrimary transition-colors text-xs font-medium"
      aria-label={next === "en" ? "Switch to English" : "切换到中文"}
      title={next === "en" ? "English" : "中文"}
    >
      <Globe2 size={16} strokeWidth={1.6} />
      {LOCALE_LABELS[next]}
    </button>
  );
}
