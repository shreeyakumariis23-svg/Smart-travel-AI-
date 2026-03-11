import { TrendingDown, TrendingUp, Bell } from 'lucide-react'
import { useState } from 'react'

export default function PriceTracker({ flights, hotels }) {
  const [priceAlerts, setPriceAlerts] = useState({})
  const [showAlert, setShowAlert] = useState(false)

  const toggleAlert = (id, type) => {
    setPriceAlerts(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  const getPriceChange = () => {
    return Math.round(Math.random() * 20 - 10)
  }

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <TrendingDown className="w-6 h-6 text-primary-400" />
          <h2 className="text-2xl font-bold text-white">Price Tracker</h2>
        </div>
        <button
          onClick={() => setShowAlert(!showAlert)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded-lg text-white transition-all"
        >
          <Bell size={18} />
          Set Alerts
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Flight Prices</h3>
          <div className="space-y-3">
            {flights?.slice(0, 3).map((flight, i) => {
              const change = getPriceChange()
              return (
                <div key={i} className="bg-white/5 rounded-lg p-3 flex items-center justify-between">
                  <div>
                    <p className="text-white font-semibold">{flight.airline}</p>
                    <p className="text-gray-400 text-sm">₹{flight.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {change > 0 ? (
                      <TrendingUp className="w-5 h-5 text-red-500" />
                    ) : (
                      <TrendingDown className="w-5 h-5 text-green-500" />
                    )}
                    <span className={change > 0 ? 'text-red-500' : 'text-green-500'}>
                      {change > 0 ? '+' : ''}{change}%
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Hotel Prices</h3>
          <div className="space-y-3">
            {hotels?.slice(0, 3).map((hotel, i) => {
              const change = getPriceChange()
              return (
                <div key={i} className="bg-white/5 rounded-lg p-3 flex items-center justify-between">
                  <div>
                    <p className="text-white font-semibold">{hotel.name}</p>
                    <p className="text-gray-400 text-sm">₹{hotel.price}/night</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {change > 0 ? (
                      <TrendingUp className="w-5 h-5 text-red-500" />
                    ) : (
                      <TrendingDown className="w-5 h-5 text-green-500" />
                    )}
                    <span className={change > 0 ? 'text-red-500' : 'text-green-500'}>
                      {change > 0 ? '+' : ''}{change}%
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
