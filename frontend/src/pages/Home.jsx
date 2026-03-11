import { Link } from 'react-router-dom'
import { Plane, MapPin, DollarSign, Sparkles, ArrowRight, Globe, Users, Clock, Zap } from 'lucide-react'

export default function Home() {
  const features = [
    {
      icon: <Plane className="w-8 h-8" />,
      title: "Smart Flight Search",
      description: "Find the best flights with AI-powered recommendations",
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Hotel Recommendations",
      description: "Discover perfect accommodations tailored to your preferences",
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Attraction Planning",
      description: "Get personalized attraction suggestions for your destination",
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Budget Optimization",
      description: "Plan your trip within your budget with smart allocation",
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Coverage",
      description: "Plan trips to destinations worldwide",
      color: 'from-red-500 to-pink-500'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Instant Itinerary",
      description: "Get complete day-by-day travel plans instantly",
      color: 'from-indigo-500 to-blue-500'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-20 pb-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-secondary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{animationDelay: '4s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="inline-block mb-4 px-4 py-2 bg-primary-500/20 border border-primary-500 rounded-full">
                <p className="text-primary-300 text-sm font-semibold flex items-center gap-2">
                  <Zap size={16} />
                  AI-Powered Travel Planning
                </p>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Your AI Travel <span className="gradient-text">Companion</span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Plan your perfect trip with AI-powered recommendations. Get flights, hotels, attractions, and complete itineraries tailored to your preferences and budget.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/plan" className="btn-primary inline-flex items-center justify-center gap-2 group">
                  Start Planning 
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="btn-secondary">Learn More</button>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6">
                <div className="animate-scale-in" style={{animationDelay: '0.2s'}}>
                  <p className="text-3xl font-bold text-white">10K+</p>
                  <p className="text-gray-400">Happy Travelers</p>
                </div>
                <div className="animate-scale-in" style={{animationDelay: '0.4s'}}>
                  <p className="text-3xl font-bold text-white">500+</p>
                  <p className="text-gray-400">Destinations</p>
                </div>
                <div className="animate-scale-in" style={{animationDelay: '0.6s'}}>
                  <p className="text-3xl font-bold text-white">24/7</p>
                  <p className="text-gray-400">Support</p>
                </div>
              </div>
            </div>

            <div className="animate-slide-in-right hidden md:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl blur-3xl opacity-30"></div>
                <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover-lift">
                  <div className="space-y-4">
                    <div className="h-4 bg-gradient-to-r from-primary-500 to-secondary-500 rounded w-3/4"></div>
                    <div className="h-4 bg-white/20 rounded w-full"></div>
                    <div className="h-4 bg-white/20 rounded w-5/6"></div>
                    <div className="h-32 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded mt-6"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-300">
              Everything you need for the perfect trip
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`bg-gradient-to-r ${feature.color} p-1 rounded-xl animate-fade-in hover-lift`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-slate-900 rounded-lg p-6 h-full">
                  <div className={`p-3 bg-gradient-to-r ${feature.color} rounded-lg w-fit mb-4`}>
                    <div className="text-white">{feature.icon}</div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-300">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { label: 'Bookings', value: '50K+' },
              { label: 'Destinations', value: '500+' },
              { label: 'Hotels', value: '100K+' },
              { label: 'Flights', value: '1M+' }
            ].map((stat, i) => (
              <div key={i} className="text-center animate-fade-in" style={{animationDelay: `${i * 100}ms`}}>
                <p className="text-4xl font-bold gradient-text mb-2">{stat.value}</p>
                <p className="text-gray-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-12 animate-scale-in">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Plan Your Adventure?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Let our AI help you create the perfect travel itinerary
            </p>
            <Link to="/plan" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 rounded-lg font-bold hover:shadow-lg transition-all transform hover:scale-105">
              Get Started Now <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
