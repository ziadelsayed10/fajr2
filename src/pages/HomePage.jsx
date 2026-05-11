import { useTranslation } from "react-i18next";
import farmBg from "../assets/grass.webp";
import farmerIcon from "../assets/planting.png";
import factoryIcon from "../assets/factory.png";
import logo from "../assets/logo.jpeg";
import LanguageSwitcher from "../components/LanguageSwitcher";

export default function HomePage({ onNavigate }) {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const steps = [
    t("step1"), t("step2"), t("step3"), t("step4"),
    t("step5"), t("step6"), t("step7"),
  ];

  const focuses = [
    t("focus1"), t("focus2"), t("focus3"), t("focus4"), t("focus5"),
  ];

  return (
    <div
      className="min-h-screen flex flex-col relative"
      dir={isAr ? "rtl" : "ltr"}
      style={{
        backgroundImage: `url(${farmBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Full-page dark overlay */}
      <div className="fixed inset-0 bg-black/60 pointer-events-none z-0" />

      <LanguageSwitcher variant="dark" />

      {/* ── HERO ── */}
      <section className="relative z-10 flex flex-col items-center justify-center px-4 pt-24 pb-16 min-h-screen">
        <div className="flex flex-col items-center w-full max-w-4xl">

          {/* Beta badge */}
          <span className="mb-5 px-4 py-1 rounded-full bg-red-700/80 text-white text-sm font-semibold tracking-wide border border-red-400/40">
            {t("beta")}
          </span>

          {/* Logo — bigger on large screens */}
          <img
            src={logo}
            alt="Fajr International"
            className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl mb-8 drop-shadow-2xl rounded-xl"
          />

          {/* Subtitle */}
          <p className="text-white text-lg sm:text-xl md:text-2xl mb-14 text-center font-medium opacity-90 leading-relaxed max-w-2xl">
            {t("subtitle")}
          </p>

          {/* Cards */}
          <div className="flex flex-col sm:flex-row gap-5 w-full max-w-2xl justify-center">
            <div className="flex-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-7 flex flex-col items-center gap-4">
              <img src={farmerIcon} alt="farmer" className="w-16 h-16 object-contain" />
              <p className="text-white text-base text-center font-light leading-snug">{t("farmCard")}</p>
              <button
                onClick={() => onNavigate("farm")}
                className="mt-auto flex items-center gap-2 bg-white/20 hover:bg-white/30 transition-all text-white px-6 py-2 rounded-lg font-medium"
              >
                {t("register")}
                <span className="text-xl leading-none">{isAr ? "›" : "›"}</span>
              </button>
            </div>
            <div className="flex-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-7 flex flex-col items-center gap-4">
              <img src={factoryIcon} alt="factory" className="w-16 h-16 object-contain" />
              <p className="text-white text-base text-center font-light leading-snug">{t("factoryCard")}</p>
              <button
                onClick={() => onNavigate("factory")}
                className="mt-auto flex items-center gap-2 bg-white/20 hover:bg-white/30 transition-all text-white px-6 py-2 rounded-lg font-medium"
              >
                {t("register")}
                <span className="text-xl leading-none">{isAr ? "›" : "›"}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="relative z-10 py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 text-center">
            {t("aboutTitle")}
          </h2>

          <p className="text-white/85 text-base leading-relaxed mb-4">{t("aboutP1")}</p>
          <p className="text-white/85 text-base leading-relaxed mb-4">{t("aboutP2")}</p>
          <p className="text-white/85 text-base leading-relaxed mb-8">{t("aboutP3")}</p>

          <p className="text-white font-semibold mb-4">{t("aboutFocus")}</p>
          <ul className="space-y-3 mb-8">
            {focuses.map((f, i) => (
              <li key={i} className="flex items-start gap-3 text-white/85 text-base">
                <span className="mt-2 w-2 h-2 rounded-full bg-[#c9a227] flex-shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          <p className="text-white/85 text-base leading-relaxed mb-4">{t("aboutSectors")}</p>
          <p className="text-white/85 text-base leading-relaxed">{t("aboutProcess")}</p>
        </div>
      </section>

      {/* ── MISSION & VISION ── */}
      <section className="relative z-10 py-14 px-4">
        <div className="max-w-3xl mx-auto grid sm:grid-cols-2 gap-6">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-white mb-3">{t("missionTitle")}</h3>
            <p className="text-white/80 text-sm leading-relaxed">{t("missionText")}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8">
            <div className="w-12 h-12 rounded-xl bg-[#c9a227]/80 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-white mb-3">{t("visionTitle")}</h3>
            <p className="text-white/80 text-sm leading-relaxed">{t("visionText")}</p>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="relative z-10 py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-10 text-center">
            {t("processTitle")}
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {steps.map((step, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="bg-white/10 border border-white/25 backdrop-blur-sm rounded-xl px-4 py-3 text-center">
                  <span className="block text-[#c9a227] text-xs font-bold mb-1">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-white text-sm font-medium">{step}</span>
                </div>
                {i < steps.length - 1 && (
                  <span className="text-white/40 text-xl font-thin hidden sm:block">
                    {isAr ? "←" : "→"}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="relative z-10 py-6 px-4 text-center text-white/40 text-sm border-t border-white/10">
        {t("footer")}
      </footer>
    </div>
  );
}
