import { FileText, CheckCircle, AlertCircle } from 'lucide-react'
import { useState } from 'react'

export default function VisaChecklist({ destination, travelers }) {
  const [checklist, setChecklist] = useState({
    passport: false,
    visa: false,
    insurance: false,
    vaccinations: false,
    tickets: false,
    hotel_booking: false,
    travel_itinerary: false,
    emergency_contacts: false
  })

  const toggleItem = (key) => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const items = [
    { key: 'passport', label: 'Valid Passport (6+ months validity)', icon: '🛂' },
    { key: 'visa', label: `Visa for ${destination}`, icon: '📋' },
    { key: 'insurance', label: 'Travel Insurance', icon: '🛡️' },
    { key: 'vaccinations', label: 'Required Vaccinations', icon: '💉' },
    { key: 'tickets', label: 'Flight Tickets', icon: '✈️' },
    { key: 'hotel_booking', label: 'Hotel Confirmations', icon: '🏨' },
    { key: 'travel_itinerary', label: 'Travel Itinerary', icon: '📅' },
    { key: 'emergency_contacts', label: 'Emergency Contacts', icon: '📞' }
  ]

  const completed = Object.values(checklist).filter(Boolean).length
  const progress = (completed / items.length) * 100

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 mb-8">
      <div className="flex items-center gap-3 mb-6">
        <FileText className="w-6 h-6 text-primary-400" />
        <h2 className="text-2xl font-bold text-white">Travel Documents Checklist</h2>
      </div>

      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <p className="text-gray-300">Progress</p>
          <p className="text-white font-semibold">{completed}/{items.length}</p>
        </div>
        <div className="w-full bg-white/10 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="space-y-3">
        {items.map(item => (
          <label
            key={item.key}
            className="flex items-center gap-3 p-3 bg-white/5 rounded-lg cursor-pointer hover:bg-white/10 transition-all"
          >
            <input
              type="checkbox"
              checked={checklist[item.key]}
              onChange={() => toggleItem(item.key)}
              className="w-5 h-5 rounded"
            />
            <span className="text-2xl">{item.icon}</span>
            <span className={`flex-1 ${checklist[item.key] ? 'text-gray-400 line-through' : 'text-white'}`}>
              {item.label}
            </span>
            {checklist[item.key] ? (
              <CheckCircle className="w-5 h-5 text-green-500" />
            ) : (
              <AlertCircle className="w-5 h-5 text-yellow-500" />
            )}
          </label>
        ))}
      </div>
    </div>
  )
}
