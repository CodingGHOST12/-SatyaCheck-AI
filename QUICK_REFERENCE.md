# ⚡ QUICK REFERENCE CARD

## 🚀 RUN PROJECT IN 60 SECONDS

### Terminal 1: Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

✅ **Wait for**: `INFO:     Uvicorn running on http://0.0.0.0:8000`

### Terminal 2: Frontend (NEW TERMINAL)

```bash
cd frontend
npm install
npm run dev
```

✅ **Wait for**: `Local:   http://127.0.0.1:5173/`

### Open Browser

→ Visit `http://localhost:5173/`

---

## 📋 COMMON COMMANDS

### Backend Commands

| Command                           | What it does               |
| --------------------------------- | -------------------------- |
| `python -m venv venv`             | Create virtual environment |
| `venv\Scripts\activate`           | Activate venv (Windows)    |
| `source venv/bin/activate`        | Activate venv (Mac/Linux)  |
| `pip install -r requirements.txt` | Install Python packages    |
| `python main.py`                  | Start backend server       |
| `pip list`                        | Show installed packages    |
| `pip install numpy`               | Install new package        |
| `pip freeze > requirements.txt`   | Save dependencies          |
| `deactivate`                      | Exit virtual environment   |

### Frontend Commands

| Command                   | What it does             |
| ------------------------- | ------------------------ |
| `npm install`             | Install npm packages     |
| `npm run dev`             | Start dev server         |
| `npm run build`           | Build for production     |
| `npm run preview`         | Preview production build |
| `npm list`                | Show installed packages  |
| `npm install axios`       | Install new package      |
| `npm update`              | Update all packages      |
| `npm cache clean --force` | Clear npm cache          |

### Useful Shortcuts

| Keyboard                | Action                   |
| ----------------------- | ------------------------ |
| `Ctrl + C`              | Stop server              |
| `Ctrl + L`              | Clear terminal           |
| `Ctrl + Shift + Delete` | Hard refresh browser     |
| `F12`                   | Open DevTools            |
| `Ctrl + J`              | Open terminal in VS Code |

---

## 🔧 CONFIGURATION FILES

### .env (Backend)

```env
HF_API_TOKEN=your_token
NEWS_API_KEY=your_key
DEBUG=True
SERVER_PORT=8000
```

### .env (Frontend)

```env
VITE_API_URL=http://localhost:8000
```

---

## 📊 PROJECT STRUCTURE

```
CHOLA/
├── backend/          → Python FastAPI
├── frontend/         → React.js
├── README.md         → Full guide
├── QUICKSTART.md     → Fast setup
└── DEPLOYMENT.md     → Deploy guide
```

---

## 🌐 IMPORTANT URLS

| Service  | URL                          | Purpose      |
| -------- | ---------------------------- | ------------ |
| Frontend | http://localhost:5173        | React app    |
| Backend  | http://localhost:8000        | API server   |
| API Docs | http://localhost:8000/docs   | Swagger docs |
| Health   | http://localhost:8000/health | Server check |

---

## 📱 TEST HEADLINES

**Real News Examples:**

- "भारत के विदेश मंत्री ने संयुक्त राष्ट्र में भाषण दिया"
- "सरकार ने नई शिक्षा नीति की घोषणा की"

**Suspicious Examples:**

- "एक्सक्लूसिव: राजनेता के खिलाफ षड्यंत्र का पर्दाफाश"
- "चौंकाने वाली खबर जो कहीं और नहीं मिलेगी"

---

## 🐛 QUICK TROUBLESHOOTING

| Problem                    | Solution                                                  |
| -------------------------- | --------------------------------------------------------- |
| Backend won't start        | Check port 8000, run `python main.py`                     |
| Frontend won't start       | Run `npm install` first                                   |
| "Cannot connect to server" | Start backend in Terminal 1                               |
| "Module not found"         | Install: `pip install -r requirements.txt`                |
| Port 8000 in use           | `netstat -ano \| findstr :8000` → `taskkill /PID <ID> /F` |
| CSS not loading            | Hard refresh: `Ctrl+Shift+Delete`                         |
| API errors                 | Check backend console for errors                          |

---

## 🎯 PROJECT FEATURES

✅ 5 AI Models  
✅ Ensemble Learning  
✅ Internet Verification  
✅ Beautiful UI  
✅ Responsive Design  
✅ Loading States  
✅ Error Handling  
✅ Fast Performance

---

## 🚀 DEPLOYMENT QUICK LINKS

- **Backend Hosting**: [Render.app](https://render.com) | [Railway.app](https://railway.app)
- **Frontend Hosting**: [Vercel](https://vercel.com) | [Netlify](https://netlify.com)
- **Full Guide**: See DEPLOYMENT.md

---

## 📚 KEY FILES

| File                            | Purpose                |
| ------------------------------- | ---------------------- |
| `backend/main.py`               | FastAPI server         |
| `backend/model_utils.py`        | AI models              |
| `frontend/src/App.jsx`          | React main app         |
| `frontend/src/components/*.jsx` | React components       |
| `README.md`                     | Complete documentation |
| `QUICKSTART.md`                 | Setup guide            |

---

## 💡 TIPS

1. **Keep both terminals open** while developing
2. **Backend must run first**, then frontend
3. **Check terminal output** for errors
4. **Use F12** to debug frontend
5. **Hard refresh browser** if CSS looks wrong
6. **Read error messages carefully** - they help!

---

## 🎓 FILES TO READ (IN ORDER)

1. **QUICKSTART.md** ← Start here! (5 min read)
2. **README.md** ← Comprehensive guide (20 min)
3. **ARCHITECTURE.md** ← Understand structure (10 min)
4. **Code Comments** ← In each file

---

## 📞 HELP CHECKLIST

- [ ] Read QUICKSTART.md
- [ ] Read error messages
- [ ] Check terminal output
- [ ] Check browser console (F12)
- [ ] Check if both servers running
- [ ] Hard refresh browser
- [ ] Read README.md
- [ ] Check GitHub for similar issues

---

## 🎉 YOU'RE READY!

**Next Step**: Open QUICKSTART.md and follow it! 🚀

---

**Version**: 1.0.0 Complete  
**Status**: ✅ Ready to Use  
**Good Luck!** 🎓
