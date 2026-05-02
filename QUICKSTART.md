# COMPLETE SETUP & RUN GUIDE

## 📋 Pre-Requirements

- Python 3.9 or higher
- Node.js 16 or higher (with npm)
- A code editor (VS Code recommended)

---

## 🚀 COMPLETE SETUP (Step-by-Step)

### STEP 1: Navigate to Project Folder

```bash
cd CHOLA
```

### STEP 2: Setup Backend

#### 2.1 Open Terminal 1 and navigate to backend

```bash
cd backend
```

#### 2.2 Create Virtual Environment

**Windows (PowerShell or Command Prompt):**

```bash
python -m venv venv
venv\Scripts\activate
```

**Mac/Linux (Terminal):**

```bash
python3 -m venv venv
source venv/bin/activate
```

You should see `(venv)` at the start of your command line.

#### 2.3 Install Python Dependencies

```bash
pip install -r requirements.txt
```

Wait for installation to complete (takes 2-5 minutes)

#### 2.4 Run Backend Server

```bash
python main.py
```

✅ **Success** - You should see:

```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

**Keep this terminal open!** Don't close it.

---

### STEP 3: Setup Frontend

#### 3.1 Open Terminal 2 and navigate to frontend

```bash
# In a NEW terminal window
cd frontend
```

#### 3.2 Install Node Packages

```bash
npm install
```

Wait for installation to complete (2-3 minutes)

#### 3.3 Start Frontend Server

```bash
npm run dev
```

✅ **Success** - You should see:

```
  ➜  Local:   http://127.0.0.1:5173/
```

**Keep this terminal open too!**

---

## 🌐 ACCESSING THE APPLICATION

1. **Open your web browser** (Chrome, Firefox, Edge, Safari)
2. **Go to**: http://localhost:5173/
3. **You should see**: SatyaCheck AI homepage

---

## 💻 USING THE APPLICATION

### Test the System

1. **Paste a Hindi headline** in the search box
   - Example: "भारत में नई शिक्षा नीति की घोषणा की गई"
   - Or: "यह समाचार पूरी तरह झूठ है"

2. **Click "समाचार सत्यापित करें"** (Verify News button)

3. **Wait for results** (takes 3-5 seconds)

4. **View the results**:
   - Final verdict banner (Red for Fake, Green for Real)
   - 5 AI model scores
   - Confidence percentage
   - Related sources
   - Analysis summary

---

## 🧪 TEST HEADLINES

Try these to see how the system works:

**Real News Examples:**

- "भारत के प्रधानमंत्री ने संयुक्त राष्ट्र में भाषण दिया"
- "राजस्थान में नई पर्यटन योजना शुरू की गई"
- "सरकार ने शिक्षा बजट में वृद्धि की घोषणा की"

**Suspicious Examples:**

- "यह एक्सक्लूसिव खबर है जो कहीं और नहीं मिलेगी"
- "शक्तिशाली नेता के खिलाफ जबरदस्त षड्यंत्र का पर्दाफाश"
- "सेलिब्रिटी ने चौंकाने वाली खबर दी"

---

## 📱 MOBILE TESTING

The app is fully responsive. Test on your phone:

1. **Get your computer's IP address**:
   - Windows: Run `ipconfig` in command prompt, look for IPv4
   - Mac/Linux: Run `ifconfig` in terminal

2. **On your phone, open browser and go to**:
   - `http://YOUR_IP_ADDRESS:5173/`
   - Replace YOUR_IP_ADDRESS with your actual IP

---

## 🔧 TROUBLESHOOTING

### Problem: "Cannot GET /"

**Solution**:

- Make sure backend is running (Terminal 1)
- Check if `python main.py` is showing "Uvicorn running"

### Problem: Frontend shows "Cannot connect to server"

**Solution**:

- Backend must be running first
- Check Terminal 1 for errors
- Restart backend with `python main.py`

### Problem: "Module not found" error

**Solution**:

```bash
# In backend folder, reactivate venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux

# Reinstall dependencies
pip install -r requirements.txt
```

### Problem: Port 8000 is already in use

**Solution**:

