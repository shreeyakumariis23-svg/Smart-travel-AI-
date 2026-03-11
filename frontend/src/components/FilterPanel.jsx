import { Filter, X } from 'lucide-react'
import { useState } from 'react'

export default function FilterPanel({ type, onFilter, onClose }) {
  const [priceRange, setPriceRange] = useState([0, 50000])
  const [rating, setRating] = useState(0)

  const handleApply = () => {
    onFilter({ priceRange, rating })
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-slate-900 rounded-xl w-full sm:max-w-sm border border-white/20 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Filter size={24} />
            Filters
          </h2>
          <button onClick={onClose} className="text-white hover:text-gray-300">
            <X size={24} />
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-white font-semibold mb-3">Price Range</label>
            <div className="flex gap-4">
              <input
                type="number"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded text-white"
                placeholder="Min"
              />
              <input
                type="number"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded text-white"
                placeholder="Max"
              />
            </div>
            <input
              type="range"
              min="0"
              max="50000"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className="w-full mt-3"
            />
            <p className="text-gray-300 text-sm mt-2">₹{priceRange[0]} - ₹{priceRange[1]}</p>
          </div>

          {type === 'hotel' && (
            <div>
              <label className="block text-white font-semibold mb-3">Minimum Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(r => (
                  <button
                    key={r}
                    onClick={() => setRating(r)}
                    className={`px-3 py-2 rounded transition-all ${
                      rating === r
                        ? 'bg-primary-600 text-white'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    ⭐ {r}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <button
              onClick={handleApply}
              className="flex-1 bg-primary-600 hover:bg-primary-700 text-white py-2 rounded-lg font-semibold"
            >
              Apply Filters
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-white/10 hover:bg-white/20 text-white py-2 rounded-lg font-semibold"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
