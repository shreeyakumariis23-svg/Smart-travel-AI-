import { Armchair } from 'lucide-react'
import { useState } from 'react'

export default function SeatSelection({ onSelect }) {
  const [selectedSeats, setSelectedSeats] = useState([])
  const rows = ['A', 'B', 'C', 'D', 'E', 'F']
  const cols = [1, 2, 3, 4, 5, 6]
  const bookedSeats = ['A1', 'A2', 'B3', 'C5', 'D2', 'E1', 'E2', 'F4']

  const toggleSeat = (seat) => {
    if (bookedSeats.includes(seat)) return
    setSelectedSeats(prev =>
      prev.includes(seat)
        ? prev.filter(s => s !== seat)
        : [...prev, seat]
    )
    onSelect(selectedSeats)
  }

  const getSeatStatus = (seat) => {
    if (bookedSeats.includes(seat)) return 'booked'
    if (selectedSeats.includes(seat)) return 'selected'
    return 'available'
  }

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 mb-8">
      <div className="flex items-center gap-3 mb-6">
        <Armchair className="w-6 h-6 text-primary-400" />
        <h2 className="text-2xl font-bold text-white">Select Seats</h2>
      </div>

      <div className="bg-white/5 rounded-lg p-6 mb-6 overflow-x-auto">
        <div className="inline-block">
          {/* Seat Grid */}
          <div className="space-y-2">
            {rows.map(row => (
              <div key={row} className="flex gap-2 items-center">
                <span className="w-6 text-white font-bold">{row}</span>
                {cols.map(col => {
                  const seat = `${row}${col}`
                  const status = getSeatStatus(seat)
                  return (
                    <button
                      key={seat}
                      onClick={() => toggleSeat(seat)}
                      disabled={status === 'booked'}
                      className={`w-10 h-10 rounded transition-all ${
                        status === 'booked'
                          ? 'bg-gray-600 cursor-not-allowed'
                          : status === 'selected'
                          ? 'bg-primary-600 text-white'
                          : 'bg-white/20 hover:bg-white/30 text-white'
                      }`}
                    >
                      {col}
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-6 justify-center">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-white/20 rounded"></div>
          <span className="text-gray-300">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-primary-600 rounded"></div>
          <span className="text-gray-300">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gray-600 rounded"></div>
          <span className="text-gray-300">Booked</span>
        </div>
      </div>

      {selectedSeats.length > 0 && (
        <div className="mt-6 p-4 bg-primary-600/20 border border-primary-600 rounded-lg">
          <p className="text-white">Selected Seats: <span className="font-bold">{selectedSeats.join(', ')}</span></p>
        </div>
      )}
    </div>
  )
}
