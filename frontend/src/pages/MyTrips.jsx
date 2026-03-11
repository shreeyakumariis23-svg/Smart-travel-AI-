import { Calendar, MapPin, DollarSign, Download, Edit2, Trash2, Loader } from 'lucide-react'
import { useState, useEffect } from 'react'
import axios from 'axios'

export default function MyTrips() {
  const [trips, setTrips] = useState([])
  const [loading, setLoading] = useState(true)
  const [cancelling, setCancelling] = useState(null)

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/bookings')
      setTrips(response.data.bookings)
    } catch (error) {
      console.error('Error fetching bookings:', error)
    } finally {
      setLoading(false)
    }
  }

  const downloadReceipt = async (bookingId, bookingRef) => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/booking/${bookingId}/receipt`,
        { responseType: 'blob' }
      )
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `receipt_${bookingRef}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.parentChild.removeChild(link)
    } catch (error) {
      console.error('Error downloading receipt:', error)
      alert('Failed to download receipt')
    }
  }

  const cancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return
    
    setCancelling(bookingId)
    try {
      await axios.post(`http://localhost:5000/api/booking/${bookingId}/cancel`)
      fetchBookings()
      alert('Booking cancelled successfully')
    } catch (error) {
      console.error('Error cancelling booking:', error)
      alert('Failed to cancel booking')
    } finally {
      setCancelling(null)
    }
  }

  const getStatusColor = (status) => {
    return status === 'Confirmed' ? 'bg-green-500/20 text-green-400' : 
           status === 'Cancelled' ? 'bg-red-500/20 text-red-400' :
           'bg-yellow-500/20 text-yellow-400'
  }

  if (loading) {
    return (
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <Loader className="w-8 h-8 text-primary-400 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">My Trips</h1>

        {trips.length === 0 ? (
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-12 text-center">
            <p className="text-gray-300 text-lg mb-4">No bookings yet</p>
            <a href="/plan" className="text-primary-400 hover:text-primary-300">
              Plan your first trip →
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {trips.map(trip => (
              <div key={trip.booking_id} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6">
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <MapPin className="w-5 h-5 text-primary-400" />
                      <h2 className="text-2xl font-bold text-white">{trip.destination}</h2>
                      <span className={`ml-auto px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(trip.status)}`}>
                        {trip.status}
                      </span>
                    </div>
                    <div className="space-y-2 text-gray-300">
                      <p className="flex items-center gap-2">
                        <Calendar size={18} />
                        {trip.startDate} to {trip.endDate}
                      </p>
                      <p>✈️ {trip.flight?.airline || 'N/A'}</p>
                      <p>🏨 {trip.hotel?.name || 'N/A'}</p>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-4">
                    <p className="text-gray-400 mb-2">Booking Reference</p>
                    <p className="text-white font-mono font-bold text-lg mb-4">{trip.booking_ref}</p>
                    <div className="flex items-center gap-2 mb-4">
                      <DollarSign className="w-5 h-5 text-yellow-400" />
                      <div>
                        <p className="text-gray-400 text-sm">Total Cost</p>
                        <p className="text-white font-bold text-xl">₹{trip.total_cost?.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-6 border-t border-white/20 flex-wrap">
                  <button
                    onClick={() => downloadReceipt(trip.booking_id, trip.booking_ref)}
                    className="flex-1 min-w-40 flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded-lg text-white transition-all"
                  >
                    <Download size={18} />
                    Download Receipt
                  </button>
                  <button className="flex-1 min-w-40 flex items-center justify-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-all">
                    <Edit2 size={18} />
                    Modify
                  </button>
                  <button
                    onClick={() => cancelBooking(trip.booking_id)}
                    disabled={cancelling === trip.booking_id || trip.status === 'Cancelled'}
                    className="flex-1 min-w-40 flex items-center justify-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-red-400 transition-all disabled:opacity-50"
                  >
                    <Trash2 size={18} />
                    {cancelling === trip.booking_id ? 'Cancelling...' : 'Cancel'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
