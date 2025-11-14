import { getWindDirection, getWeatherDescription } from '@/lib/weatherUtils'
import WeatherIcon from './WeatherIcon'

export default function CurrentWeather({ data }) {
  if (!data) return null

  return (
    <div className="bg-slate-800 rounded-2xl p-6 md:p-8 shadow-xl border border-slate-700">
      <h2 className="text-2xl font-semibold mb-6 text-sky-400">Current Weather</h2>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Main weather display */}
        <div className="flex flex-col items-center justify-center space-y-4">
          <WeatherIcon symbolCode={data.symbolCode} size="large" />
          <div className="text-center">
            <div className="text-6xl font-bold mb-2">
              {Math.round(data.temperature)}°C
            </div>
            <div className="text-xl text-slate-300">
              {getWeatherDescription(data.symbolCode)}
            </div>
          </div>
        </div>

        {/* Weather details */}
        <div className="grid grid-cols-2 gap-4">
          <WeatherDetail
            label="Humidity"
            value={`${Math.round(data.humidity)}%`}
            icon="💧"
          />
          <WeatherDetail
            label="Wind Speed"
            value={`${data.windSpeed.toFixed(1)} m/s`}
            icon="🌬️"
          />
          <WeatherDetail
            label="Wind Direction"
            value={getWindDirection(data.windDirection)}
            icon="🧭"
          />
          <WeatherDetail
            label="Pressure"
            value={`${Math.round(data.pressure)} hPa`}
            icon="📊"
          />
          <WeatherDetail
            label="Cloudiness"
            value={`${Math.round(data.cloudiness)}%`}
            icon="☁️"
          />
          <WeatherDetail
            label="Precipitation"
            value={`${data.precipitation.toFixed(1)} mm`}
            icon="🌧️"
          />
        </div>
      </div>
    </div>
  )
}

function WeatherDetail({ label, value, icon }) {
  return (
    <div className="bg-slate-700/50 rounded-lg p-4">
      <div className="text-2xl mb-1">{icon}</div>
      <div className="text-sm text-slate-400 mb-1">{label}</div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  )
}

