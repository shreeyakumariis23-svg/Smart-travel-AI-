import { X } from 'lucide-react'

export default function ComparisonModal({ items, type, onClose, onSelect }) {
  if (!items || items.length === 0) return null

  const columns = type === 'flight' 
    ? ['Airline', 'Flight', 'Price', 'Duration']
    : ['Hotel', 'Rating', 'Price/Night', 'Address']

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-xl max-w-4xl w-full max-h-96 overflow-auto border border-white/20">
        <div className="sticky top-0 bg-slate-900 border-b border-white/20 p-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white">Compare {type === 'flight' ? 'Flights' : 'Hotels'}</h2>
          <button onClick={onClose} className="text-white hover:text-gray-300">
            <X size={24} />
          </button>
        </div>

        <table className="w-full">
          <thead className="bg-white/5">
            <tr>
              {columns.map(col => (
                <th key={col} className="px-4 py-3 text-left text-white font-semibold">{col}</th>
              ))}
              <th className="px-4 py-3 text-left text-white font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={i} className="border-t border-white/10 hover:bg-white/5">
                {type === 'flight' ? (
                  <>
                    <td className="px-4 py-3 text-white">{item.airline}</td>
                    <td className="px-4 py-3 text-gray-300">{item.flight_number}</td>
                    <td className="px-4 py-3 text-white font-semibold">₹{item.price}</td>
                    <td className="px-4 py-3 text-gray-300">{item.duration || 'N/A'}</td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-3 text-white">{item.name}</td>
                    <td className="px-4 py-3 text-gray-300">⭐ {item.rating || 'N/A'}</td>
                    <td className="px-4 py-3 text-white font-semibold">₹{item.price}</td>
                    <td className="px-4 py-3 text-gray-300 text-sm">{item.address}</td>
                  </>
                )}
                <td className="px-4 py-3">
                  <button
                    onClick={() => onSelect(item)}
                    className="bg-primary-600 hover:bg-primary-700 text-white px-3 py-1 rounded text-sm"
                  >
                    Select
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
