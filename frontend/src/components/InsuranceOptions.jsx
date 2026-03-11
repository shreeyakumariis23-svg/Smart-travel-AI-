import { Shield, Info } from 'lucide-react'
import { useState } from 'react'

export default function InsuranceOptions({ tripCost, onSelect }) {
  const [selectedPlan, setSelectedPlan] = useState(null)

  const plans = [
    {
      id: 'basic',
      name: 'Basic Coverage',
      price: Math.round(tripCost * 0.02),
      coverage: ['Trip Cancellation', 'Medical Emergency', 'Baggage Loss'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'standard',
      name: 'Standard Coverage',
      price: Math.round(tripCost * 0.05),
      coverage: ['Trip Cancellation', 'Medical Emergency', 'Baggage Loss', 'Flight Delay', 'Lost Passport'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'premium',
      name: 'Premium Coverage',
      price: Math.round(tripCost * 0.08),
      coverage: ['Trip Cancellation', 'Medical Emergency', 'Baggage Loss', 'Flight Delay', 'Lost Passport', '24/7 Support', 'Adventure Sports'],
      color: 'from-yellow-500 to-orange-500'
    }
  ]

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 mb-8">
      <div className="flex items-center gap-3 mb-6">
        <Shield className="w-6 h-6 text-primary-400" />
        <h2 className="text-2xl font-bold text-white">Travel Insurance</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {plans.map(plan => (
          <div
            key={plan.id}
            onClick={() => {
              setSelectedPlan(plan.id)
              onSelect(plan)
            }}
            className={`bg-gradient-to-r ${plan.color} p-1 rounded-lg cursor-pointer transition-transform hover:scale-105 ${
              selectedPlan === plan.id ? 'ring-2 ring-white' : ''
            }`}
          >
            <div className="bg-slate-900 rounded-lg p-4">
              <h3 className="text-lg font-bold text-white mb-2">{plan.name}</h3>
              <p className="text-2xl font-bold text-white mb-4">₹{plan.price}</p>
              <ul className="space-y-2">
                {plan.coverage.map((item, i) => (
                  <li key={i} className="text-gray-300 text-sm flex items-center gap-2">
                    <span className="text-primary-400">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
