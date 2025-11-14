'use client'

import { useState, useEffect } from 'react'
import CurrentWeather from './CurrentWeather'
import HourlyForecast from './HourlyForecast'
import DailyForecast from './DailyForecast'
import LoadingSpinner from './LoadingSpinner'
import ErrorMessage from './ErrorMessage'
import { getCurrentWeather, getHourlyForecast, getDailyForecast } from '@/lib/weatherUtils'

export default function WeatherDashboard() {
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)

  const fetchWeatherData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch('/api/weather')
      
      if (!response.ok) {
        throw new Error('Failed to fetch weather data')
      }
      
      const data = await response.json()
      setWeatherData(data)
      setLastUpdated(new Date())
    } catch (err) {
      setError(err.message)
      console.error('Weather fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWeatherData()
    
    // Refresh every 30 minutes
    const interval = setInterval(fetchWeatherData, 30 * 60 * 1000)
    
    return () => clearInterval(interval)
  }, [])

  if (loading && !weatherData) {
    return <LoadingSpinner />
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchWeatherData} />
  }

  if (!weatherData) {
    return <ErrorMessage message="No weather data available" onRetry={fetchWeatherData} />
  }

  const current = getCurrentWeather(weatherData)
  const hourly = getHourlyForecast(weatherData, 24)
  const daily = getDailyForecast(weatherData, 7)

  return (
    <div className="space-y-6">
      {lastUpdated && (
        <div className="text-center text-sm text-slate-500">
          Last updated: {lastUpdated.toLocaleTimeString()}
          <button
            onClick={fetchWeatherData}
            className="ml-4 px-3 py-1 rounded-md bg-slate-700 hover:bg-slate-600 transition-colors"
            disabled={loading}
          >
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>
      )}
      
      {current && <CurrentWeather data={current} />}
      {hourly.length > 0 && <HourlyForecast data={hourly} />}
      {daily.length > 0 && <DailyForecast data={daily} />}
      
      <footer className="text-center text-sm text-slate-500 pt-8">
        <p>
          Weather data provided by{' '}
          <a
            href="https://www.met.no/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-400 hover:text-sky-300 underline"
          >
            MET Norway
          </a>
        </p>
      </footer>
    </div>
  )
}

