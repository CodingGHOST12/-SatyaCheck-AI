import React from "react";
import { useLanguage } from "../LanguageContext";

export default function ResultBanner({ result, score }) {
  const { t } = useLanguage();
  const normalized = (result || "").toString().toLowerCase();
  const isFake = normalized === "fake";

  return (
    <div
      className={`relative overflow-hidden rounded-lg p-8 md:p-10 border-2 ${
        isFake
          ? "bg-red-500/10 border-red-500/30 shadow-lg shadow-red-500/20"
          : "bg-green-500/10 border-green-500/30 shadow-lg shadow-green-500/20"
      }`}
    >
      {/* Animated Background */}
      <div
        className={`absolute inset-0 ${isFake ? "bg-red-500/5" : "bg-green-500/5"} animate-pulse`}
      ></div>

      <div className="relative z-10 text-center">
        <div className="text-5xl md:text-6xl font-bold mb-3">
          {isFake ? "⚠️" : "✅"}
        </div>

        <h2
          className={`text-3xl md:text-4xl font-bold mb-3 ${
            isFake ? "text-red-300" : "text-green-300"
          }`}
        >
          {isFake ? t("suspiciousNews") : t("authenticNews")}
        </h2>

        <p
          className={`text-lg md:text-xl font-semibold mb-4 ${
            isFake ? "text-red-200" : "text-green-200"
          }`}
        >
          {t("fakeScore")}: <span className="text-2xl">{score}%</span>
        </p>

        <p
          className={`text-sm md:text-base ${
            isFake ? "text-red-200/70" : "text-green-200/70"
          }`}
        >
          {isFake ? t("fakeWarning") : t("authenticNote")}
        </p>
      </div>
    </div>
  );
}
