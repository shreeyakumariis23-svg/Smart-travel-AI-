# TravelAI - AI-Powered Travel Planning System

A full-stack application combining a modern React frontend with an AI-powered Python backend for intelligent travel planning.

## Features

- 🤖 AI-powered trip planning with LangGraph
- ✈️ Smart flight recommendations
- 🏨 Hotel suggestions based on preferences
- 🎯 Attraction recommendations
- 💰 Budget optimization
- 📱 Fully responsive design
- 🎨 Modern UI with Tailwind CSS

## Project Structure

```
travel-agent/
├── frontend/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/           # Page components
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
├── agents/                   # AI agents for different services
├── utils/                    # Utility functions
├── app.py                    # Flask backend API
├── main.py                   # LangGraph workflow
├── config.py                 # Configuration
└── requirements.txt          # Python dependencies
```

## Setup Instructions

### Backend Setup

1. Install Python dependencies:
```bash
pip install -r requirements.txt
```

2. Create `.env` file with your API keys:
```
GROQ_API_KEY=your_groq_api_key
GEOAPIFY_API_KEY=your_geoapify_api_key
```

3. Run the Flask backend:
```bash
python app.py
```

The backend will start on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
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

The frontend will start on `http://localhost:3000`

## Usage

1. Open `http://localhost:3000` in your browser
2. Click "Start Planning" or navigate to `/plan`
3. Fill in your trip details:
   - Departure city
   - Destination
   - Travel dates
   - Number of travelers
   - Budget
   - Travel preferences
4. Click "Generate Itinerary"
5. View your personalized travel plan with flights, hotels, and attractions

## Technology Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router
- Axios
- Lucide Icons

### Backend
- Python
- Flask
- LangGraph
- LangChain
- Groq API
- Geoapify API

## API Endpoints

### POST `/api/plan-trip`
Generate a complete travel itinerary

**Request:**
```json
{
  "origin": "Mumbai",
  "destination": "Goa",
  "startDate": "2024-01-15",
  "endDate": "2024-01-20",
  "travelers": 2,
  "budget": 50000,
  "preferences": "Beach, Adventure, Food"
}
```

**Response:**
```json
{
  "origin": "Mumbai",
  "destination": "Goa",
  "startDate": "2024-01-15",
  "endDate": "2024-01-20",
  "travelers": 2,
  "budget": 50000,
  "flights": [...],
  "hotels": [...],
  "attractions": [...],
  "itinerary": "..."
}
```

### GET `/api/health`
Health check endpoint

## Customization

### Styling
- Modify `frontend/tailwind.config.js` for theme colors
- Update `frontend/src/index.css` for global styles

### API Configuration
- Update `frontend/vite.config.js` proxy settings if backend runs on different port
- Modify `app.py` for additional endpoints

## Performance Optimizations

- Code splitting with React Router
- Lazy loading of components
- Optimized Tailwind CSS build
- Responsive images and assets
- Efficient state management

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Support

For issues or questions, please create an issue in the repository.
