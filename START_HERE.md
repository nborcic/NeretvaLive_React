# 🚀 NeretvaLive - Start Here

## Quick Start (3 steps)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## What This Is

Next.js recreation of the Svelte [Neretva-Valley-Site](https://github.com/nborcic/Neretva-Valley-Site).

Real-time weather for Croatia's Neretva River Delta using MET Norway API.

---

## Stack

- Next.js 15 (App Router)
- React 18
- Tailwind CSS v4
- JavaScript (ES6+)

---

## Features

✅ Current weather conditions  
✅ 24-hour forecast  
✅ 7-day forecast  
✅ Auto-refresh every 30 minutes  
✅ Responsive design  
✅ Server-side caching  

---

## Documentation

- **README.md** - Full documentation
- **QUICKSTART.md** - Fast setup guide
- **INSTALLATION.md** - Detailed installation
- **PROJECT_SUMMARY.md** - Technical details
- **MIGRATION_GUIDE.md** - Svelte→React comparison

---

## Commands

```bash
npm run dev    # Development server
npm run build  # Production build
npm start      # Production server
npm run lint   # Lint code
```

---

## Customize

**Location**: Edit `src/app/api/weather/route.js`
```javascript
const NERETVA_LAT = 43.0542  // Your latitude
const NERETVA_LON = 17.6486  // Your longitude
```

**Theme**: Edit `src/app/globals.css`
```css
@theme {
  --color-primary: #0ea5e9;
  --color-background: #0f172a;
}
```

---

## Deploy

```bash
vercel
```

Or push to GitHub and connect to Vercel.

---

## Project Structure

```
src/
├── app/
│   ├── api/weather/route.js  # API endpoint
│   ├── globals.css           # Styles
│   ├── layout.js             # Root layout
│   └── page.js               # Home page
├── components/               # React components (7 files)
└── lib/weatherUtils.js       # Utilities
```

---

## Need Help?

1. Check browser console for errors
2. Check terminal for build errors
3. Read INSTALLATION.md for troubleshooting

---

**Ready!** Run `npm install && npm run dev` 🌤️

