# NeretvaLive

Real-time weather application for Croatia's Neretva River Delta, built with Next.js, React, and Tailwind CSS v4.

## Features

- **Real-time Weather Data**: Live weather information from MET Norway API
- **Current Conditions**: Temperature, humidity, wind speed, pressure, and more
- **Hourly Forecast**: 24-hour detailed forecast
- **7-Day Forecast**: Extended weather outlook
- **Auto-refresh**: Data updates every 30 minutes
- **Responsive Design**: Beautiful UI that works on all devices
- **Server-side Caching**: Optimized API calls with proper caching headers

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 18
- **Styling**: Tailwind CSS v4
- **Data Source**: MET Norway Weather API
- **Language**: JavaScript (ES6+)

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/NeretvaLive_React.git
cd NeretvaLive_React
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
NeretvaLive_React/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── weather/
│   │   │       └── route.js          # Weather API endpoint
│   │   ├── globals.css               # Global styles with Tailwind v4
│   │   ├── layout.js                 # Root layout
│   │   └── page.js                   # Home page
│   ├── components/
│   │   ├── CurrentWeather.js         # Current weather display
│   │   ├── DailyForecast.js          # 7-day forecast
│   │   ├── ErrorMessage.js           # Error handling UI
│   │   ├── HourlyForecast.js         # Hourly forecast
│   │   ├── LoadingSpinner.js         # Loading state
│   │   ├── WeatherDashboard.js       # Main dashboard component
│   │   └── WeatherIcon.js            # Weather icon mapper
│   └── lib/
│       └── weatherUtils.js           # Weather data utilities
├── next.config.js                    # Next.js configuration
├── jsconfig.json                     # JavaScript config
└── package.json                      # Dependencies
```

## API Routes

### `/api/weather`

Fetches weather data from MET Norway API for Neretva River Delta coordinates.

- **Method**: GET
- **Cache**: 30 minutes
- **Response**: Weather forecast data with timeseries

## Components

### WeatherDashboard
Main container component that manages state and data fetching.

### CurrentWeather
Displays current weather conditions with key metrics:
- Temperature
- Humidity
- Wind speed and direction
- Atmospheric pressure
- Cloud coverage
- Precipitation

### HourlyForecast
Shows 24-hour forecast in a horizontally scrollable layout.

### DailyForecast
Displays 7-day forecast with daily highs/lows and conditions.

### WeatherIcon
Maps MET Norway weather symbol codes to emoji icons.

## Utilities

### `weatherUtils.js`

Helper functions for processing weather data:
- `getCurrentWeather()` - Extract current conditions
- `getHourlyForecast()` - Get hourly forecast data
- `getDailyForecast()` - Get daily forecast data
- `getWindDirection()` - Convert degrees to cardinal directions
- `getWeatherDescription()` - Human-readable weather descriptions
- `formatDate()` - Date formatting
- `formatTime()` - Time formatting

## Build & Deploy

### Build for production:
```bash
npm run build
```

### Start production server:
```bash
npm start
```

### Deploy to Vercel:
The easiest way to deploy is using [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/NeretvaLive_React)

## Configuration

### Location Coordinates
To change the location, update the coordinates in `src/app/api/weather/route.js`:

```javascript
const NERETVA_LAT = 43.0542  // Latitude
const NERETVA_LON = 17.6486  // Longitude
```

### Refresh Interval
To adjust the auto-refresh interval, modify the interval in `src/components/WeatherDashboard.js`:

```javascript
const interval = setInterval(fetchWeatherData, 30 * 60 * 1000) // 30 minutes
```

## Known Limitations

- The MET Norway forecast API is called from the server-side API route
- Cache headers are respected as per MET Norway's terms of service
- Weather icons use emoji (can be replaced with icon library if needed)

## Credits

- Weather data provided by [MET Norway](https://www.met.no/)
- Original Svelte version: [Neretva-Valley-Site](https://github.com/nborcic/Neretva-Valley-Site)

## License

MIT License - feel free to use this project for your own purposes.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

