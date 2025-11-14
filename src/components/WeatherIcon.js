/**
 * WeatherIcon component displays weather symbol icons
 * Size options: small, medium, large
 */
export default function WeatherIcon({ symbolCode, size = 'medium' }) {
  const sizeClasses = {
    small: 'text-3xl',
    medium: 'text-4xl',
    large: 'text-7xl',
  }

  const getIcon = (code) => {
    // Remove time suffix (_day, _night, _polartwilight)
    const baseCode = code.split('_')[0]

    const icons = {
      'clearsky': '☀️',
      'fair': '🌤️',
      'partlycloudy': '⛅',
      'cloudy': '☁️',
      'rainshowers': '🌦️',
      'rain': '🌧️',
      'heavyrain': '⛈️',
      'sleet': '🌨️',
      'snow': '❄️',
      'snowshowers': '🌨️',
      'fog': '🌫️',
      'thunderstorm': '⚡',
      'heavyrainshowers': '⛈️',
      'heavyrainandthunder': '⛈️',
      'lightrain': '🌦️',
      'lightrainshowers': '🌦️',
      'lightsleet': '🌨️',
      'lightsnow': '🌨️',
    }

    return icons[baseCode] || '🌡️'
  }

  return (
    <div className={`${sizeClasses[size]} flex items-center justify-center`}>
      {getIcon(symbolCode)}
    </div>
  )
}

