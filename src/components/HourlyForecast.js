import { formatTime } from '@/lib/weatherUtils'
import WeatherIcon from './WeatherIcon'

export default function HourlyForecast({ data }) {
  if (!data || data.length === 0) return null

  return (
    <div className="bg-slate-800 rounded-2xl p-6 md:p-8 shadow-xl border border-slate-700">
      <h2 className="text-2xl font-semibold mb-6 text-sky-400">Hourly Forecast</h2>
      
      <div className="overflow-x-auto">
        <div className="flex space-x-4 pb-4">
          {data.map((hour, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-24 bg-slate-700/50 rounded-lg p-4 text-center"
            >
              <div className="text-sm text-slate-400 mb-2">
                {formatTime(hour.time)}
              </div>
              
              <div className="mb-2">
                <WeatherIcon symbolCode={hour.symbolCode} size="small" />
              </div>
              
              <div className="text-xl font-semibold mb-2">
                {Math.round(hour.temperature)}°
              </div>
              
              <div className="text-xs text-slate-400">
                {hour.precipitation > 0 ? `${hour.precipitation.toFixed(1)}mm` : '—'}
              </div>
              
              <div className="text-xs text-slate-500 mt-1">
                {hour.windSpeed.toFixed(1)} m/s
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

