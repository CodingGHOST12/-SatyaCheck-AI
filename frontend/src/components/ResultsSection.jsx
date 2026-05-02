import React from "react";
import ModelCard from "./ModelCard";
import ResultBanner from "./ResultBanner";
import SourcesSection from "./SourcesSection";
import { useLanguage } from "../LanguageContext";

export default function ResultsSection({ results }) {
  const { t, language } = useLanguage();

  return (
    <div className="w-full max-w-4xl mt-12 space-y-8 animate-fade-in">
      {/* Result Banner */}
      <ResultBanner
        result={results.final_result}
        score={results.average_score}
      />

      {/* Models Grid */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-white mb-4">
          {t("modelsAnalysisTitle")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.models.map((model, idx) => (
            <ModelCard key={idx} model={model} />
          ))}
        </div>
      </div>

      {/* Explanation Summary */}
      {(results.summary || results.explanation) && (
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-white mb-3">
            {t("analysisSummaryTitle")}
          </h3>
          <p className="text-slate-300 text-sm leading-6">
            {results.summary || results.explanation}
          </p>
        </div>
      )}

      {/* Sources Section */}
      {results.sources && results.sources.length > 0 ? (
        <SourcesSection sources={results.sources} />
      ) : (
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-white mb-3">
            {t("verifiedSources")}
          </h3>
          <p className="text-slate-300 text-sm">{t("noSourcesFound")}</p>
        </div>
      )}

      {/* Confidence Score */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-slate-300">{t("confidenceLabel")}</span>
          <span className="text-2xl font-bold text-blue-400">
            {results.confidence}%
          </span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-500 to-blue-400 h-full transition-all duration-500"
            style={{ width: `${results.confidence}%` }}
          />
        </div>
        <p className="text-sm text-slate-400 mt-3">
          {results.confidence > 80
            ? t("veryHighConfidence")
            : t("highConfidence")}
        </p>
      </div>

      {/* Details Summary */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-3">
          📋 विश्लेषण सारांश
        </h3>
        <ul className="space-y-2 text-slate-300 text-sm">
          <li>✓ कुल मॉडल का विश्लेषण: {results.models.length}</li>
          <li>✓ औसत नकली अंक: {results.average_score}%</li>
          <li>
            ✓ अंतिम निर्णय:{" "}
            <span
              className={
                results.final_result.toLowerCase() === "fake"
                  ? "text-red-400 font-semibold"
                  : "text-green-400 font-semibold"
              }
            >
              {results.final_result.toLowerCase() === "fake"
                ? "⚠ संदिग्ध"
                : "✓ प्रामाणिक"}
            </span>
          </li>
          <li>✓ सत्यापन स्रोत: {results.sources?.length || 0} खोज परिणाम</li>
        </ul>
      </div>
    </div>
  );
}
