import React from "react";
import { useLanguage } from "../LanguageContext";

export default function Footer() {
  const { t, language } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-700 bg-slate-900/50 backdrop-blur-sm mt-12">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-white mb-3">{t("aboutTitle")}</h3>
            <p className="text-sm text-slate-400">{t("aboutDescription")}</p>
          </div>

          {/* Features */}
          <div>
            <h3 className="font-bold text-white mb-3">{t("featuresTitle")}</h3>
            <ul className="text-sm text-slate-400 space-y-2">
              <li>{t("feature1")}</li>
              <li>{t("feature2")}</li>
              <li>{t("feature3")}</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white mb-3">{t("infoTitle")}</h3>
            <ul className="text-sm text-slate-400 space-y-2">
              <li>{t("supportEmail")}</li>
              <li>{t("projectType")}</li>
              <li>{t("poweredBy")}</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-slate-400">
            <p>
              &copy; {currentYear} SatyaCheck AI. {t("copyright")}
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-blue-400 transition-colors">
                {t("privacy")}
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                {t("terms")}
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                {t("contact")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
