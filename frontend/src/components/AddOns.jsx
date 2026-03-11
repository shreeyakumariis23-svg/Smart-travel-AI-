import { Package, Plus, Minus } from 'lucide-react'
import { useState } from 'react'

export default function AddOns({ onUpdate }) {
  const [addOns, setAddOns] = useState({
    extraLuggage: 0,
    mealPlan: false,
    priorityBoarding: false,
    seatUpgrade: false,
    travelAssistance: false
  })

  const addOnPrices = {
    extraLuggage: 1500,
    mealPlan: 800,
    priorityBoarding: 2000,
    seatUpgrade: 3000,
    travelAssistance: 500
  }

  const handleChange = (key, value) => {
    setAddOns(prev => ({ ...prev, [key]: value }))
    onUpdate(addOns)
  }

  const totalAddOnCost = (addOns.extraLuggage * addOnPrices.extraLuggage) +
    (addOns.mealPlan ? addOnPrices.mealPlan : 0) +
    (addOns.priorityBoarding ? addOnPrices.priorityBoarding : 0) +
    (addOns.seatUpgrade ? addOnPrices.seatUpgrade : 0) +
    (addOns.travelAssistance ? addOnPrices.travelAssistance : 0)

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 mb-8">
      <div className="flex items-center gap-3 mb-6">
        <Package className="w-6 h-6 text-primary-400" />
        <h2 className="text-2xl font-bold text-white">Add-ons & Services</h2>
      </div>

      <div className="space-y-4 mb-6">
        {/* Extra Luggage */}
        <div className="bg-white/5 rounded-lg p-4 flex items-center justify-between">
          <div>
            <p className="text-white font-semibold">Extra Luggage (20kg)</p>
            <p className="text-gray-400 text-sm">₹{addOnPrices.extraLuggage} per bag</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleChange('extraLuggage', Math.max(0, addOns.extraLuggage - 1))}
              className="p-1 bg-white/10 hover:bg-white/20 rounded"
            >
              <Minus size={18} className="text-white" />
            </button>
            <span className="text-white font-bold w-6 text-center">{addOns.extraLuggage}</span>
            <button
              onClick={() => handleChange('extraLuggage', addOns.extraLuggage + 1)}
              className="p-1 bg-white/10 hover:bg-white/20 rounded"
            >
              <Plus size={18} className="text-white" />
            </button>
          </div>
        </div>

        {/* Meal Plan */}
        <label className="bg-white/5 rounded-lg p-4 flex items-center justify-between cursor-pointer hover:bg-white/10">
          <div>
            <p className="text-white font-semibold">Meal Plan</p>
            <p className="text-gray-400 text-sm">₹{addOnPrices.mealPlan}</p>
          </div>
          <input
            type="checkbox"
            checked={addOns.mealPlan}
            onChange={(e) => handleChange('mealPlan', e.target.checked)}
            className="w-5 h-5"
          />
        </label>

        {/* Priority Boarding */}
        <label className="bg-white/5 rounded-lg p-4 flex items-center justify-between cursor-pointer hover:bg-white/10">
          <div>
            <p className="text-white font-semibold">Priority Boarding</p>
            <p className="text-gray-400 text-sm">₹{addOnPrices.priorityBoarding}</p>
          </div>
          <input
            type="checkbox"
            checked={addOns.priorityBoarding}
            onChange={(e) => handleChange('priorityBoarding', e.target.checked)}
            className="w-5 h-5"
          />
        </label>

        {/* Seat Upgrade */}
        <label className="bg-white/5 rounded-lg p-4 flex items-center justify-between cursor-pointer hover:bg-white/10">
          <div>
            <p className="text-white font-semibold">Seat Upgrade (Extra Legroom)</p>
            <p className="text-gray-400 text-sm">₹{addOnPrices.seatUpgrade}</p>
          </div>
          <input
            type="checkbox"
            checked={addOns.seatUpgrade}
            onChange={(e) => handleChange('seatUpgrade', e.target.checked)}
            className="w-5 h-5"
          />
        </label>

        {/* Travel Assistance */}
        <label className="bg-white/5 rounded-lg p-4 flex items-center justify-between cursor-pointer hover:bg-white/10">
          <div>
            <p className="text-white font-semibold">24/7 Travel Assistance</p>
            <p className="text-gray-400 text-sm">₹{addOnPrices.travelAssistance}</p>
          </div>
          <input
            type="checkbox"
            checked={addOns.travelAssistance}
            onChange={(e) => handleChange('travelAssistance', e.target.checked)}
            className="w-5 h-5"
          />
        </label>
      </div>

      {totalAddOnCost > 0 && (
        <div className="bg-primary-600/20 border border-primary-600 rounded-lg p-4">
          <p className="text-gray-300 mb-2">Total Add-ons Cost</p>
          <p className="text-3xl font-bold text-white">₹{totalAddOnCost.toLocaleString()}</p>
        </div>
      )}
    </div>
  )
}
