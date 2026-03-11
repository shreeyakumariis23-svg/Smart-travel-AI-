import { Users, Share2, Gift } from 'lucide-react'
import { useState } from 'react'

export default function GroupTravel({ tripCost }) {
  const [groupSize, setGroupSize] = useState(1)
  const [referralCode] = useState('TRAVEL2024')
  const [copied, setCopied] = useState(false)

  const discount = groupSize > 1 ? (groupSize - 1) * 5 : 0
  const perPersonCost = Math.round(tripCost / groupSize)
  const discountAmount = Math.round((tripCost * discount) / 100)

  const copyReferral = () => {
    navigator.clipboard.writeText(referralCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="grid md:grid-cols-2 gap-6 mb-8">
      {/* Group Discount */}
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Users className="w-6 h-6 text-primary-400" />
          <h2 className="text-2xl font-bold text-white">Group Discount</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-white font-semibold mb-2">Number of Travelers</label>
            <input
              type="number"
              min="1"
              max="20"
              value={groupSize}
              onChange={(e) => setGroupSize(Math.max(1, parseInt(e.target.value)))}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white"
            />
          </div>

          <div className="bg-white/5 rounded-lg p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-300">Total Cost</span>
              <span className="text-white font-semibold">₹{tripCost.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Group Discount</span>
              <span className="text-green-400 font-semibold">-{discount}%</span>
            </div>
            <div className="border-t border-white/20 pt-2 flex justify-between">
              <span className="text-white font-semibold">Per Person</span>
              <span className="text-2xl font-bold text-primary-400">₹{perPersonCost.toLocaleString()}</span>
            </div>
            {discountAmount > 0 && (
              <p className="text-green-400 text-sm">Save ₹{discountAmount.toLocaleString()} total!</p>
            )}
          </div>
        </div>
      </div>

      {/* Referral Program */}
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Gift className="w-6 h-6 text-primary-400" />
          <h2 className="text-2xl font-bold text-white">Referral Program</h2>
        </div>

        <div className="space-y-4">
          <p className="text-gray-300">Share your code and earn ₹500 per referral</p>

          <div className="bg-white/5 rounded-lg p-4">
            <p className="text-gray-300 text-sm mb-2">Your Referral Code</p>
            <div className="flex gap-2">
              <input
                type="text"
                value={referralCode}
                readOnly
                className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded text-white"
              />
              <button
                onClick={copyReferral}
                className="px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded text-white transition-all"
              >
                {copied ? '✓' : <Share2 size={18} />}
              </button>
            </div>
          </div>

          <div className="bg-white/5 rounded-lg p-4 space-y-2">
            <p className="text-white font-semibold">Rewards</p>
            <ul className="space-y-1 text-gray-300 text-sm">
              <li>✓ ₹500 per successful referral</li>
              <li>✓ Bonus ₹1000 after 5 referrals</li>
              <li>✓ Free trip after 10 referrals</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
