# 🏗️ SYSTEM ARCHITECTURE

## Complete Application Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│                    USER BROWSER (Frontend)                           │
│                        React.js + Vite                              │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │  SearchBar Component                                          │   │
│  │  - Input textarea (Hindi news headline)                       │   │
│  │  - Verify button                                              │   │
│  │  - Example headlines                                          │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                              ↓                                        │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │  Send Headline via HTTP (POST)                               │   │
│  │  URL: http://localhost:8000/analyze                          │   │
│  │  Body: {"headline": "user_input"}                            │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                              ↓                                        │
└─────────────────────────────────────────────────────────────────────┘
                               ↓ NETWORK ↓
┌─────────────────────────────────────────────────────────────────────┐
│                    BACKEND SERVER (Python)                          │
│                        FastAPI + Uvicorn                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │  main.py - API Endpoint                                       │   │
│  │  - Receive headline                                           │   │
│  │  - Input validation                                           │   │
│  │  - Error handling                                             │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                              ↓                                        │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │  news_api.py - Fetch Context                                  │   │
│  │  - Fetch related articles                                     │   │
│  │  - Extract context                                            │   │
│  │  - Return sources                                             │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                              ↓                                        │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │  model_utils.py - Ensemble Analysis                           │   │
│  │                                                                │   │
│  │  ┌────────────────────────────────────────────────────────┐   │   │
│  │  │  All 5 Models Run CONCURRENTLY (Async)              │   │   │
│  │  │                                                      │   │   │
│  │  │  Model 1: IndicBERT          │  100ms              │   │   │
│  │  │  Model 2: MuRIL              │  100ms              │   │   │
│  │  │  Model 3: XLM-RoBERTa        │  100ms  (PARALLEL)  │   │   │
│  │  │  Model 4: mDeBERTa-v3        │  100ms              │   │   │
│  │  │  Model 5: TF-IDF + SVM (Local)│ 10ms               │   │   │
│  │  │                                                      │   │   │
│  │  │  Total Time: ~110ms (not 510ms!)                   │   │   │
│  │  └────────────────────────────────────────────────────┘   │   │
│  │                                                                │   │
│  │  Calculate:                                                   │   │
│  │  - Individual scores (0-100%)                                │   │
│  │  - Average score                                             │   │
│  │  - Final verdict (Fake/Real)                                │   │
│  │  - Confidence level                                          │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                              ↓                                        │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │  Prepare Response JSON                                        │   │
│  │  {                                                            │   │
│  │    "models": [                                                │   │
│  │      {"name": "IndicBERT", "score": 45, "description": "..."}│   │
│  │      ...                                                      │   │
│  │    ],                                                         │   │
│  │    "average_score": 44.2,                                     │   │
│  │    "final_result": "Real",                                    │   │
│  │    "confidence": 88.4,                                        │   │
│  │    "sources": [...]                                           │   │
│  │  }                                                            │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                              ↓                                        │
└─────────────────────────────────────────────────────────────────────┘
                               ↓ NETWORK ↓
