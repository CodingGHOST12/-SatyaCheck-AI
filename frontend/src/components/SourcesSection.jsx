import React from "react";
import { useLanguage } from "../LanguageContext";

export default function SourcesSection({ sources }) {
  const { t, language } = useLanguage();
  const validSources = (sources || []).filter(
    (source) => source?.link && source.link.startsWith("http")
  );

  if (!validSources.length) {
    return (
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <h3 className="text-xl font-bold text-white mb-4">
          {t("relatedArticlesTitle")}
        </h3>
        <div className="text-center py-8">
          <div className="text-4xl mb-4">🔎</div>
          <p className="text-slate-300 mb-2">
            {language === "hi"
              ? "कोई संबंधित समाचार लेख उपलब्ध नहीं है।"
              : "No related news articles available."}
          </p>
          <p className="text-sm text-slate-400 mb-4">
            {language === "hi"
              ? "Realtime खोज के लिए API कुंजी जोड़ें और पुनः प्रयास करें।"
              : "Add API keys for live search and try again."}
          </p>
          <div className="text-xs text-slate-500 bg-slate-700/30 rounded p-3">
            <p className="mb-1">
              {language === "hi"
                ? "API कुंजी सेटअप करने के लिए:"
                : "To enable live search:"}
            </p>
            <p>• NewsAPI: https://newsapi.org</p>
            <p>• Google Custom Search: https://console.developers.google.com</p>
            <p className="mt-2 text-slate-400">
              {language === "hi"
                ? "backend/.env में कुंजी डालें"
                : "Add keys to backend/.env"}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
      <h3 className="text-xl font-bold text-white mb-4">
        {t("relatedArticlesTitle")}
      </h3>
      <p className="text-sm text-slate-400 mb-4">{t("relatedNewsDescription")}</p>

      <div className="space-y-3">
        {validSources.map((source, idx) => (
          <a
            key={idx}
            href={source.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-4 bg-slate-700/30 hover:bg-slate-700/50 border border-slate-600 rounded-lg transition-all duration-200 group"
          >
            <div className="flex items-start gap-3">
              <div className="text-sm text-slate-400 font-semibold pt-1">
                {t("relatedArticleLabel")} {idx + 1}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-white group-hover:text-blue-300 transition-colors line-clamp-2">
                  {source.title}
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  📍 {source.source} {source.date && `• ${source.date}`}
                </p>
                {source.description && (
                  <p className="text-sm text-slate-300 mt-2 line-clamp-2">
                    {source.description}
                  </p>
                )}
              </div>
              <span className="text-blue-400 flex-shrink-0 group-hover:translate-x-1 transition-transform">
                {t("viewArticleArrow")}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

