import { MessageCircle, Send, X, Phone } from 'lucide-react'
import { useState } from 'react'

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { id: 1, sender: 'support', text: 'Hi! How can we help you today?', time: '10:30 AM' }
  ])
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (input.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        sender: 'user',
        text: input,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }])
      setInput('')
    }
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center text-white z-40 hover:scale-110"
      >
        <MessageCircle size={24} />
      </button>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 bg-slate-900 border border-white/20 rounded-xl shadow-2xl z-50 flex flex-col max-h-96">
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 p-4 rounded-t-xl flex justify-between items-center">
        <div>
          <h3 className="text-white font-bold">Travel Support</h3>
          <p className="text-green-200 text-sm">● Online</p>
        </div>
        <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-300">
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs px-4 py-2 rounded-lg ${
              msg.sender === 'user'
                ? 'bg-primary-600 text-white'
                : 'bg-white/10 text-gray-200'
            }`}>
              <p className="text-sm">{msg.text}</p>
              <p className="text-xs opacity-70 mt-1">{msg.time}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-white/20 p-4 space-y-3">
        <div className="flex gap-2">
          <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-white/10 hover:bg-white/20 rounded text-white text-sm">
            <Phone size={16} />
            Call
          </button>
          <button className="flex-1 px-3 py-2 bg-white/10 hover:bg-white/20 rounded text-white text-sm">
            FAQ
          </button>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type message..."
            className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded text-white placeholder-gray-400 text-sm"
          />
          <button
            onClick={handleSend}
            className="px-3 py-2 bg-primary-600 hover:bg-primary-700 rounded text-white"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
