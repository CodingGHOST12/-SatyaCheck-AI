"""
News API integration for fetching related articles
"""

import os
import aiohttp
from typing import List, Dict
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()

NEWS_API_KEY = os.getenv("NEWS_API_KEY", "")
GOOGLE_CSE_KEY = os.getenv("GOOGLE_CSE_API_KEY", "")
GOOGLE_CSE_ID = os.getenv("GOOGLE_CSE_ID", "")


async def _fetch_newsapi(headline: str) -> List[Dict]:
    async with aiohttp.ClientSession() as session:
        url = "https://newsapi.org/v2/everything"
        params = {
            "q": f'"{headline}"',  # Exact phrase search
            "sortBy": "relevancy",
            "language": "en",  # Try English first
            "pageSize": 5,
            "apiKey": NEWS_API_KEY,
        }
        async with session.get(url, params=params, timeout=aiohttp.ClientTimeout(total=8)) as resp:
            if resp.status != 200:
                return []
            data = await resp.json()
            articles = data.get("articles", [])

            # Filter out articles without URLs or titles
            filtered_articles = [
                article for article in articles
                if article.get("url") and article.get("title") and len(article.get("title", "")) > 10
            ]

            return [
                {
                    "title": article.get("title", "Untitled")[:120],
                    "link": article.get("url", ""),
                    "source": article.get("source", {}).get("name", "Unknown Source"),
                    "description": article.get("description", "No description available.")[:200],
                    "date": article.get("publishedAt", "")[:10] if article.get("publishedAt") else "",
                }
                for article in filtered_articles[:3]
            ]


async def _fetch_google_cse(headline: str) -> List[Dict]:
    async with aiohttp.ClientSession() as session:
        url = "https://www.googleapis.com/customsearch/v1"
        params = {
            "key": GOOGLE_CSE_KEY,
            "cx": GOOGLE_CSE_ID,
            "q": f'"{headline}" news',  # Add "news" to search query
            "num": 5,
            "dateRestrict": "m1",  # Last month
        }
        async with session.get(url, params=params, timeout=aiohttp.ClientTimeout(total=8)) as resp:
            if resp.status != 200:
                return []
            data = await resp.json()
            items = data.get("items", [])

            # Filter for news-like results
            news_items = [
                item for item in items
                if item.get("link") and "news" in item.get("link", "").lower()
            ]

            return [
                {
                    "title": item.get("title", "Untitled")[:120],
                    "link": item.get("link", ""),
                    "source": item.get("displayLink", "Unknown Source"),
                    "description": item.get("snippet", "No description available.")[:200],
                    "date": "",
                }
                for item in (news_items or items)[:3]
            ]


async def fetch_related_articles(headline: str) -> List[Dict]:
    """
    Fetch related news articles for a given headline.
    Tries multiple search strategies for better results.
    """
    try:
        # First try with the original headline
        if NEWS_API_KEY:
            articles = await _fetch_newsapi(headline)
            if articles:
                return articles

        if GOOGLE_CSE_KEY and GOOGLE_CSE_ID:
            articles = await _fetch_google_cse(headline)
            if articles:
                return articles

        # If no results and headline contains Hindi, try English keywords
        if any('\u0900' <= char <= '\u097f' for char in headline):
            # Extract key Hindi words and translate to common English terms
            hindi_keywords = headline.split()
            english_search = _translate_hindi_keywords(hindi_keywords)
            if english_search != headline:
                if NEWS_API_KEY:
                    articles = await _fetch_newsapi(english_search)
                    if articles:
                        return articles

                if GOOGLE_CSE_KEY and GOOGLE_CSE_ID:
                    articles = await _fetch_google_cse(english_search)
                    if articles:
                        return articles

        # Try searching for key terms only
        key_terms = headline.split()[:3]  # First 3 words
        simplified_search = " ".join(key_terms)
        if simplified_search != headline:
            if NEWS_API_KEY:
                articles = await _fetch_newsapi(simplified_search)
                if articles:
                    return articles

        return []
    except Exception as e:
        print(f"Error fetching articles: {str(e)}")
        return []


def _translate_hindi_keywords(keywords: List[str]) -> str:
    """
    Simple keyword translation for common Hindi news terms
    """
    translations = {
        "भारत": "India",
        "सरकार": "government",
        "मंत्री": "minister",
        "प्रधानमंत्री": "prime minister",
        "राष्ट्रपति": "president",
        "विधानसभा": "assembly",
        "चुनाव": "election",
        "पुलिस": "police",
        "कोर्ट": "court",
        "न्यायालय": "court",
        "अदालत": "court",
        "महिला": "woman",
        "पुरुष": "man",
        "बच्चा": "child",
        "शिक्षा": "education",
        "स्वास्थ्य": "health",
        "करोड़": "crore",
        "लाख": "lakh",
        "नई": "new",
        "पुरानी": "old",
        "बड़ी": "big",
        "छोटी": "small",
        "अच्छी": "good",
        "खराब": "bad",
        "महंगी": "expensive",
        "सस्ती": "cheap",
    }

    translated = []
    for keyword in keywords[:5]:  # Limit to first 5 keywords
        if keyword in translations:
            translated.append(translations[keyword])
        else:
            translated.append(keyword)

    return " ".join(translated)


async def get_news_context(headline: str) -> (str, List[Dict]):
    try:
        articles = await fetch_related_articles(headline)
        context = " ".join(
            [f"{article['title']} {article.get('description', '')}" for article in articles]
        )
        return context[:450], articles
    except Exception as e:
        print(f"Error getting news context: {str(e)}")
        return "", []
