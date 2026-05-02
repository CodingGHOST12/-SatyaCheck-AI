# FRONTEND SETUP GUIDE

## Quick Start

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

Server will start on: http://localhost:5173

### 3. Build for Production

```bash
npm run build
```

Output will be in `dist/` folder

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx          # Main input form
│   │   ├── ResultsSection.jsx     # Results container
│   │   ├── ModelCard.jsx          # Individual model score card
│   │   ├── ResultBanner.jsx       # Final verdict banner
│   │   ├── SourcesSection.jsx     # News sources display
│   │   ├── Header.jsx             # Top navigation
│   │   └── Footer.jsx             # Bottom section
│   ├── App.jsx                    # Main component
│   ├── main.jsx                   # React entry point
│   └── index.css                  # Global styles
├── index.html                     # HTML template
├── package.json                   # Dependencies
├── vite.config.js                # Build config
├── tailwind.config.js            # Tailwind config
└── postcss.config.js             # PostCSS config
```

## Configuration

### Backend URL

Edit `src/App.jsx` to change backend URL:

```javascript
const response = await axios.post('http://localhost:8000/analyze', {
```

### Tailwind Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: "#0f172a",     // Background
  secondary: "#1e293b",   // Secondary background
  accent: "#3b82f6",      // Blue accent
  success: "#10b981",     // Green for real news
  danger: "#ef4444",      // Red for fake news
}
```

### API Timeout

Edit `src/App.jsx` to change timeout:

```javascript
timeout: 30000; // milliseconds
```

## Development

### Hot Reload

Changes automatically reflect without page refresh. Vite handles this.

### Component Development

1. Create new component in `src/components/`
2. Export as default
3. Import in App.jsx or parent component

Example new component:

```javascript
// src/components/MyComponent.jsx
import React from "react";

export default function MyComponent() {
  return <div className="p-4">My Component</div>;
}
```

### Styling with Tailwind

Use Tailwind utility classes:

```javascript
<div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
  Content
</div>
```

## Available NPM Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build locally
```

## Building for Production

```bash
# Build optimized version
npm run build

# Test the build locally
npm run preview
```

Built files go to `dist/` folder. Ready for deployment!

## Deployment

### Option 1: Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Option 2: Netlify

```bash
npm run build
# Then drag 'dist' folder to Netlify
```

### Option 3: GitHub Pages

```bash
# Add to vite.config.js
export default {
  base: '/your-repo-name/',
}

npm run build
```

## Performance Optimization

1. **Code Splitting** - Vite does this automatically
2. **Image Optimization** - Use modern formats
3. **Bundle Analysis** - Run `npm run build` and check dist/ size
4. **Lazy Loading** - Can implement for components

## Common Issues

### Blank Page

1. Check browser console for errors
2. Verify backend is running on port 8000
3. Check network tab for failed requests

### "Cannot find module" Error

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Tailwind CSS Not Working

```bash
# Rebuild Tailwind
npm run dev
# Hard refresh in browser (Ctrl+Shift+Delete or Cmd+Shift+Delete)
```

### API 404 Errors

1. Verify backend routes in `backend/main.py`
2. Check API URL in `App.jsx`
3. Ensure backend is running

### Slow Performance

1. Check network tab for slow requests
2. Profile JavaScript in browser DevTools
3. Check if backend is processing correctly

## Environment Setup (.env)

Create `.env` in frontend folder:

```env
VITE_API_URL=http://localhost:8000
VITE_APP_NAME=SatyaCheck AI
VITE_DEBUG=true
```

Access in code:

```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Browser DevTools Tips

### React Developer Tools

Install "React Developer Tools" extension

- Inspect components
- View props and state
- Trace re-renders

### Network Tab

Monitor API calls:

1. Open DevTools (F12)
2. Go to Network tab
3. Make API calls
4. View request/response details

## Mobile Testing

### On Same Device

```bash
# Get your IP
ipconfig getifaddr en0  # Mac
ipconfig  # Windows

# Access from phone on same network
http://YOUR_IP:5173
```

### Using DevTools Device Mode

1. Open DevTools (F12)
2. Click device icon
3. Select device type
4. Test responsive design

## TypeScript Support (Optional)

To add TypeScript:

```bash
npm install -D typescript
npx tsc --init
```

## Accessibility

- All images have alt text
- Forms have labels
- Color contrast is adequate
- Keyboard navigation works

## SEO

Updated in `index.html`:

```html
<meta name="description" content="SatyaCheck AI - Hindi news verification" />
<meta name="theme-color" content="#0f172a" />
```

---

For more details, see README.md
