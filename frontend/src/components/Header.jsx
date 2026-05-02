import React from "react";
import { useLanguage } from "../LanguageContext";

export default function Header() {
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-3xl">🔍</div>
          <div>
            <h1 className="text-xl font-bold text-white">{t("appTitle")}</h1>
            <p className="text-xs text-slate-400">{t("appSubtitle")}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Language Toggle Buttons */}
          <div className="flex bg-slate-800 rounded-lg p-1">
            <button
              onClick={() => language !== "en" && toggleLanguage()}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                language === "en"
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {t("english")}
            </button>
            <button
              onClick={() => language !== "hi" && toggleLanguage()}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                language === "hi"
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {t("hindi")}
            </button>
          </div>

          <div className="text-sm text-slate-400">{t("version")}</div>
        </div>
      </div>
    </header>
  );
}
