import { Lightbulb, MapPin, Utensils, Camera } from 'lucide-react'

export default function TravelTips({ destination }) {
  const tips = [
    {
      icon: <Utensils className="w-6 h-6" />,
      title: 'Must-Try Foods',
      items: ['Local Street Food', 'Traditional Cuisine', 'Seafood Specialties'],
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: 'Photo Spots',
      items: ['Sunrise at Beach', 'Old Town Architecture', 'Local Markets'],
      color: 'from-pink-500 to-purple-500'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Hidden Gems',
      items: ['Local Temples', 'Nature Trails', 'Artisan Workshops'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: 'Pro Tips',
      items: ['Travel Early Morning', 'Use Local Transport', 'Learn Basic Phrases'],
      color: 'from-yellow-500 to-orange-500'
    }
  ]

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 mb-8">
      <div className="flex items-center gap-3 mb-6">
        <Lightbulb className="w-6 h-6 text-primary-400" />
        <h2 className="text-2xl font-bold text-white">Travel Tips for {destination}</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {tips.map((tip, i) => (
          <div key={i} className={`bg-gradient-to-r ${tip.color} p-1 rounded-lg`}>
            <div className="bg-slate-900 rounded-lg p-4">
              <div className="text-white mb-3">{tip.icon}</div>
              <h3 className="text-lg font-bold text-white mb-3">{tip.title}</h3>
              <ul className="space-y-2">
                {tip.items.map((item, j) => (
                  <li key={j} className="text-gray-300 text-sm flex items-center gap-2">
                    <span className="text-primary-400">•</span>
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
