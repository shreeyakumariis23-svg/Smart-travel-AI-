import { useLocation, Link } from 'react-router-dom'
import { Plane, Hotel, MapPin, DollarSign, ArrowLeft, Check, Download } from 'lucide-react'
import { useState, useEffect } from 'react'
import axios from 'axios'
import ComparisonModal from '../components/ComparisonModal'
import FilterPanel from '../components/FilterPanel'
import PaymentModal from '../components/PaymentModal'
import InsuranceOptions from '../components/InsuranceOptions'
import VisaChecklist from '../components/VisaChecklist'
import PriceTracker from '../components/PriceTracker'
import GroupTravel from '../components/GroupTravel'
import WeatherAndInfo from '../components/WeatherAndInfo'
import TravelTips from '../components/TravelTips'

export default function Results() {
  const location = useLocation()
  const tripData = location.state?.tripData || {}
  const [selectedFlight, setSelectedFlight] = useState(null)
  const [selectedHotel, setSelectedHotel] = useState(null)
  const [selectedInsurance, setSelectedInsurance] = useState(null)
  const [bookingLoading, setBookingLoading] = useState(false)
  const [bookingStatus, setBookingStatus] = useState(null)
  const [showComparison, setShowComparison] = useState(null)
  const [showFilter, setShowFilter] = useState(null)
  const [showPayment, setShowPayment] = useState(false)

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
      link.parentNode.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error downloading receipt:', error)
      alert('Failed to download receipt')
    }
  }

  const handleBooking = async () => {
    if (!selectedFlight || !selectedHotel) {
      alert('Please select both flight and hotel')
      return
    }
    setShowPayment(true)
  }

  const handlePaymentConfirm = async (method, details) => {
    setBookingLoading(true)
    try {
      const response = await axios.post('http://localhost:5000/api/book', {
        session_id: tripData.session_id,
        flight: selectedFlight,
        hotel: selectedHotel,
        insurance: selectedInsurance,
        payment_method: method
      })
      setBookingStatus(response.data)
      setShowPayment(false)
      
      // Auto-download receipt after 1 second
      setTimeout(() => {
        downloadReceipt(response.data.booking_id, response.data.booking_ref)
      }, 1000)
    } catch (error) {
      console.error('Booking error:', error)
      alert('Booking failed. Please try again.')
    } finally {
      setBookingLoading(false)
    }
  }

  if (bookingStatus) {
    return (
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-green-500/20 border border-green-500 rounded-lg p-8 mb-8">
            <Check className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-white mb-4">Booking Confirmed!</h1>
            <p className="text-xl text-gray-300 mb-2">Your trip has been successfully booked.</p>
            <p className="text-gray-400 mb-8">Receipt is being downloaded...</p>
            
            <div className="bg-white/10 rounded-lg p-6 mb-8 text-left space-y-4">
              <div className="pb-4 border-b border-white/20">
                <p className="text-gray-400 mb-2">Booking Reference</p>
                <p className="text-white font-mono font-bold text-lg">{bookingStatus.booking_ref}</p>
              </div>

              {bookingStatus.booking_details.flight && (
                <div className="pb-4 border-b border-white/20">
                  <h3 className="text-lg font-semibold text-white mb-2">✈️ Flight</h3>
                  <p className="text-gray-300">{bookingStatus.booking_details.flight.airline}</p>
                  <p className="text-white font-semibold">₹{bookingStatus.booking_details.flight.price}</p>
                </div>
              )}
              
              {bookingStatus.booking_details.hotel && (
                <div className="pb-4 border-b border-white/20">
                  <h3 className="text-lg font-semibold text-white mb-2">🏨 Hotel</h3>
                  <p className="text-gray-300">{bookingStatus.booking_details.hotel.name}</p>
                  <p className="text-white font-semibold">₹{bookingStatus.booking_details.hotel.total_price}</p>
                </div>
              )}

              {selectedInsurance && (
                <div className="pb-4 border-b border-white/20">
                  <h3 className="text-lg font-semibold text-white mb-2">🛡️ Insurance</h3>
                  <p className="text-white font-semibold">₹{selectedInsurance.price}</p>
                </div>
              )}
              
              <div className="pt-4">
                <p className="text-gray-300 mb-2">Total Cost</p>
                <p className="text-3xl font-bold text-white">₹{bookingStatus.total_cost}</p>
              </div>
            </div>

            <div className="flex gap-3 flex-wrap justify-center">
              <button
                onClick={() => downloadReceipt(bookingStatus.booking_id, bookingStatus.booking_ref)}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 rounded-lg text-white font-semibold transition-all"
              >
                <Download size={20} />
                Download Receipt
              </button>
              <Link to="/my-trips" className="flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg text-white font-semibold transition-all">
                View My Trips
              </Link>
              <Link to="/" className="flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg text-white font-semibold transition-all">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Link to="/plan" className="inline-flex items-center gap-2 text-primary-300 hover:text-primary-200 mb-8">
          <ArrowLeft size={20} />
          Back to Planning
        </Link>

        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Your Perfect Itinerary
          </h1>
          <p className="text-xl text-gray-300">
            {tripData.destination} • {tripData.startDate} to {tripData.endDate}
          </p>
        </div>

        {/* Weather & Local Info */}
        <WeatherAndInfo destination={tripData.destination} />

        {/* Travel Tips */}
        <TravelTips destination={tripData.destination} />

        {/* Itinerary */}
        {tripData.itinerary && (
          <div className="card bg-white/10 backdrop-blur-md border border-white/20 mb-12 animate-slide-in-left rounded-xl p-6">
            <h2 className="text-2xl font-bold text-white mb-6">Day-by-Day Itinerary</h2>
            <div className="prose prose-invert max-w-none">
              <p className="text-gray-200 whitespace-pre-wrap">{tripData.itinerary}</p>
            </div>
          </div>
        )}

        {/* Price Tracker */}
        <PriceTracker flights={tripData.flights} hotels={tripData.hotels} />

        {/* Selection Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Flights */}
          <div className="animate-fade-in">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-1 rounded-xl mb-4">
              <div className="bg-slate-900 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Plane className="w-6 h-6 text-white" />
                  <h2 className="text-2xl font-bold text-white">Select Flight</h2>
                </div>
                <button
                  onClick={() => setShowComparison('flight')}
                  className="text-sm px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-white"
                >
                  Compare
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {tripData.flights?.length > 0 ? (
                tripData.flights.slice(0, 5).map((flight, i) => (
                  <div
                    key={i}
                    onClick={() => setSelectedFlight(flight)}
                    className={`card bg-white/10 backdrop-blur-md border-2 cursor-pointer transition-all rounded-lg p-4 ${
                      selectedFlight === flight
                        ? 'border-blue-500 bg-blue-500/20'
                        : 'border-white/20 hover:border-blue-500'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-white font-semibold">{flight.airline}</p>
                        <p className="text-gray-300 text-sm">{flight.flight_number}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-bold text-lg">₹{flight.price}</p>
                        {selectedFlight === flight && <Check className="w-5 h-5 text-blue-500 mt-2" />}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="card bg-white/10 backdrop-blur-md border border-white/20 text-center py-8 rounded-lg">
                  <p className="text-gray-400">No flights found</p>
                </div>
              )}
            </div>
          </div>

          {/* Hotels */}
          <div className="animate-fade-in">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-1 rounded-xl mb-4">
              <div className="bg-slate-900 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Hotel className="w-6 h-6 text-white" />
                  <h2 className="text-2xl font-bold text-white">Select Hotel</h2>
                </div>
                <button
                  onClick={() => setShowComparison('hotel')}
                  className="text-sm px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded text-white"
                >
                  Compare
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {tripData.hotels?.length > 0 ? (
                tripData.hotels.slice(0, 5).map((hotel, i) => (
                  <div
                    key={i}
                    onClick={() => setSelectedHotel(hotel)}
                    className={`card bg-white/10 backdrop-blur-md border-2 cursor-pointer transition-all rounded-lg p-4 ${
                      selectedHotel === hotel
                        ? 'border-purple-500 bg-purple-500/20'
                        : 'border-white/20 hover:border-purple-500'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-white font-semibold">{hotel.name}</p>
                        <p className="text-gray-300 text-sm">{hotel.address}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-bold text-lg">₹{hotel.price}/night</p>
                        {selectedHotel === hotel && <Check className="w-5 h-5 text-purple-500 mt-2" />}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="card bg-white/10 backdrop-blur-md border border-white/20 text-center py-8 rounded-lg">
                  <p className="text-gray-400">No hotels found</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Insurance Options */}
        <InsuranceOptions
          tripCost={(selectedFlight?.price || 0) + ((selectedHotel?.price || 0) * (tripData.days || 1))}
          onSelect={setSelectedInsurance}
        />

        {/* Group Travel & Referral */}
        <GroupTravel tripCost={(selectedFlight?.price || 0) + ((selectedHotel?.price || 0) * (tripData.days || 1))} />

        {/* Visa Checklist */}
        <VisaChecklist destination={tripData.destination} travelers={tripData.travelers} />

        {/* Budget Summary */}
        {tripData.budget && (
          <div className="card bg-white/10 backdrop-blur-md border border-white/20 mb-12 animate-slide-in-left rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <DollarSign className="w-6 h-6 text-yellow-400" />
              <h2 className="text-2xl font-bold text-white">Budget Summary</h2>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-white/5 rounded-lg p-4">
                <p className="text-gray-300 mb-2">Total Budget</p>
                <p className="text-3xl font-bold text-white">₹{tripData.budget?.toLocaleString()}</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <p className="text-gray-300 mb-2">Per Person</p>
                <p className="text-3xl font-bold text-white">₹{Math.round((tripData.budget || 0) / (tripData.travelers || 1)).toLocaleString()}</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <p className="text-gray-300 mb-2">Selected Cost</p>
                <p className="text-3xl font-bold text-white">
                  ₹{(
                    (selectedFlight?.price || 0) + 
                    ((selectedHotel?.price || 0) * (tripData.days || 1)) +
                    (selectedInsurance?.price || 0)
                  ).toLocaleString()}
                </p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <p className="text-gray-300 mb-2">Remaining</p>
                <p className="text-3xl font-bold text-green-400">
                  ₹{Math.max(0, (tripData.budget || 0) - (
                    (selectedFlight?.price || 0) + 
                    ((selectedHotel?.price || 0) * (tripData.days || 1)) +
                    (selectedInsurance?.price || 0)
                  )).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Booking Button */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleBooking}
            disabled={!selectedFlight || !selectedHotel || bookingLoading}
            className="btn-primary inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {bookingLoading ? 'Processing...' : 'Confirm Booking'}
          </button>
          <Link to="/plan" className="btn-secondary inline-flex items-center justify-center gap-2">
            Plan Another Trip
          </Link>
        </div>
      </div>

      {/* Modals */}
      {showComparison && (
        <ComparisonModal
          items={showComparison === 'flight' ? tripData.flights : tripData.hotels}
          type={showComparison}
          onClose={() => setShowComparison(null)}
          onSelect={(item) => {
            if (showComparison === 'flight') setSelectedFlight(item)
            else setSelectedHotel(item)
            setShowComparison(null)
          }}
        />
      )}

      {showFilter && (
        <FilterPanel
          type={showFilter}
          onFilter={(filters) => console.log(filters)}
          onClose={() => setShowFilter(null)}
        />
      )}

      {showPayment && (
        <PaymentModal
          totalAmount={
            (selectedFlight?.price || 0) + 
            ((selectedHotel?.price || 0) * (tripData.days || 1)) +
            (selectedInsurance?.price || 0)
          }
          onConfirm={handlePaymentConfirm}
          onCancel={() => setShowPayment(false)}
        />
      )}
    </div>
  )
}
