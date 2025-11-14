/**
 * Utility functions for processing weather data from MET Norway API
 */

/**
 * Extracts current weather data from the forecast
 */
export function getCurrentWeather(weatherData) {
  if (!weatherData?.properties?.timeseries?.[0]) {
    return null
  }

  const current = weatherData.properties.timeseries[0]
  const instant = current.data.instant.details
  const next1h = current.data.next_1_hours
  const next6h = current.data.next_6_hours

  return {
    time: current.time,
    temperature: instant.air_temperature,
    humidity: instant.relative_humidity,
    windSpeed: instant.wind_speed,
    windDirection: instant.wind_from_direction,
    pressure: instant.air_pressure_at_sea_level,
    cloudiness: instant.cloud_area_fraction,
    symbolCode: next1h?.summary?.symbol_code || next6h?.summary?.symbol_code || 'unknown',
    precipitation: next1h?.details?.precipitation_amount || 0,
  }
}

/**
 * Extracts hourly forecast data
 */
export function getHourlyForecast(weatherData, hours = 24) {
  if (!weatherData?.properties?.timeseries) {
    return []
  }

  return weatherData.properties.timeseries.slice(0, hours).map(entry => {
    const instant = entry.data.instant.details
    const next1h = entry.data.next_1_hours
    const next6h = entry.data.next_6_hours

    return {
      time: entry.time,
      temperature: instant.air_temperature,
      symbolCode: next1h?.summary?.symbol_code || next6h?.summary?.symbol_code || 'unknown',
      precipitation: next1h?.details?.precipitation_amount || next6h?.details?.precipitation_amount || 0,
      windSpeed: instant.wind_speed,
    }
  })
}

/**
 * Extracts daily forecast data
 */
export function getDailyForecast(weatherData, days = 7) {
  if (!weatherData?.properties?.timeseries) {
    return []
  }

  const dailyData = {}
  
  weatherData.properties.timeseries.forEach(entry => {
    const date = new Date(entry.time).toISOString().split('T')[0]
    
    if (!dailyData[date]) {
      dailyData[date] = {
        date,
        temperatures: [],
        symbolCodes: [],
        precipitation: [],
        windSpeeds: [],
      }
    }

    const instant = entry.data.instant.details
    const next1h = entry.data.next_1_hours
    const next6h = entry.data.next_6_hours
    
    dailyData[date].temperatures.push(instant.air_temperature)
    dailyData[date].windSpeeds.push(instant.wind_speed)
    
    const symbolCode = next1h?.summary?.symbol_code || next6h?.summary?.symbol_code
    if (symbolCode) {
      dailyData[date].symbolCodes.push(symbolCode)
    }
    
    const precip = next1h?.details?.precipitation_amount || next6h?.details?.precipitation_amount
    if (precip !== undefined) {
      dailyData[date].precipitation.push(precip)
    }
  })

  return Object.values(dailyData).slice(0, days).map(day => ({
    date: day.date,
    tempMax: Math.max(...day.temperatures),
    tempMin: Math.min(...day.temperatures),
    avgWindSpeed: day.windSpeeds.reduce((a, b) => a + b, 0) / day.windSpeeds.length,
    totalPrecipitation: day.precipitation.reduce((a, b) => a + b, 0),
    // Use the most common symbol code for the day (at noon if available)
    symbolCode: day.symbolCodes[Math.floor(day.symbolCodes.length / 2)] || day.symbolCodes[0] || 'unknown',
  }))
}

/**
 * Converts wind direction degrees to cardinal direction
 */
export function getWindDirection(degrees) {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
  const index = Math.round(degrees / 45) % 8
  return directions[index]
}

/**
 * Gets a human-readable weather description from symbol code
 */
export function getWeatherDescription(symbolCode) {
  const descriptions = {
    'clearsky': 'Clear sky',
    'fair': 'Fair',
    'partlycloudy': 'Partly cloudy',
    'cloudy': 'Cloudy',
    'rainshowers': 'Rain showers',
    'rain': 'Rain',
    'heavyrain': 'Heavy rain',
    'thunderstorm': 'Thunderstorm',
    'snow': 'Snow',
    'fog': 'Fog',
  }

  // Remove time suffix (_day, _night, _polartwilight)
  const baseCode = symbolCode.split('_')[0]
  return descriptions[baseCode] || 'Unknown'
}

/**
 * Formats date string to readable format
 */
export function formatDate(dateString) {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

/**
 * Formats time string to readable format
 */
export function formatTime(dateString) {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

