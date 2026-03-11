import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import LiveChat from './components/LiveChat'
import Home from './pages/Home'
import PlanTrip from './pages/PlanTrip'
import Results from './pages/Results'
import MyTrips from './pages/MyTrips'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/plan" element={<PlanTrip />} />
          <Route path="/results" element={<Results />} />
          <Route path="/my-trips" element={<MyTrips />} />
        </Routes>
        <LiveChat />
      </div>
    </Router>
  )
}

export default App