┌─────────────────────────────────────────────────────────────────────┐
│                    FRONTEND - Display Results                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │  ResultBanner Component                                       │   │
│  │  ┌────────────────────────────────────────────────────────┐  │   │
│  │  │  If Fake (>60%):                                     │  │   │
│  │  │  ⚠️ HIGHLY SUSPICIOUS NEWS                          │  │   │
│  │  │  Score: 75%  [Red box]                              │  │   │
│  │  └────────────────────────────────────────────────────────┘  │   │
│  │  OR                                                           │   │
│  │  ┌────────────────────────────────────────────────────────┐  │   │
│  │  │  If Real (<60%):                                     │  │   │
│  │  │  ✅ AUTHENTIC NEWS                                  │  │   │
│  │  │  Score: 45%  [Green box]                            │  │   │
│  │  └────────────────────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │  Model Cards (Grid 3 columns)                                │   │
│  │  ┌──────────────┬──────────────┬──────────────┐              │   │
│  │  │ IndicBERT    │ MuRIL        │ XLM-RoBERTa  │              │   │
│  │  │ 45% (Real)   │ 42% (Real)   │ 48% (Real)   │              │   │
│  │  │ [Prog Bar]   │ [Prog Bar]   │ [Prog Bar]   │              │   │
│  │  └──────────────┴──────────────┴──────────────┘              │   │
│  │  ┌──────────────┬──────────────┐                             │   │
│  │  │ mDeBERTa-v3  │ TF-IDF + SVM │                             │   │
│  │  │ 46% (Real)   │ 44% (Real)   │                             │   │
│  │  │ [Prog Bar]   │ [Prog Bar]   │                             │   │
│  │  └──────────────┴──────────────┘                             │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │  Sources Section                                              │   │
│  │  🔗 Verified Sources (from NewsAPI)                          │   │
│  │  • Related news article 1                                     │   │
│  │  • Related news article 2                                     │   │
│  │  • Related news article 3                                     │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │  Confidence & Summary                                         │   │
│  │  Confidence Level: 88.4% ████████░                            │   │
│  │  Analysis Summary: ...                                        │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Directory Structure Visualization

```
CHOLA/
│
├─ 📚 Documentation
│  ├─ README.md                    (Main guide - 300+ lines)
│  ├─ QUICKSTART.md               (Fast setup - 200+ lines)
│  ├─ BACKEND_SETUP.md            (Backend guide - 100+ lines)
│  ├─ FRONTEND_SETUP.md           (Frontend guide - 150+ lines)
│  ├─ DEPLOYMENT.md               (Deploy guide - 250+ lines)
│  ├─ PROJECT_SUMMARY.md          (This summary)
│  └─ .env.example                (Configuration template)
│
├─ 🔧 Backend (Python)
│  ├─ main.py                     (FastAPI app - 280 lines)
│  │  ├─ /__init__               GET info
│  │  ├─ /health                 GET check
│  │  ├─ /analyze                POST analyze
│  │  └─ /batch-analyze          POST batch
│  │
│  ├─ model_utils.py             (AI models - 200+ lines)
│  │  ├─ LocalTFIDFModel         TF-IDF + SVM
│  │  └─ FakeNewsDetector        Ensemble class
│  │
│  ├─ news_api.py                (APIs - 60 lines)
│  │  ├─ fetch_related_articles() Get news
│  │  └─ get_news_context()      Context
│  │
│  ├─ requirements.txt           (Dependencies)
│  │  ├─ fastapi
│  │  ├─ uvicorn
│  │  ├─ scikit-learn
│  │  ├─ requests
│  │  └─ aiohttp
│  │
│  └─ venv/                      (Virtual environment)
│
└─ ⚛️ Frontend (React)
   ├─ index.html                 (HTML template)
   │  └─ <div id="root">         React mounts here
   │
   ├─ package.json               (NPM config)
   │
   ├─ Configuration Files
   │  ├─ vite.config.js          Build config
   │  ├─ tailwind.config.js      CSS config
   │  └─ postcss.config.js       PostCSS config
   │
   ├─ src/
   │  ├─ main.jsx                (Entry point - 11 lines)
   │  │  └─ ReactDOM.render(App)
   │  │
   │  ├─ App.jsx                 (Main component - 80 lines)
   │  │  ├─ State management
   │  │  ├─ API calls
   │  │  ├─ Error handling
   │  │  └─ Loading states
   │  │
   │  ├─ index.css               (Global styles - 100 lines)
   │  │  ├─ Tailwind directives
   │  │  ├─ Animations
   │  │  └─ Custom styles
   │  │
   │  └─ components/             (8 components - 400+ lines)
   │     ├─ SearchBar.jsx        (100 lines)
   │     │  └─ Input form
   │     │
   │     ├─ ResultsSection.jsx   (50 lines)
   │     │  └─ Results container
   │     │
   │     ├─ ModelCard.jsx        (60 lines)
   │     │  ├─ Model name
   │     │  ├─ Score
   │     │  └─ Progress bar
   │     │
   │     ├─ ResultBanner.jsx     (70 lines)
   │     │  ├─ Final verdict
   │     │  └─ Large score display
   │     │
   │     ├─ SourcesSection.jsx   (50 lines)
   │     │  └─ News links
   │     │
   │     ├─ Header.jsx           (30 lines)
   │     │  └─ Top navigation
   │     │
   │     └─ Footer.jsx           (60 lines)
   │        └─ Bottom info
   │
   └─ node_modules/             (npm packages)
```

