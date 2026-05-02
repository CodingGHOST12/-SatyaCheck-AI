import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import ResultsSection from "./components/ResultsSection";
import Header from "./components/Header";
import Footer from "./components/Footer";
import axios from "axios";
import { useLanguage } from "./LanguageContext";
import "./index.css";

function App() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { t } = useLanguage();
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

  const handleAnalysis = async (headline) => {
    if (!headline.trim()) {
      setError(t("emptyHeadlineError"));
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await axios.post(
        `${API_URL}/analyze`,
        { headline },
        { timeout: 30000 }
      );
      setResults(response.data);
    } catch (err) {
      console.error("Analysis error:", err);

      const detail = err.response?.data?.detail;
      const detailMessage = Array.isArray(detail)
        ? detail.map((item) => item.msg || item).join(" ")
        : typeof detail === "string"
        ? detail
        : null;

      if (err.code === "ECONNREFUSED") {
        setError(t("connectionError"));
      } else if (detailMessage) {
        setError(detailMessage);
      } else {
        setError(err.response?.data?.message || err.message || t("analysisError"));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute -bottom-8 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative flex-1 flex flex-col">
        <Header />

        <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 md:py-16">
          <SearchBar onAnalyze={handleAnalysis} loading={loading} />

          {error && (
            <div className="w-full max-w-2xl mt-8 p-4 bg-red-500/10 border border-red-500/30 rounded-lg animate-fade-in">
              <p className="text-red-300 text-center">⚠️ {error}</p>
            </div>
          )}

          {loading && (
            <div className="w-full max-w-2xl mt-12 flex flex-col items-center">
              <div className="relative w-16 h-16 mb-4">
                <div className="absolute inset-0 rounded-full border-4 border-slate-700"></div>
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-500 animate-spin-slow"></div>
              </div>
              <p className="text-slate-300 text-center animate-pulse">
                {t("analyzing")}
              </p>
            </div>
          )}

          {results && !loading && <ResultsSection results={results} />}
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default App;