```bash
# Windows - Kill process
netstat -ano | findstr :8000
taskkill /PID <the_PID_number> /F

# Mac/Linux - Kill process
lsof -i :8000
kill -9 <the_PID_number>
```

### Problem: npm install fails

**Solution**:

```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

## 🛑 STOPPING THE PROJECT

When you're done:

### Terminal 1 (Backend)

- Press `Ctrl + C`

### Terminal 2 (Frontend)

- Press `Ctrl + C`

Both servers will stop.

---

## 🔄 RESTARTING THE PROJECT

Next time you want to run it:

### Terminal 1

```bash
cd backend
venv\Scripts\activate  # Windows OR source venv/bin/activate # Mac/Linux
python main.py
```

### Terminal 2

```bash
cd frontend
npm run dev
```

---

## 📊 PROJECT STRUCTURE

```
CHOLA/
├── backend/
│   ├── main.py                 ← Main FastAPI server
│   ├── model_utils.py          ← AI model code
│   ├── news_api.py             ← News integration
│   ├── requirements.txt        ← Python packages
│   └── venv/                   ← Virtual environment (created)
│
├── frontend/
│   ├── src/
│   │   ├── components/         ← React components
│   │   ├── App.jsx            ← Main app
│   │   └── index.css          ← Styles
│   ├── package.json           ← npm packages
│   ├── index.html             ← HTML page
│   └── node_modules/          ← npm packages (created)
│
└── README.md                  ← Full documentation
```

---

## 🎯 KEY FEATURES

✅ **5 AI Models**: Ensemble learning approach  
✅ **Hindi Language**: Supports Hindi news  
✅ **Internet Verification**: Fetches related articles  
✅ **Beautiful UI**: Modern, responsive design  
✅ **Fast Performance**: Async operations  
✅ **Error Handling**: Graceful error messages  
✅ **Mobile Ready**: Works on phones and tablets  
✅ **Production Code**: Well-organized, commented

---

## 📚 WHAT'S HAPPENING BEHIND THE SCENES

### When you submit a headline:

1. **Frontend** sends headline to backend
2. **Backend** receives the text
3. **Model 1 (IndicBERT)** analyzes the text
4. **Model 2 (MuRIL)** analyzes the text
5. **Model 3 (XLM-RoBERTa)** analyzes the text
6. **Model 4 (mDeBERTa)** analyzes the text
7. **Model 5 (TF-IDF + SVM)** analyzes the text
8. **Results combined** → Average score calculated
9. **Final verdict** generated
10. **Sources fetched** from news APIs
11. **All results sent back** to frontend
12. **Beautiful display** shown to user

---

## 🚀 NEXT STEPS

### To add more features:

1. **Add authentication** - Create login system
2. **Store history** - Save analyzed headlines
3. **Real APIs** - Use actual NewsAPI and HuggingFace
4. **Database** - Store results in MongoDB/PostgreSQL
5. **More languages** - Add English, Marathi, etc.
6. **Share buttons** - Let users share results
7. **Analytics** - Track which news is most suspicious

---

## 💾 IMPORTANT NOTES

1. **Keep both terminals open** while using the app
2. **Backend must run before frontend** starts properly
3. **Don't close terminals** - app won't work
4. **Virtual environment** keeps Python packages isolated
5. **node_modules folder** is large but normal

---

## 📞 GETTING HELP

If something doesn't work:

1. **Check the README.md** - Comprehensive guide
2. **Read error messages** - Usually explains the problem
3. **Check Terminal output** - Errors shown there
4. **Verify all steps** - Make sure nothing was skipped
5. **Try restarting** - Close and reopen terminals

---

## 🎓 LEARNING VALUE

This project demonstrates:

- ✅ Full-stack web development
- ✅ AI/ML integration
- ✅ Frontend design (React + Tailwind)
- ✅ Backend API design (FastAPI)
- ✅ Async programming
- ✅ Error handling & validation
- ✅ Ensemble learning
- ✅ Production-ready code

Perfect for a final-year BCA project!

---

**Happy Coding! 🚀**

_Version: 1.0.0_  
_Project: Hindi Fake News Detection System_