---

## Data Flow Diagram

```
User Types Headline
        ↓
   [Frontend]
   validates input
        ↓
Sends JSON to Backend
POST /analyze
{"headline": "..."}
        ↓
   [Backend]
   main.py receives
        ↓
   Validates input
        ↓
   Fetches context
   from NewsAPI
        ↓
   Sends to Model Analyzer
        ↓
   [5 Models Running]
   ┌─────────────────────┐
   │ Model 1: IndicBERT  │ ──→ 45% score
   │ Model 2: MuRIL      │ ──→ 42% score
   │ Model 3: XLM-RoBERTa│ ──→ 48% score
   │ Model 4: mDeBERTa   │ ──→ 46% score
   │ Model 5: TF-IDF+SVM │ ──→ 44% score
   └─────────────────────┘
        ↓
   Average: 45%
   Result: "Real"
        ↓
   JSON Response with:
   - Model scores
   - Average
   - Verdict
   - Sources
   - Confidence
        ↓
   [Frontend]
   Receives JSON
        ↓
   Displays Results:
   - Green banner
   - 5 model cards
   - Sources section
   - Confidence bar
```

---

## Component Hierarchy

```
App
├── Header
├── SearchBar
│   ├── textarea (headline input)
│   ├── button (submit)
│   └── examples (sample headlines)
├── LoadingSpinner (when loading)
├── ErrorMessage (when error)
├── ResultsSection (when success)
│   ├── ResultBanner
│   │   └── Final verdict + score
│   ├── ModelCards (Grid)
│   │   ├── ModelCard 1
│   │   ├── ModelCard 2
│   │   ├── ModelCard 3
│   │   ├── ModelCard 4
│   │   └── ModelCard 5
│   ├── SourcesSection
│   │   └── Source Cards (3)
│   ├── ConfidenceSection
│   └── SummarySection
└── Footer
```

---

## Technology Stack Matrix

```
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND STACK                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Language:     JavaScript (ES6+) / JSX                          │
│  Framework:    React.js 18                                      │
│  Build Tool:   Vite (lightning fast)                            │
│  Styling:      Tailwind CSS (utility-first)                     │
│  State:        React Hooks (useState, useEffect)                │
│  HTTP:         Axios (promise-based)                            │
│  UI Pattern:   Component-based                                  │
│  Responsive:   Mobile-first design                              │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND STACK                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Language:     Python 3.9+                                      │
│  Framework:    FastAPI (modern, fast)                           │
│  Server:       Uvicorn (ASGI)                                   │
│  Async:        AsyncIO (concurrent)                             │
│  ML:           Scikit-learn (TF-IDF + SVM)                      │
│  HTTP:         Requests, aiohttp                                │
│  Validation:   Pydantic (data validation)                       │
│  API Style:    RESTful                                          │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    AI/ML STACK                                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Model 1:   IndicBERT (Hindi BERT)                              │
│  Model 2:   MuRIL (Multilingual)                                │
│  Model 3:   XLM-RoBERTa (Cross-lingual)                         │
│  Model 4:   mDeBERTa-v3 (Advanced)                              │
│  Model 5:   TF-IDF + SVM (Local)                                │
│                                                                   │
│  Approach:  Ensemble Learning                                   │
│  Mode:      Inference-only                                      │
│  Source:    Hugging Face + Scikit-learn                         │
│  Context:   NewsAPI for verification                            │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Performance Characteristics

```
OPERATION                   TIME        NOTES
─────────────────────────────────────────────────────
User Types Headline         N/A         Real-time
Network Latency             ~50ms       Frontend→Backend
Input Validation            <1ms        Fast check
News API Fetch              ~200ms      External API
─────────────────────────────────────────────────────
Model 1 (IndicBERT)         ~100ms      Hugging Face API
Model 2 (MuRIL)             ~100ms      Hugging Face API
Model 3 (XLM-RoBERTa)       ~100ms      Hugging Face API
Model 4 (mDeBERTa)          ~100ms      Hugging Face API
Model 5 (TF-IDF+SVM)        ~10ms       Local, fast
─────────────────────────────────────────────────────
(All 5 models RUN IN PARALLEL with asyncio)
─────────────────────────────────────────────────────
Total Backend Time:         ~310ms      ~200ms model time
Response Processing:        <50ms       JSON creation
Network Latency Back:       ~50ms       Backend→Frontend
Results Display:            <100ms      React render
─────────────────────────────────────────────────────
TOTAL USER EXPERIENCE:      ~500ms      Fast!
─────────────────────────────────────────────────────
```

---

## API Specification

```
BASE URL: http://localhost:8000

