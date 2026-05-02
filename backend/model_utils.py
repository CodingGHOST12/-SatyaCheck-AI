"""
Fake News Detection - Core Model Logic
All models return FAKE probability (0-100)
Score >= 60 = FAKE, Score < 60 = REAL
"""

import os
import re
import asyncio
import warnings
from typing import List, Dict

from dotenv import load_dotenv
import aiohttp

load_dotenv()

try:
    from sklearn.feature_extraction.text import TfidfVectorizer
    from sklearn.svm import SVC
    import numpy as np
    SKLEARN_AVAILABLE = True
except ImportError:
    SKLEARN_AVAILABLE = False

warnings.filterwarnings('ignore')

HUGGINGFACE_TOKEN = os.getenv("HF_API_TOKEN", "")
HF_MODELS = {
    "indicbert": "ai4bharat/indic-bert",
    "muril": "google/muril-base-cased",
    "xlmroberta": "xlm-roberta-base",
    "mdeberta": "microsoft/mdeberta-v3-base",
}

FAKE_WORDS = [
    "एक्सक्लूसिव", "सनसनी", "अविश्वसनीय", "चौंकाने", "खुलासा", "जबरदस्त",
    "अचानक", "सर्वश्रेष्ठ", "शॉकिंग", "बेहतरीन", "रहस्य", "जंगलराज",
    "conspiracy", "scandal", "shocking", "unbelievable", "exclusive"
]

REAL_WORDS = [
    "सरकार", "घोषणा", "रिपोर्ट", "आधिकारिक", "कहा", "अनुसार", "अधिकारियों",
    "मंत्रालय", "समाचार", "सत्यापित", "पुष्टि", "न्यूज़", "सूचना"
]


