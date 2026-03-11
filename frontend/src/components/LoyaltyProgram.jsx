import { Gift, Zap, Award } from 'lucide-react'

export default function LoyaltyProgram() {
  const [points] = useState(2450)
  const [tier] = useState('Silver')

  const tiers = [
    { name: 'Bronze', minPoints: 0, benefits: ['5% discount', 'Priority support'] },
    { name: 'Silver', minPoints: 1000, benefits: ['10% discount', 'Free luggage', 'Priority boarding'] },
    { name: 'Gold', minPoints: 5000, benefits: ['15% discount', 'Free upgrades', 'Lounge access'] },
    { name: 'Platinum', minPoints: 10000, benefits: ['20% discount', 'Concierge', 'Free insurance'] }
  ]

  const currentTier = tiers.find(t => t.name === tier)
  const nextTier = tiers[tiers.indexOf(currentTier) + 1]

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 mb-8">
      <div className="flex items-center gap-3 mb-6">
        <Award className="w-6 h-6 text-primary-400" />
        <h2 className="text-2xl font-bold text-white">Loyalty Rewards</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Current Status */}
        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-1 rounded-lg">
          <div className="bg-slate-900 rounded-lg p-6">
            <p className="text-gray-400 mb-2">Current Tier</p>
            <p className="text-4xl font-bold text-white mb-4">{tier}</p>
            <div className="space-y-2">
              {currentTier?.benefits.map((benefit, i) => (
                <p key={i} className="text-gray-300 text-sm flex items-center gap-2">
                  <Zap size={16} className="text-yellow-400" />
                  {benefit}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Points & Progress */}
        <div className="space-y-4">
          <div className="bg-white/5 rounded-lg p-4">
            <p className="text-gray-400 mb-2">Available Points</p>
            <p className="text-3xl font-bold text-white">{points.toLocaleString()}</p>
          </div>

          {nextTier && (
            <div className="bg-white/5 rounded-lg p-4">
              <p className="text-gray-400 mb-2">Next Tier: {nextTier.name}</p>
              <p className="text-white mb-2">{nextTier.minPoints - points} points to go</p>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full"
                  style={{ width: `${(points / nextTier.minPoints) * 100}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Redeem Options */}
      <div className="space-y-3">
        <p className="text-white font-semibold mb-3">Redeem Points</p>
        <div className="grid md:grid-cols-3 gap-3">
          <button className="bg-white/5 hover:bg-white/10 rounded-lg p-4 text-center transition-all">
            <Gift className="w-6 h-6 text-primary-400 mx-auto mb-2" />
            <p className="text-white font-semibold">Discount</p>
            <p className="text-gray-400 text-sm">1000 points</p>
          </button>
          <button className="bg-white/5 hover:bg-white/10 rounded-lg p-4 text-center transition-all">
            <Gift className="w-6 h-6 text-primary-400 mx-auto mb-2" />
            <p className="text-white font-semibold">Free Flight</p>
            <p className="text-gray-400 text-sm">5000 points</p>
          </button>
          <button className="bg-white/5 hover:bg-white/10 rounded-lg p-4 text-center transition-all">
            <Gift className="w-6 h-6 text-primary-400 mx-auto mb-2" />
            <p className="text-white font-semibold">Hotel Stay</p>
            <p className="text-gray-400 text-sm">3000 points</p>
          </button>
        </div>
      </div>
    </div>
  )
}
