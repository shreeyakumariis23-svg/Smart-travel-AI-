# TravelAI - AI-Powered Travel Planning System

A full-stack web application that uses AI to help users plan their perfect trips with intelligent recommendations for flights, hotels, attractions, and complete itineraries.

## 🌟 Features

### Core Features
- 🤖 **AI-Powered Trip Planning** - LangGraph-based workflow for intelligent recommendations
- ✈️ **Flight Search** - Real-time flight options with dynamic pricing
- 🏨 **Hotel Recommendations** - Personalized hotel suggestions based on ratings and location
- 🎯 **Attraction Planning** - Smart attraction recommendations for destinations
- 💰 **Budget Optimization** - Smart budget allocation and tracking
- 📅 **Day-by-Day Itinerary** - AI-generated detailed travel plans
- 🛡️ **Travel Insurance** - Multiple insurance plan options
- 📋 **Document Checklist** - Visa and travel document tracking
- 💳 **Booking Management** - Complete booking history and management
- 📥 **PDF Receipts** - Professional receipt downloads
- 💬 **Live Chat Support** - 24/7 customer support
- 🎁 **Loyalty Program** - Rewards and referral system
- 👥 **Group Discounts** - Special pricing for group travel
- 🌤️ **Weather Forecast** - Real-time weather data
- 📊 **Price Tracking** - Monitor flight and hotel price trends

### Advanced Features
- Seat selection for flights
- Add-ons and services (luggage, meals, upgrades)
- Comparison shopping for flights and hotels
- Advanced filtering by price and ratings
- Secure payment gateway integration
- User profile and trip history
- Review and rating system
- Responsive design for all devices

## 🛠️ Tech Stack

### Backend
- **Python 3.x**
- **Flask** - Web framework
- **LangGraph** - AI workflow orchestration
- **LangChain** - LLM integration
- **Groq API** - Language model
- **ReportLab** - PDF generation
- **Bcrypt** - Password hashing
- **PyJWT** - JWT tokens

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Axios** - HTTP client
- **Lucide Icons** - Icon library

### APIs
- **Open-Meteo** - Weather data (free)
- **Geoapify** - Location and hotel data
- **AviationStack** - Flight data

## 📋 Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn
- Git

## 🚀 Installation

### Backend Setup

1. Clone the repository:
```bash
git clone https://github.com/yourusername/travel-agent.git
cd travel-agent
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file:
```bash
GROQ_API_KEY=your_groq_api_key
GEOAPIFY_API_KEY=your_geoapify_api_key
AVIATIONSTACK_API_KEY=your_aviationstack_api_key
JWT_SECRET=your_secret_key
FLASK_ENV=development
PORT=5000
```

5. Run backend:
```bash
python app.py
```

Backend will start on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend will start on `http://localhost:5173`

## 📁 Project Structure

```
travel-agent/
├── agents/                 # AI agents for different services
│   ├── flight_agent.py
│   ├── hotel_agent.py
│   ├── attraction_agent.py
│   ├── itinerary_agent.py
│   └── ...
├── utils/                  # Utility functions
│   ├── booking_db.py
│   ├── pdf_generator.py
│   ├── fallback_data.py
│   └── ...
├── frontend/               # React frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── context/       # React context
│   │   └── App.jsx
│   ├── public/            # Static assets
│   └── package.json
├── app.py                  # Flask backend
├── main.py                 # LangGraph workflow
├── config.py               # Configuration
├── requirements.txt        # Python dependencies
└── README.md
```

## 🔑 API Endpoints

### Trip Planning
- `POST /api/plan-trip` - Generate trip itinerary
- `POST /api/book` - Book flight and hotel
- `GET /api/bookings` - Get all bookings
- `GET /api/booking/<id>` - Get booking details
- `GET /api/booking/<id>/receipt` - Download receipt
- `POST /api/booking/<id>/cancel` - Cancel booking

### Health
- `GET /api/health` - Health check

## 🎨 UI Features

- **Smooth Animations** - Fade-in, slide-in, scale-in effects
- **Responsive Design** - Mobile, tablet, desktop support
- **Dark Theme** - Modern gradient backgrounds
- **Interactive Components** - Hover effects, transitions
- **Loading States** - Spinner animations
- **Error Handling** - User-friendly error messages

## 📊 Data Storage

- **Users**: `users.json` (if using auth)
- **Bookings**: `bookings.json`
- **Trips**: Session-based storage

## 🔐 Security

- JWT token-based authentication (optional)
- Bcrypt password hashing
- CORS enabled
- Environment variables for sensitive data
- Protected API endpoints

## 🌐 Deployment

### Backend (Heroku/Railway)
```bash
git push heroku main
```

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy the dist folder
```

## 📝 Environment Variables

Create `.env` file in root directory:

```
GROQ_API_KEY=your_key
GEOAPIFY_API_KEY=your_key
AVIATIONSTACK_API_KEY=your_key
JWT_SECRET=your_secret
FLASK_ENV=development
PORT=5000
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 👨‍💻 Author

Shreeya Jaiswal

## 🙏 Acknowledgments

- LangChain for LLM integration
- Groq for fast language models
- Open-Meteo for weather data
- Geoapify for location services
- React community for amazing tools

## 📞 Support

For support, email support@travelai.com or open an issue on GitHub.

## 🚀 Future Enhancements

- [ ] Mobile app (React Native)
- [ ] Payment gateway integration
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Social sharing features
- [ ] Group trip collaboration
- [ ] Real-time notifications
- [ ] Machine learning recommendations

---

**Happy Traveling! 🌍✈️**
