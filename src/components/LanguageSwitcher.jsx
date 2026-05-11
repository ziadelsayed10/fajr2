import { useTranslation } from "react-i18next";

export default function LanguageSwitcher({ variant = "dark" }) {
  const { i18n, t } = useTranslation();

  const toggle = () => {
    const next = i18n.language === "ar" ? "en" : "ar";
    i18n.changeLanguage(next);
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = next;
  };

  const isDark = variant === "dark";

  return (
    <button
      onClick={toggle}
      className={`fixed top-4 ${i18n.language === "ar" ? "left-4" : "right-4"} z-50 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold shadow-lg transition-all
        ${isDark
          ? "bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-sm"
          : "bg-gray-800/80 hover:bg-gray-900 text-white border border-gray-700 backdrop-blur-sm"
        }`}
    >
      <span className="text-base">🌐</span>
      {t("switchLang")}
    </button>
  );
}
