import { Link } from 'react-router-dom'
import { Plane, Menu, X, Bell, Heart, MapPin } from 'lucide-react'
import { useState } from 'react'
import UserProfile from './UserProfile'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg group-hover:shadow-lg transition-all">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white hidden sm:inline">TravelAI</span>
          </Link>

          <div className="hidden md:flex gap-8 items-center">
            <Link to="/" className="text-white hover:text-primary-300 transition-colors font-medium">
              Home
            </Link>
            <Link to="/plan" className="text-white hover:text-primary-300 transition-colors font-medium">
              Plan Trip
            </Link>
            <Link to="/my-trips" className="text-white hover:text-primary-300 transition-colors font-medium flex items-center gap-1">
              <MapPin size={18} />
              My Trips
            </Link>
            <button className="text-white hover:text-primary-300 transition-colors">
              <Heart size={20} />
            </button>
            <button className="text-white hover:text-primary-300 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <UserProfile />
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white hover:text-primary-300 transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link to="/" className="block text-white hover:text-primary-300 py-2">
              Home
            </Link>
            <Link to="/plan" className="block text-white hover:text-primary-300 py-2">
              Plan Trip
            </Link>
            <Link to="/my-trips" className="block text-white hover:text-primary-300 py-2">
              My Trips
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
