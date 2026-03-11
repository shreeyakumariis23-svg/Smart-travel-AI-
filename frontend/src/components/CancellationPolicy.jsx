import { AlertCircle, CheckCircle, Clock } from 'lucide-react'

export default function CancellationPolicy() {
  const policies = [
    {
      days: '30+ days',
      refund: '100%',
      icon: <CheckCircle className="w-6 h-6 text-green-500" />,
      description: 'Full refund with no charges'
    },
    {
      days: '15-29 days',
      refund: '75%',
      icon: <Clock className="w-6 h-6 text-yellow-500" />,
      description: '25% cancellation fee applies'
    },
    {
      days: '7-14 days',
      refund: '50%',
      icon: <AlertCircle className="w-6 h-6 text-orange-500" />,
      description: '50% cancellation fee applies'
    },
    {
      days: '< 7 days',
      refund: '0%',
      icon: <AlertCircle className="w-6 h-6 text-red-500" />,
      description: 'No refund available'
    }
  ]

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 mb-8">
      <h2 className="text-2xl font-bold text-white mb-6">Cancellation Policy</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {policies.map((policy, i) => (
          <div key={i} className="bg-white/5 rounded-lg p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-3">
              {policy.icon}
              <span className="text-white font-semibold">{policy.days}</span>
            </div>
            <p className="text-2xl font-bold text-white mb-2">{policy.refund}</p>
            <p className="text-gray-400 text-sm">{policy.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-blue-500/20 border border-blue-500 rounded-lg p-4">
        <p className="text-blue-200 text-sm">
          💡 <strong>Tip:</strong> Cancel at least 30 days before your trip to get a full refund. 
          Cancellations made within 7 days of departure are non-refundable.
        </p>
      </div>
    </div>
  )
}
