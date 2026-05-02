import React from "react";
import { useLanguage } from "../LanguageContext";

export default function ModelCard({ model }) {
  const { t } = useLanguage();
  const score = model.score;
  const isFake = score > 50;

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-5 hover:border-slate-600 transition-all duration-200 transform hover:scale-105 hover:shadow-lg">
      {/* Model Name */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-white">{model.name}</h3>
          <p className="text-xs text-slate-400 mt-1">{model.description}</p>
        </div>
        <div
          className={`text-2xl font-bold ${isFake ? "text-red-400" : "text-green-400"}`}
        >
          {score.toFixed(1)}%
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-700 rounded-full h-2.5 overflow-hidden mb-3">
        <div
          className={`h-full transition-all duration-500 ${
            isFake
              ? "bg-gradient-to-r from-red-500 to-red-400"
              : "bg-gradient-to-r from-green-500 to-green-400"
          }`}
          style={{ width: `${score}%` }}
        />
      </div>

      {/* Label */}
      <div className="text-xs font-semibold text-center">
        <span
          className={`px-3 py-1 rounded-full ${
            isFake
              ? "bg-red-500/20 text-red-300"
              : "bg-green-500/20 text-green-300"
          }`}
        >
          {isFake ? t("suspicious") : t("authentic")}
        </span>
      </div>
    </div>
  );
}
