# Installation Instructions

Complete step-by-step guide to get NeretvaLive running on your machine.

## Prerequisites

Before you begin, ensure you have the following installed:

### Required
- **Node.js**: Version 18.0.0 or higher
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify: `node --version`

- **npm**: Version 9.0.0 or higher (comes with Node.js)
  - Verify: `npm --version`

### Optional
- **Git**: For version control
- **VS Code**: Recommended code editor

## Step 1: Project Setup

### Option A: Clone from Repository
```bash
git clone <your-repository-url>
cd NeretvaLive_React
```

### Option B: Use Existing Files
If you already have the project files, navigate to the directory:
```bash
cd NeretvaLive_React
```

## Step 2: Install Dependencies

Run the following command in the project root:

```bash
npm install
```

This will install:
- ✅ Next.js 15
- ✅ React 18
- ✅ Tailwind CSS v4
- ✅ ESLint
- ✅ All required dependencies

**Expected output:**
```
added [number] packages in [time]
```

## Step 3: Verify Installation

Check that all dependencies are installed:

```bash
npm list --depth=0
```

You should see:
```
neretvalive-react@1.0.0
├── next@^15.0.3
├── react@^18.3.1
├── react-dom@^18.3.1
├── @tailwindcss/vite@^4.0.0-beta.6
├── eslint@^8.57.0
├── eslint-config-next@^15.0.3
└── tailwindcss@^4.0.0-beta.6
```

## Step 4: Run Development Server

Start the development server:

```bash
npm run dev
```

**Expected output:**
```
▲ Next.js 15.0.3
- Local:        http://localhost:3000
- Environments: .env

✓ Ready in [time]
```

## Step 5: Open in Browser

1. Open your browser
2. Navigate to [http://localhost:3000](http://localhost:3000)
3. You should see the NeretvaLive weather dashboard!

## Step 6: Verify Functionality

### Check Current Weather
- ✅ Current temperature displays
- ✅ Weather icon shows
- ✅ All 6 weather metrics display (humidity, wind, pressure, etc.)

### Check Hourly Forecast
- ✅ 24 hourly forecast cards display
- ✅ Horizontal scroll works
- ✅ Each hour shows temperature and conditions

### Check Daily Forecast
- ✅ 7-day forecast displays
- ✅ High/low temperatures show
- ✅ Weather conditions and icons display

### Check Refresh Functionality
- ✅ "Refresh" button works
- ✅ Loading spinner appears when refreshing
- ✅ "Last updated" time updates

## Troubleshooting

### Problem: `npm install` fails

**Solution 1: Clear npm cache**
```bash
npm cache clean --force
npm install
```

**Solution 2: Delete node_modules and reinstall**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Solution 3: Use different Node version**
```bash
# Check your Node version
node --version

# If < 18, upgrade Node.js from nodejs.org
```

### Problem: Port 3000 already in use

**Solution: Use different port**
```bash
npm run dev -- -p 3001
# Then visit http://localhost:3001
```

### Problem: Weather data not loading

**Possible causes:**
1. **No internet connection** - Check your network
2. **MET Norway API is down** - Wait and retry (rare)
3. **Firewall blocking requests** - Check firewall settings

**Check browser console:**
1. Open Developer Tools (F12)
2. Go to Console tab
3. Look for error messages
4. Look for Network tab → check API calls

### Problem: Tailwind styles not applying

**Solution: Ensure globals.css is imported**
```bash
# Check that src/app/layout.js contains:
import './globals.css'
```

**Rebuild the project:**
```bash
npm run build
npm run dev
```

### Problem: ESLint errors

**Solution: Run lint and fix**
```bash
npm run lint
```

Most issues will be auto-fixable warnings, not errors.

## Build for Production

When ready to deploy:

### 1. Build the project
```bash
npm run build
```

**Expected output:**
```
Route (app)                              Size
┌ ○ /                                    [size]
├ ○ /api/weather
└ ○ /_not-found

✓ Compiled successfully
```

### 2. Test production build locally
```bash
npm start
```

### 3. Visit http://localhost:3000

Production build should:
- ✅ Load faster than development
- ✅ Have optimized assets
- ✅ Work identically to dev mode

## Deploy to Vercel (Recommended)

### Method 1: CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Method 2: GitHub Integration
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"

Vercel will auto-detect Next.js and configure everything!

## Environment Variables

Currently, no environment variables are required. The MET Norway API is public and doesn't need an API key.

If you want to add environment variables in the future:

1. Create `.env.local` file:
```bash
# .env.local
NEXT_PUBLIC_API_URL=your-value
```

2. Access in code:
```javascript
const apiUrl = process.env.NEXT_PUBLIC_API_URL
```

## File Structure Verification

Ensure your project has this structure:

```
NeretvaLive_React/
├── src/
│   ├── app/
│   │   ├── api/weather/route.js     ✅ API endpoint
│   │   ├── globals.css              ✅ Styles
│   │   ├── layout.js                ✅ Root layout
│   │   └── page.js                  ✅ Home page
│   ├── components/                  ✅ All 7 components
│   └── lib/weatherUtils.js          ✅ Utilities
├── public/                          ✅ Static assets
├── package.json                     ✅ Dependencies
├── next.config.js                   ✅ Next.js config
├── jsconfig.json                    ✅ JS config
└── README.md                        ✅ Documentation
```

## Common Commands Reference

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## Next Steps

After successful installation:

1. ✅ **Customize Location**: Edit coordinates in `src/app/api/weather/route.js`
2. ✅ **Adjust Styling**: Modify colors in `src/app/globals.css`
3. ✅ **Add Features**: Extend components or add new ones
4. ✅ **Deploy**: Push to production on Vercel or your platform

## Getting Help

If you encounter issues not covered here:

1. **Check Documentation**: Read `README.md` and `QUICKSTART.md`
2. **Check Browser Console**: Look for error messages
3. **Check Terminal Output**: Look for build errors
4. **Search GitHub Issues**: Similar problems may have solutions
5. **Stack Overflow**: Search for Next.js/React specific issues

## Success Checklist

- [ ] Node.js 18+ installed
- [ ] Dependencies installed (`node_modules` folder exists)
- [ ] Development server runs (`npm run dev`)
- [ ] Browser opens to http://localhost:3000
- [ ] Weather data loads and displays
- [ ] All three sections render (current, hourly, daily)
- [ ] Refresh button works
- [ ] No errors in browser console
- [ ] No errors in terminal

## Congratulations! 🎉

If all checks pass, your NeretvaLive installation is complete and ready for development!

**Happy coding!** 🌤️

