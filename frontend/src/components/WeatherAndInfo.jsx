import { Cloud, MapPin, AlertTriangle } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function WeatherAndInfo({ destination }) {
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchWeather()
  }, [destination])

  const fetchWeather = async () => {
    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=28.7041&longitude=77.1025&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,uv_index&timezone=auto`
      )
      const data = await response.json()
      const current = data.current
      
      setWeatherData({
        temp: Math.round(current.temperature_2m),
        condition: getWeatherCondition(current.weather_code),
        humidity: current.relative_humidity_2m,
        windSpeed: Math.round(current.wind_speed_10m),
        uvIndex: Math.round(current.uv_index)
      })
    } catch (error) {
      console.error('Weather fetch error:', error)
      setWeatherData({
        temp: 28,
        condition: 'Partly Cloudy',
        humidity: 65,
        windSpeed: 12,
        uvIndex: 7
      })
    } finally {
      setLoading(false)
    }
  }

  const getWeatherCondition = (code) => {
    const conditions = {
      0: 'Clear Sky',
      1: 'Mainly Clear',
      2: 'Partly Cloudy',
      3: 'Overcast',
      45: 'Foggy',
      48: 'Foggy',
      51: 'Light Drizzle',
      61: 'Rainy',
      80: 'Rainy Showers',
      95: 'Thunderstorm'
    }
    return conditions[code] || 'Partly Cloudy'
  }

  const localInfo = {
    currency: 'INR',
    language: 'Hindi, English',
    timezone: 'IST (UTC+5:30)',
    bestTime: 'October - March',
    safetyRating: 8.5
  }

  if (loading) {
    return <div className="text-white">Loading weather...</div>
  }

  return (
    <div className="grid md:grid-cols-2 gap-6 mb-8">
      {/* Weather */}
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Cloud className="w-6 h-6 text-primary-400" />
          <h2 className="text-2xl font-bold text-white">Weather Forecast</h2>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg p-6 text-center">
            <p className="text-5xl font-bold text-white mb-2">{weatherData.temp}°C</p>
            <p className="text-white text-lg">{weatherData.condition}</p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/5 rounded-lg p-3 text-center">
              <p className="text-gray-400 text-sm">Humidity</p>
              <p className="text-white font-semibold">{weatherData.humidity}%</p>
            </div>
            <div className="bg-white/5 rounded-lg p-3 text-center">
              <p className="text-gray-400 text-sm">Wind Speed</p>
              <p className="text-white font-semibold">{weatherData.windSpeed} km/h</p>
            </div>
            <div className="bg-white/5 rounded-lg p-3 text-center">
              <p className="text-gray-400 text-sm">UV Index</p>
              <p className="text-white font-semibold">{weatherData.uvIndex}</p>
            </div>
          </div>

          <div className="bg-yellow-500/20 border border-yellow-500 rounded-lg p-3 flex gap-2">
            <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0" />
            <p className="text-yellow-200 text-sm">Pack sunscreen and light clothing</p>
          </div>
        </div>
      </div>

      {/* Local Info */}
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <MapPin className="w-6 h-6 text-primary-400" />
          <h2 className="text-2xl font-bold text-white">Local Information</h2>
        </div>

        <div className="space-y-3">
          <div className="bg-white/5 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Currency</p>
            <p className="text-white font-semibold">{localInfo.currency}</p>
          </div>

          <div className="bg-white/5 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Languages</p>
            <p className="text-white font-semibold">{localInfo.language}</p>
          </div>

          <div className="bg-white/5 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Timezone</p>
            <p className="text-white font-semibold">{localInfo.timezone}</p>
          </div>

          <div className="bg-white/5 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Best Time to Visit</p>
            <p className="text-white font-semibold">{localInfo.bestTime}</p>
          </div>

          <div className="bg-green-500/20 border border-green-500 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Safety Rating</p>
            <p className="text-green-400 font-semibold text-lg">⭐ {localInfo.safetyRating}/10</p>
          </div>
        </div>
      </div>
    </div>
  )
}
