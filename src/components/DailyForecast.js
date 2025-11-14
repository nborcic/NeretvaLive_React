import { formatDate } from '@/lib/weatherUtils'
import WeatherIcon from './WeatherIcon'

export default function DailyForecast({ data }) {
  if (!data || data.length === 0) return null

  return (
    <div className="bg-slate-800 rounded-2xl p-6 md:p-8 shadow-xl border border-slate-700">
      <h2 className="text-2xl font-semibold mb-6 text-sky-400">7-Day Forecast</h2>
      
      <div className="space-y-3">
        {data.map((day, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-slate-700/50 rounded-lg p-4 hover:bg-slate-700 transition-colors"
          >
            <div className="flex items-center space-x-4 flex-1">
              <div className="w-32 font-medium text-slate-300">
                {index === 0 ? 'Today' : formatDate(day.date)}
              </div>
              
              <div className="flex-shrink-0">
                <WeatherIcon symbolCode={day.symbolCode} size="medium" />
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="text-sm text-slate-400">
                {day.totalPrecipitation > 0
                  ? `${day.totalPrecipitation.toFixed(1)}mm`
                  : 'No rain'}
              </div>
              
              <div className="text-sm text-slate-400">
                {day.avgWindSpeed.toFixed(1)} m/s
              </div>
              
              <div className="flex items-center space-x-2 min-w-[100px] justify-end">
                <span className="text-lg font-semibold">
                  {Math.round(day.tempMax)}°
                </span>
                <span className="text-slate-500">/</span>
                <span className="text-lg text-slate-400">
                  {Math.round(day.tempMin)}°
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

