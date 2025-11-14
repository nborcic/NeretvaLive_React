# Quick Start Guide

Get NeretvaLive up and running in minutes!

## 🚀 Fast Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your weather app!

## 📦 What's Included

✅ Next.js 15 with App Router  
✅ React 18 with modern hooks  
✅ Tailwind CSS v4 for styling  
✅ MET Norway Weather API integration  
✅ Responsive design  
✅ Auto-refresh every 30 minutes  
✅ Server-side caching  

## 🎨 Key Features

### Current Weather
- Real-time temperature and conditions
- Humidity, wind speed, and pressure
- Cloud coverage and precipitation

### Hourly Forecast
- 24-hour detailed forecast
- Horizontal scrollable layout
- Temperature and precipitation

### 7-Day Forecast
- Extended weather outlook
- Daily highs and lows
- Weather conditions and wind speed

## 🔧 Customize

### Change Location

Edit `src/app/api/weather/route.js`:

```javascript
const NERETVA_LAT = 43.0542  // Your latitude
const NERETVA_LON = 17.6486  // Your longitude
```

### Adjust Refresh Rate

Edit `src/components/WeatherDashboard.js`:

```javascript
// Change 30 (minutes) to your preferred interval
const interval = setInterval(fetchWeatherData, 30 * 60 * 1000)
```

### Modify Styling

All styles use Tailwind CSS v4. Edit components directly or customize the theme in `src/app/globals.css`:

```css
@theme {
  --color-primary: #0ea5e9;
  --color-background: #0f172a;
  /* Add your custom theme variables */
}
```

## 📱 Responsive Design

The app is fully responsive and works on:
- 📱 Mobile phones
- 📱 Tablets
- 💻 Desktops
- 🖥️ Large screens

## 🌐 Deploy

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Build Manually
```bash
npm run build
npm start
```

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Run on different port
npm run dev -- -p 3001
```

### API Errors
- Check internet connection
- MET Norway API might be down (rare)
- Check browser console for details

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [MET Norway API](https://api.met.no/weatherapi/locationforecast/2.0/documentation)

## 🎯 Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Start dev server: `npm run dev`
3. 🎨 Customize the location and styling
4. 🚀 Deploy to Vercel or your platform of choice

Happy coding! 🌤️

