import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, MapPin, Users, DollarSign, Loader, Sparkles } from 'lucide-react'
import axios from 'axios'

export default function PlanTrip() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    startDate: '',
    endDate: '',
    travelers: 1,
    budget: 50000,
    preferences: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await axios.post('http://localhost:5000/api/plan-trip', formData)
      navigate('/results', { state: { tripData: response.data } })
    } catch (error) {
      console.error('Error planning trip:', error)
      alert('Error planning trip. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-block mb-4 px-4 py-2 bg-primary-500/20 border border-primary-500 rounded-full">
            <p className="text-primary-300 text-sm font-semibold flex items-center gap-2">
              <Sparkles size={16} />
              Plan Your Journey
            </p>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Plan Your Perfect Trip
          </h1>
          <p className="text-xl text-gray-300">
            Tell us about your travel preferences and we'll create the perfect itinerary
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 animate-slide-in-left hover-lift">
          <div className="space-y-6">
            {/* Origin */}
            <div className="animate-fade-in" style={{animationDelay: '0.1s'}}>
              <label className="block text-white font-semibold mb-3 flex items-center gap-2">
                <MapPin size={20} className="text-primary-400" />
                Departure City
              </label>
              <input
                type="text"
                name="origin"
                value={formData.origin}
                onChange={handleChange}
                placeholder="e.g., Mumbai, Delhi"
                className="w-full px-4 py-3 border-2 border-white/20 rounded-lg bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:bg-white/20 transition-all"
                required
              />
            </div>

            {/* Destination */}
            <div className="animate-fade-in" style={{animationDelay: '0.2s'}}>
              <label className="block text-white font-semibold mb-3 flex items-center gap-2">
                <MapPin size={20} className="text-primary-400" />
                Destination
              </label>
              <input
                type="text"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                placeholder="e.g., Goa, Paris"
                className="w-full px-4 py-3 border-2 border-white/20 rounded-lg bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:bg-white/20 transition-all"
                required
              />
            </div>

            {/* Dates */}
            <div className="grid md:grid-cols-2 gap-4 animate-fade-in" style={{animationDelay: '0.3s'}}>
              <div>
                <label className="block text-white font-semibold mb-3 flex items-center gap-2">
                  <Calendar size={20} className="text-primary-400" />
                  Start Date
                </label>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-white/20 rounded-lg bg-white/10 text-white focus:outline-none focus:border-primary-500 focus:bg-white/20 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-3 flex items-center gap-2">
                  <Calendar size={20} className="text-primary-400" />
                  End Date
                </label>
                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-white/20 rounded-lg bg-white/10 text-white focus:outline-none focus:border-primary-500 focus:bg-white/20 transition-all"
                  required
                />
              </div>
            </div>

            {/* Travelers & Budget */}
            <div className="grid md:grid-cols-2 gap-4 animate-fade-in" style={{animationDelay: '0.4s'}}>
              <div>
                <label className="block text-white font-semibold mb-3 flex items-center gap-2">
                  <Users size={20} className="text-primary-400" />
                  Number of Travelers
                </label>
                <input
                  type="number"
                  name="travelers"
                  value={formData.travelers}
                  onChange={handleChange}
                  min="1"
                  max="20"
                  className="w-full px-4 py-3 border-2 border-white/20 rounded-lg bg-white/10 text-white focus:outline-none focus:border-primary-500 focus:bg-white/20 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-3 flex items-center gap-2">
                  <DollarSign size={20} className="text-primary-400" />
                  Total Budget (₹)
                </label>
                <input
                  type="number"
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  min="1000"
                  className="w-full px-4 py-3 border-2 border-white/20 rounded-lg bg-white/10 text-white focus:outline-none focus:border-primary-500 focus:bg-white/20 transition-all"
                  required
                />
              </div>
            </div>

            {/* Preferences */}
            <div className="animate-fade-in" style={{animationDelay: '0.5s'}}>
              <label className="block text-white font-semibold mb-3">
                Travel Preferences
              </label>
              <textarea
                name="preferences"
                value={formData.preferences}
                onChange={handleChange}
                placeholder="e.g., Adventure, Beach, Culture, Food, Budget-friendly..."
                rows="4"
                className="w-full px-4 py-3 border-2 border-white/20 rounded-lg bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:bg-white/20 transition-all resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed animate-fade-in"
              style={{animationDelay: '0.6s'}}
            >
              {loading ? (
                <>
                  <Loader size={20} className="animate-spin" />
                  Planning Your Trip...
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  Generate Itinerary
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
