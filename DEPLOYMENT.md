# 🚀 DEPLOYMENT GUIDE

## Before Deployment

Checklist:

- [ ] Test application locally
- [ ] All API keys obtained
- [ ] Code reviewed and tested
- [ ] Dependencies listed correctly
- [ ] README updated
- [ ] Environment variables documented

---

## Deployment Options

### Option 1: Heroku (Backend)

#### Prerequisites

- Heroku account (free tier available)
- Heroku CLI installed

#### Steps

1. **Login to Heroku**

```bash
heroku login
```

2. **Create app**

```bash
heroku create your-app-name
```

3. **Set environment variables**

```bash
heroku config:set HF_API_TOKEN=your_token
heroku config:set NEWS_API_KEY=your_key
```

4. **Create Procfile** in backend folder:

```
web: uvicorn main:app --host 0.0.0.0 --port $PORT
```

5. **Deploy**

```bash
git push heroku main
```

6. **View logs**

```bash
heroku logs --tail
```

---

### Option 2: Railway.app (Backend) - RECOMMENDED

#### Prerequisites

- Railway account (free tier)
- GitHub account

#### Steps

1. Visit https://railway.app
2. Click "New Project"
3. Select "Deploy from GitHub"
4. Connect your GitHub repo
5. Add environment variables in dashboard
6. Auto-deploys on git push!

Cost: $5/month (free tier available)

---

### Option 3: Render (Backend)

#### Steps

1. Visit https://render.com
2. Connect GitHub
3. Create "New Web Service"
4. Select Python environment
5. Build command: `pip install -r requirements.txt`
6. Start command: `uvicorn main:app --host 0.0.0.0 --port 8000`
7. Add environment variables
8. Deploy!

Cost: Free tier available

---

### Option 4: Vercel (Frontend) - RECOMMENDED

#### Prerequisites

- Vercel account
- GitHub connected

#### Steps

1. Visit https://vercel.com
2. Click "New Project"
3. Import your GitHub repo
4. Select frontend folder
5. Set environment variable:
   ```
   VITE_API_URL=your_backend_url
   ```
6. Deploy!

Cost: Free for public projects

---

### Option 5: Netlify (Frontend)

#### Steps

1. Build frontend:

```bash
cd frontend
npm run build
```

2. Visit https://netlify.com
3. Drag & drop the `dist/` folder
4. Or connect GitHub for auto-deploys

Cost: Free tier available

---

## Full Stack Deployment

### Using Docker (Recommended for production)

#### Create Docker Compose file

In project root, create `docker-compose.yml`:

```yaml
version: "3.8"

services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - HF_API_TOKEN=${HF_API_TOKEN}
      - NEWS_API_KEY=${NEWS_API_KEY}
    volumes:
      - ./backend:/app

  frontend:
    build: ./frontend
    ports:
      - "5173:5173"
    environment:
      - VITE_API_URL=http://backend:8000
    depends_on:
      - backend

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
    depends_on:
      - backend
      - frontend
```

#### Create Backend Dockerfile

Create `backend/Dockerfile`:

```dockerfile
FROM python:3.10-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

#### Create Frontend Dockerfile

Create `frontend/Dockerfile`:

```dockerfile
FROM node:18-alpine as builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### Run with Docker

```bash
# Build images
docker-compose build

# Start services
docker-compose up

# Stop services
docker-compose down
```

---

## Environment Variables in Production

### Backend Variables

```
HF_API_TOKEN=your_huggingface_token
NEWS_API_KEY=your_newsapi_key
DEBUG=False
SERVER_PORT=8000
CORS_ORIGINS=https://yourdomain.com
```

### Frontend Variables

```
VITE_API_URL=https://your-backend.com
VITE_API_TIMEOUT=30000
VITE_DEBUG=false
```

---

## Domain Setup

### Buy Domain

1. GoDaddy, Namecheap, or similar
2. Point to your hosting service's nameservers

### SSL Certificate

Most hosting providers include free SSL (HTTPS).

### DNS Configuration

For Vercel:

```
CNAME   your-domain.com   cname.vercel.com
```

For Netlify:

```
CNAME   your-domain.com   your-site.netlify.com
```

---

## Monitoring & Logging

### Backend Logs

Heroku:

```bash
heroku logs --tail
```

Railway:
Dashboard → Logs tab

Render:
Dashboard → Logs tab

### Frontend Monitoring

Vercel Analytics: Built-in, free

Netlify Analytics: Built-in, free

---

## Performance Optimization

### Backend

- Enable caching
- Use production server (Gunicorn)
- Optimize database queries
- Use connection pooling

### Frontend

- Compress images
- Code splitting
- CSS minification
- Asset optimization

Check build:

```bash
npm run build
# Check dist folder size
```

---

## Security Checklist

- [ ] Never commit API keys
- [ ] Use HTTPS everywhere
- [ ] Validate all inputs
- [ ] Rate limiting enabled
- [ ] CORS properly configured
- [ ] Secrets in environment variables
- [ ] Dependencies up to date
- [ ] No hardcoded passwords

---

## Maintenance

### Regular Updates

```bash
# Backend
pip list --outdated
pip install --upgrade package-name

# Frontend
npm outdated
npm update
```

### Monitoring

- Check error logs daily
- Monitor API response times
- Track user analytics
- Monitor server resources

---

## Cost Estimation (Monthly)

| Service           | Free Tier    | Paid       |
| ----------------- | ------------ | ---------- |
| Backend (Render)  | $0-7.50      | $7+        |
| Frontend (Vercel) | $0           | $20+ (Pro) |
| Database          | $0-15        | $15+       |
| **Total**         | **$0-22.50** | **$42+**   |

---

## Troubleshooting Deployment

### Application won't start

- Check logs for errors
- Verify environment variables
- Check Python version compatibility
- Verify all dependencies in requirements.txt

### CORS errors in production

- Update `CORS_ORIGINS` in backend
- Check frontend URL matches

### Slow performance

- Check API response times
- Look for N+1 database queries
- Optimize model inference
- Add caching

### Database issues

- Check connection string
- Verify credentials
- Check database size limits

---

## GitHub Actions CI/CD (Advanced)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-python@v4
      - run: pip install -r backend/requirements.txt
      - run: pytest
      - name: Deploy to Render
        run: curl ${{ secrets.RENDER_WEBHOOK }}
```

---

For questions, check the main README.md!
