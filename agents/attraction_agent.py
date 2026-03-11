from utils.geocode import get_coordinates
from utils.attraction_api import fetch_attractions
from utils.fallback_data import get_fallback_attractions

def attraction_agent(state):
    try:
        city = state.get("destination")
        
        if not city:
            print("No destination provided")
            state["attractions"] = []
            return state

        try:
            lat, lon = get_coordinates(city)
            
            if not lat or not lon:
                print("Could not get coordinates, using fallback")
                state["attractions"] = get_fallback_attractions(city)
                return state

            attractions = fetch_attractions(lat, lon)
            
            if attractions:
                state["attractions"] = attractions
            else:
                state["attractions"] = get_fallback_attractions(city)
                
        except Exception as e:
            print(f"Attraction API error: {e}, using fallback")
            state["attractions"] = get_fallback_attractions(city)
            
        print("Attractions fetched:", len(state.get("attractions", [])))

    except Exception as e:
        print(f"Attraction agent error: {e}")
        state["attractions"] = []

    return state