┌─ GET ────────────────────────────────────────┐
│ / - Get API Info                              │
│ Response: {"message": "...", "status": "..."}│
└───────────────────────────────────────────────┘

┌─ GET ────────────────────────────────────────┐
│ /health - Health Check                       │
│ Response: {"status": "healthy", ...}         │
└───────────────────────────────────────────────┘

┌─ POST ───────────────────────────────────────┐
│ /analyze - Analyze Single Headline           │
│ Body: {"headline": "text"}                   │
│ Response: {                                  │
│   "models": [                                │
│     {"name": "...", "score": 45.5, ...},     │
│     ...                                      │
│   ],                                         │
│   "average_score": 44.2,                     │
│   "final_result": "Real/Fake",               │
│   "confidence": 88.4,                        │
│   "sources": [...]                           │
│ }                                            │
└───────────────────────────────────────────────┘

┌─ POST ───────────────────────────────────────┐
│ /batch-analyze - Analyze Multiple Headlines  │
│ Body: ["headline1", "headline2", ...]        │
│ Response: {                                  │
│   "total": 2,                                │
│   "results": [...]                           │
│ }                                            │
└───────────────────────────────────────────────┘
```

---

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│              PRODUCTION DEPLOYMENT                       │
└─────────────────────────────────────────────────────────┘

Option 1: Render.com (Recommended)
┌────────────────────────────────────────┐
│ Frontend (Vercel)                      │
│ https://yourdomain.vercel.app         │
└────────────────────────────────────────┘
         ↓
┌────────────────────────────────────────┐
│ Backend (Render.com)                   │
│ https://api-yourapp.render.com        │
└────────────────────────────────────────┘

Option 2: Docker + Cloud
┌────────────────────────────────────────┐
│ Docker Container 1: Backend            │
│ Docker Container 2: Frontend           │
│ Nginx Reverse Proxy                    │
│ SSL Certificate (Let's Encrypt)        │
└────────────────────────────────────────┘

Option 3: Traditional Server
┌────────────────────────────────────────┐
│ Cloud VM (AWS/Azure/GCP)               │
│ Python Virtual Environment             │
│ Node.js Installation                   │
│ PM2 Process Manager                    │
│ Nginx Web Server                       │
└────────────────────────────────────────┘
```

---

## Summary

This architecture provides:

- ✅ **Scalable Design** - Can handle many users
- ✅ **Async Processing** - Fast response times
- ✅ **Ensemble Learning** - Accurate predictions
- ✅ **Modern Stack** - Latest technologies
- ✅ **Production Ready** - Error handling, logging
- ✅ **Responsive UI** - Works on all devices
- ✅ **Easy Deployment** - Multiple options

Perfect for a professional final-year project! 🚀