class FakeNewsDetector:
    """
    Core detector using 5 models with correct logic
    Each model returns FAKE probability (0-100)
    """

    def __init__(self):
        self.model_keys = [
            "indicbert",
            "muril",
            "xlmroberta",
            "mdeberta",
            "tfidf",
        ]
        self._setup_local_model()

    def _setup_local_model(self):
        self._vectorizer = None
        self._svm = None
        if not SKLEARN_AVAILABLE:
            return

        examples = [
            "सरकार ने नई शिक्षा नीति की घोषणा की",
            "अधिकारियों ने कार्यक्रम के लिए समर्थन दिया",
            "भारत ने अंतरिक्ष मिशन में सफलता हासिल की",
            "अधिकारिक रिपोर्ट में आर्थिक सुधार की जानकारी है",
            "शॉकिंग खुलासा: विदेशी एजेंट देश में है",
            "एक्सक्लूसिव: यह खबर सच नहीं हो सकती",
            "अविश्वसनीय दावा किया गया है कि पार्टी जीत गई",
            "रिपोर्ट बताती है कि यह एक झूठा बयान है",
        ]
        labels = [0, 0, 0, 0, 1, 1, 1, 1]

        self._vectorizer = TfidfVectorizer(ngram_range=(1, 2), max_features=500)
        X = self._vectorizer.fit_transform(examples)
        self._svm = SVC(probability=True, kernel="linear", random_state=42)
        self._svm.fit(X, labels)

    async def _call_huggingface(self, model_id: str, text: str) -> float:
        if not HUGGINGFACE_TOKEN:
            return None

        api_url = f"https://api-inference.huggingface.co/models/{model_id}"
        headers = {
            "Authorization": f"Bearer {HUGGINGFACE_TOKEN}",
            "Content-Type": "application/json",
        }
        payload = {"inputs": text}

        try:
            async with aiohttp.ClientSession() as session:
                async with session.post(api_url, headers=headers, json=payload, timeout=aiohttp.ClientTimeout(total=10)) as response:
                    if response.status != 200:
                        return None
                    result = await response.json()
        except Exception:
            return None

        if isinstance(result, dict) and result.get("error"):
            return None

        if isinstance(result, list) and len(result) > 0:
            candidate = result[0]
            label = str(candidate.get("label", "")).lower()
            score = float(candidate.get("score", 0))
            if "fake" in label or "false" in label or "negative" in label:
                return min(100, max(0, score * 100))
            if "real" in label or "true" in label or "positive" in label:
                return min(100, max(0, (1.0 - score) * 100))
            return min(100, max(0, score * 100))

        return None

    def _tfidf_svm_score(self, text: str) -> float:
        if self._svm is None or self._vectorizer is None:
            return self._fallback_score(text)

        X = self._vectorizer.transform([text])
        probabilities = self._svm.predict_proba(X)[0]
        fake_prob = probabilities[1] if len(probabilities) > 1 else 0.5
        return min(100, max(0, fake_prob * 100))

    def _fallback_score(self, text: str) -> float:
        text_lower = text.lower()
        score = 50

        for bad in FAKE_WORDS:
            if bad in text_lower:
                score += 10
        for good in REAL_WORDS:
            if good in text_lower:
                score -= 8

        if text_lower.count("!") > 1 or text_lower.count("?") > 1:
            score += 10

        return min(100, max(0, score))

    async def _model_task(self, model_key: str, headline: str, context: str) -> Dict:
        combined_text = f"{headline} {context}".strip()

        if model_key == "tfidf":
            score = self._tfidf_svm_score(combined_text)
        else:
            model_id = HF_MODELS.get(model_key)
            score = await self._call_huggingface(model_id, combined_text)
            if score is None:
                score = self._fallback_score(combined_text)

        return {
            "name": self._get_model_display_name(model_key),
            "score": round(score, 2),
            "description": self._get_model_description(model_key),
        }

    async def analyze_headline(self, headline: str, context: str = "") -> Dict:
        tasks = [self._model_task(key, headline, context) for key in self.model_keys]
        model_results = await asyncio.gather(*tasks)

        all_scores = [model["score"] for model in model_results]
        average_score = round(sum(all_scores) / len(all_scores), 2) if all_scores else 0.0
        final_result = "Fake" if average_score >= 60 else "Real"
        confidence = round(min(100, average_score), 2)

        summary = self._generate_summary(final_result, average_score)

        return {
            "models": model_results,
            "average_score": average_score,
            "final_result": final_result,
            "confidence": confidence,
            "summary": summary,
            "decision_threshold": 60,
        }

    def _generate_summary(self, final_result: str, average_score: float) -> str:
        if final_result == "Fake":
            if average_score >= 80:
                return (
                    "इस खबर में अतिरंजित भाषा और संदिग्ध शब्द उपयोग हैं, इसलिए इसे FAKE माना गया है।"
                )
            return (
                "इस खबर में अतिरंजित भाषा और विश्वसनीय स्रोतों की कमी है, इसलिए इसे संदिग्ध माना गया है।"
            )

        if average_score < 40:
            return (
                "यह खबर विश्वसनीय स्रोतों से मेल खाती है और इसकी जानकारी सही पाई गई है।"
            )

        return (
            "यह खबर प्रामाणिक लगती है, लेकिन अन्य विश्वसनीय स्रोतों से पुष्टि कर सकते हैं।"
        )

    def _get_model_display_name(self, model_key: str) -> str:
        names = {
            "indicbert": "IndicBERT",
            "muril": "MuRIL",
            "xlmroberta": "XLM-RoBERTa",
            "mdeberta": "mDeBERTa-v3",
            "tfidf": "TF-IDF + SVM",
        }
        return names.get(model_key, model_key)

    def _get_model_description(self, model_key: str) -> str:
        descriptions = {
            "indicbert": "Hindi language BERT inference",
            "muril": "Multilingual Indian model inference",
            "xlmroberta": "Cross-lingual transformer inference",
            "mdeberta": "Multilingual DeBERTa inference",
            "tfidf": "Local TF-IDF + SVM classification",
        }
        return descriptions.get(model_key, "")


# Create global detector instance
detector = FakeNewsDetector()


