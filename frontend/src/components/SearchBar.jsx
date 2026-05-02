import React, { useState } from "react";
import { useLanguage } from "../LanguageContext";

export default function SearchBar({ onAnalyze, loading }) {
  const [headline, setHeadline] = useState("");
  const { t, language } = useLanguage();

  const handleSubmit = (e) => {
    e.preventDefault();
    onAnalyze(headline);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !loading) {
      handleSubmit(e);
    }
  };

  return (
    <div className="w-full max-w-2xl animate-fade-in">
      <h1 className="text-4xl md:text-5xl font-bold text-center text-white mb-2">
        {t("mainTitle")}
      </h1>
      <p className="text-center text-slate-400 mb-8 text-sm md:text-base">
        {t("subtitle")}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={loading}
            placeholder={t("placeholder")}
            className="w-full px-6 py-4 bg-slate-800/50 border-2 border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:bg-slate-800 transition-all duration-200 resize-none h-24 disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <div className="absolute right-4 top-4 text-slate-500 text-sm">
            {headline.length}/500
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !headline.trim()}
          className={`w-full py-3 px-6 font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
            loading || !headline.trim()
              ? "bg-slate-700 text-slate-400 cursor-not-allowed opacity-50"
              : "bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          }`}
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              {t("verifyingButton")}
            </>
          ) : (
            <>{t("verifyButton")}</>
          )}
        </button>
      </form>

      <div className="mt-8 pt-6 border-t border-slate-700">
        <p className="text-xs text-slate-500 mb-3 text-center">
          {language === "hi" ? "उदाहरण शीर्षक:" : "Example headlines:"}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {[
            language === "hi"
              ? "दिल्ली चुनाव 2026 में BJP जीत गई"
              : "BJP won Delhi election 2026",
            language === "hi"
              ? "इंडिया ने नया ISRO उपग्रह लॉन्च किया"
              : "India launches new ISRO satellite",
          ].map((example, idx) => (
            <button
              key={idx}
              onClick={() => setHeadline(example)}
              disabled={loading}
              className="text-left px-3 py-2 text-xs md:text-sm text-slate-400 hover:text-blue-400 bg-slate-800/30 hover:bg-slate-800/60 rounded border border-slate-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              "{example}"
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
