import { User, LogOut, Heart, MapPin, Calendar } from 'lucide-react'
import { useState } from 'react'

export default function UserProfile() {
  const [isOpen, setIsOpen] = useState(false)
  const [user] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    trips: 5,
    savedTrips: 3
  })

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all"
      >
        <User size={20} className="text-white" />
        <span className="text-white hidden sm:inline">{user.name}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-white/20 rounded-lg shadow-xl z-50">
          <div className="p-4 border-b border-white/20">
            <p className="text-white font-semibold">{user.name}</p>
            <p className="text-gray-400 text-sm">{user.email}</p>
          </div>

          <div className="p-4 space-y-3">
            <div className="flex items-center gap-3 text-gray-300">
              <MapPin size={18} />
              <span>{user.trips} trips completed</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <Heart size={18} />
              <span>{user.savedTrips} saved trips</span>
            </div>
          </div>

          <button className="w-full px-4 py-2 text-left text-gray-300 hover:bg-white/10 flex items-center gap-2 border-t border-white/20">
            <LogOut size={18} />
            Logout
          </button>
        </div>
      )}
    </div>
  )
}
