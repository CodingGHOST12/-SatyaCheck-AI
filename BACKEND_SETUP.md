# BACKEND SETUP GUIDE

## Quick Start

### 1. Create Virtual Environment

```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Run Server

```bash
python main.py
```

Server will start on: http://localhost:8000

## Environment Variables

Create a `.env` file in the backend folder:

```env
# Hugging Face API Token (optional - demo works without it)
HF_API_TOKEN=hf_YOUR_TOKEN_HERE

# NewsAPI Key (optional - demo works without it)
NEWS_API_KEY=YOUR_NEWS_API_KEY

# Server Settings
SERVER_HOST=0.0.0.0
SERVER_PORT=8000
DEBUG=True
```

## Project Files

### main.py

- Main FastAPI application
- API routes and endpoints
- CORS configuration
- Error handling
- Server initialization

### model_utils.py

- AI model implementations
- LocalTFIDFModel class for TF-IDF + SVM
- FakeNewsDetector class for ensemble analysis
- Async model prediction methods

### news_api.py

- News API integration
- Article fetching
- Context generation for models

### requirements.txt

- All Python dependencies
- FastAPI, Uvicorn, scikit-learn, etc.

## API Testing

### Using Browser

- GET: http://localhost:8000/
- GET: http://localhost:8000/health

### Using cURL

```bash
# Analyze a headline
curl -X POST http://localhost:8000/analyze \
  -H "Content-Type: application/json" \
  -d '{"headline":"भारत में नई शिक्षा नीति"}'
```

### Using Python

```python
import requests

response = requests.post(
    'http://localhost:8000/analyze',
    json={'headline': 'भारत में नई शिक्षा नीति'}
)
print(response.json())
```

## Production Deployment

### Using Gunicorn (Better than Uvicorn for production)

```bash
pip install gunicorn
gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app
```

### Docker Deployment

Create `Dockerfile`:

```dockerfile
FROM python:3.10-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Build and run:

```bash
docker build -t hindi-fake-news-backend .
docker run -p 8000:8000 hindi-fake-news-backend
```

## Debugging

### Enable Debug Logging

In `main.py`, change:

```python
logger.setLevel(logging.DEBUG)
```

### Check Server Health

```bash
curl http://localhost:8000/health
```

### Monitor Requests

All requests are logged. Check console output for request details.

## Performance Tips

1. **Use async/await** - Already implemented
2. **Cache model predictions** - Can be added
3. **Batch processing** - Already available at `/batch-analyze`
4. **Use connection pooling** - Already in place with aiohttp
5. **Optimize TF-IDF** - Can increase max_features if needed

## Common Issues & Solutions

### ImportError: No module named 'fastapi'

```bash
# Activate venv first, then install
pip install -r requirements.txt
```

### Port 8000 already in use

```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :8000
kill -9 <PID>
```

### CORS Error

Already configured in main.py. Adjust if needed:

```python
allow_origins=["http://localhost:5173"]  # Frontend URL
```

---

For more details, see README.md
