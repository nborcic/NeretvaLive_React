# NeretvaLive React - Project Summary

## Migration from Svelte to Next.js

This project is a complete recreation of the [Neretva-Valley-Site](https://github.com/nborcic/Neretva-Valley-Site) (SvelteKit) into a modern Next.js React application.

## What Was Migrated

### ✅ Core Features
- ✅ Real-time weather data from MET Norway API
- ✅ Current weather conditions display
- ✅ Hourly forecast (24 hours)
- ✅ Daily forecast (7 days)
- ✅ Auto-refresh functionality
- ✅ Responsive design
- ✅ Server-side API caching

### ✅ Technical Stack Migration

| Original (Svelte)     | New (Next.js)          |
|-----------------------|------------------------|
| SvelteKit             | Next.js 15 App Router  |
| Svelte                | React 18               |
| TypeScript            | JavaScript (ES6+)      |
| Tailwind CSS v3       | Tailwind CSS v4        |
| Server Load Functions | API Routes             |

## Project Architecture

### Directory Structure

```
NeretvaLive_React/
│
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/
│   │   │   └── weather/        # Weather API endpoint
│   │   ├── globals.css         # Tailwind v4 styles
│   │   ├── layout.js           # Root layout
│   │   └── page.js             # Home page
│   │
│   ├── components/             # React components
│   │   ├── CurrentWeather.js   # Current conditions
│   │   ├── DailyForecast.js    # 7-day forecast
│   │   ├── ErrorMessage.js     # Error UI
│   │   ├── HourlyForecast.js   # Hourly forecast
│   │   ├── LoadingSpinner.js   # Loading state
│   │   ├── WeatherDashboard.js # Main container
│   │   └── WeatherIcon.js      # Icon mapper
│   │
│   └── lib/                    # Utilities
│       └── weatherUtils.js     # Weather data processing
│
├── public/                     # Static assets
├── Configuration files
└── Documentation
```

## Key Technical Decisions

### 1. JavaScript Instead of TypeScript
Per user request, the project uses JavaScript with JSDoc comments for better developer experience. Can be converted to TypeScript later for specific logical components.

### 2. Tailwind CSS v4
Using the latest Tailwind v4 syntax with `@import "tailwindcss"` and `@theme` configuration for modern, performant styling.

### 3. Client-Side State Management
`WeatherDashboard` component manages state using React hooks:
- `useState` for data and loading states
- `useEffect` for data fetching and auto-refresh

### 4. Server-Side API Route
Weather data is fetched through `/api/weather` which:
- Calls MET Norway API server-side
- Implements proper User-Agent headers
- Respects MET Norway's caching recommendations (30 minutes)
- Returns data with appropriate cache headers

### 5. Component Design Philosophy
Following React best practices:
- **Single Responsibility**: Each component has one clear purpose
- **Composition**: Small, reusable components
- **Props Down**: Data flows downward through props
- **DRY Principle**: Shared utilities in `weatherUtils.js`

## Data Flow

```
User → WeatherDashboard
         ↓
    /api/weather (Next.js API Route)
         ↓
    MET Norway API
         ↓
    weatherUtils (process data)
         ↓
    Components (display)
```

## Features by Component

### WeatherDashboard
- Fetches weather data
- Manages loading/error states
- Auto-refreshes every 30 minutes
- Manual refresh button

### CurrentWeather
- Large temperature display
- Weather icon
- 6 key metrics (humidity, wind, pressure, etc.)
- Grid layout for details

### HourlyForecast
- Horizontal scroll
- 24-hour forecast
- Compact card design
- Temperature, precipitation, wind

### DailyForecast
- 7-day outlook
- High/low temperatures
- Weather conditions
- Precipitation totals
- Average wind speed

### WeatherIcon
- Maps MET Norway symbol codes to emojis
- Supports multiple sizes
- Extensible for icon libraries

## API Integration

### MET Norway Compliance
The app follows MET Norway's terms of service:
- ✅ Proper User-Agent header
- ✅ Respects cache-control headers
- ✅ 30-minute cache duration
- ✅ No excessive requests

### Coordinates
Currently set for Neretva River Delta (Metković):
- Latitude: 43.0542
- Longitude: 17.6486

## Styling Approach

### Tailwind v4 Features Used
- Custom theme variables in `globals.css`
- Utility-first approach
- Responsive design with breakpoints
- Gradient text effects
- Hover states and transitions
- Dark theme optimized

### Color Palette
- Primary: Sky blue (#0ea5e9)
- Background: Dark slate (#0f172a)
- Surface: Medium slate (#1e293b)
- Text: Light slate (#f1f5f9)

## Performance Optimizations

1. **Server-Side Caching**: API route caches for 30 minutes
2. **Minimal Re-renders**: Components only re-render when data changes
3. **Efficient Data Processing**: Utilities pre-process data once
4. **Lazy Loading**: Next.js automatically code-splits
5. **Image Optimization**: Next.js Image component ready (if needed)

## Deployment Ready

The project is configured for:
- ✅ Vercel (zero-config deployment)
- ✅ Netlify
- ✅ Any Node.js hosting
- ✅ Docker containers

## Future Enhancement Opportunities

### Easy Additions
- 🔮 Weather alerts/warnings
- 📍 Multiple location support
- 🌙 Light/dark theme toggle
- 📊 Weather charts/graphs
- 🔔 Push notifications
- 💾 Favorite locations

### TypeScript Migration
When ready, convert to TypeScript:
1. Rename `.js` → `.tsx` (components)
2. Add type definitions
3. Configure `tsconfig.json`
4. Focus on business logic first

## Development Workflow

```bash
# Install dependencies
npm install

# Development server (with hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers
- ⚠️ IE11 not supported (modern ES6+ features)

## Credits & Attribution

- **Original Project**: [nborcic/Neretva-Valley-Site](https://github.com/nborcic/Neretva-Valley-Site)
- **Weather Data**: [MET Norway](https://www.met.no/)
- **Framework**: Next.js by Vercel
- **UI Library**: React by Meta
- **Styling**: Tailwind CSS

## License

MIT License - Open source and free to use.

---

**Ready to start!** Run `npm install` and `npm run dev` to begin development.

