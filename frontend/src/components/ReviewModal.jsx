import { Star, MessageSquare } from 'lucide-react'
import { useState } from 'react'

export default function ReviewModal({ item, type, onSubmit, onClose }) {
  const [rating, setRating] = useState(0)
  const [review, setReview] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async () => {
    setSubmitting(true)
    await onSubmit({ rating, review, itemId: item.id, type })
    setSubmitting(false)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-xl max-w-md w-full border border-white/20 p-6">
        <h2 className="text-2xl font-bold text-white mb-4">Rate {type === 'hotel' ? 'Hotel' : 'Flight'}</h2>
        
        <div className="mb-6">
          <p className="text-white font-semibold mb-3">{item.name || item.airline}</p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map(star => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className="text-3xl transition-transform hover:scale-110"
              >
                <Star
                  size={32}
                  className={star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-white font-semibold mb-2 flex items-center gap-2">
            <MessageSquare size={18} />
            Your Review
          </label>
          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Share your experience..."
            rows="4"
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white placeholder-gray-400 resize-none"
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleSubmit}
            disabled={submitting || rating === 0}
            className="flex-1 bg-primary-600 hover:bg-primary-700 text-white py-2 rounded-lg font-semibold disabled:opacity-50"
          >
            {submitting ? 'Submitting...' : 'Submit Review'}
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-white/10 hover:bg-white/20 text-white py-2 rounded-lg font-semibold"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}
