import { CreditCard, Lock } from 'lucide-react'
import { useState } from 'react'

export default function PaymentModal({ totalAmount, onConfirm, onCancel }) {
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: ''
  })
  const [processing, setProcessing] = useState(false)

  const handlePayment = async () => {
    setProcessing(true)
    setTimeout(() => {
      onConfirm(paymentMethod, cardDetails)
      setProcessing(false)
    }, 2000)
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-xl max-w-md w-full border border-white/20 p-8">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <Lock size={24} />
          Secure Payment
        </h2>

        <div className="bg-white/5 rounded-lg p-4 mb-6">
          <p className="text-gray-300 mb-2">Total Amount</p>
          <p className="text-4xl font-bold text-white">₹{totalAmount.toLocaleString()}</p>
        </div>

        <div className="space-y-4 mb-6">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              value="card"
              checked={paymentMethod === 'card'}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-4 h-4"
            />
            <span className="text-white flex items-center gap-2">
              <CreditCard size={20} />
              Credit/Debit Card
            </span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              value="upi"
              checked={paymentMethod === 'upi'}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-4 h-4"
            />
            <span className="text-white">UPI</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              value="wallet"
              checked={paymentMethod === 'wallet'}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-4 h-4"
            />
            <span className="text-white">Digital Wallet</span>
          </label>
        </div>

        {paymentMethod === 'card' && (
          <div className="space-y-3 mb-6">
            <input
              type="text"
              placeholder="Card Number"
              value={cardDetails.cardNumber}
              onChange={(e) => setCardDetails({...cardDetails, cardNumber: e.target.value})}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white placeholder-gray-400"
            />
            <input
              type="text"
              placeholder="Card Holder Name"
              value={cardDetails.cardHolder}
              onChange={(e) => setCardDetails({...cardDetails, cardHolder: e.target.value})}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white placeholder-gray-400"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="MM/YY"
                value={cardDetails.expiryDate}
                onChange={(e) => setCardDetails({...cardDetails, expiryDate: e.target.value})}
                className="px-4 py-2 bg-white/10 border border-white/20 rounded text-white placeholder-gray-400"
              />
              <input
                type="text"
                placeholder="CVV"
                value={cardDetails.cvv}
                onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                className="px-4 py-2 bg-white/10 border border-white/20 rounded text-white placeholder-gray-400"
              />
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={handlePayment}
            disabled={processing}
            className="flex-1 bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
          >
            {processing ? 'Processing...' : 'Pay Now'}
          </button>
          <button
            onClick={onCancel}
            className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 rounded-lg font-semibold"
          >
            Cancel
          </button>
        </div>

        <p className="text-gray-400 text-xs text-center mt-4">
          🔒 Your payment is secure and encrypted
        </p>
      </div>
    </div>
  )
}
