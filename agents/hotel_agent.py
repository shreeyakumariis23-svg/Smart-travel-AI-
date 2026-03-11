import requests
import random
from utils.geocode import get_coordinates
from utils.fallback_data import get_fallback_hotels
from config import GEOAPIFY_API_KEY


def hotel_agent(state):
    try:
        city = state.get("destination")

        if not city:
            print("No destination provided")
            state["hotels"] = []
            return state

        if not GEOAPIFY_API_KEY:
            print("GEOAPIFY_API_KEY not configured, using fallback")
            state["hotels"] = get_fallback_hotels(city)
            return state

        try:
            lat, lon = get_coordinates(city)
            
            if not lat or not lon:
                print("Could not get coordinates, using fallback")
                state["hotels"] = get_fallback_hotels(city)
                return state

            url = "https://api.geoapify.com/v2/places"
            params = {
                "categories": "accommodation.hotel",
                "filter": f"circle:{lon},{lat},5000",
                "limit": 20,
                "apiKey": GEOAPIFY_API_KEY
            }

            response = requests.get(url, params=params, timeout=10)
            data = response.json()
            hotels = []

            if "features" in data:
                for hotel in data["features"]:
                    name = hotel["properties"].get("name")
                    address = hotel["properties"].get("formatted")
                    
                    if name:
                        base_price = 2000
                        rating = hotel["properties"].get("rating", 3.5)
                        
                        rating_multiplier = (rating / 5.0) * 1.5
                        price = int(base_price * rating_multiplier + random.randint(500, 2000))
                        
                        hotels.append({
                            "name": name,
                            "address": address,
                            "price": price,
                            "rating": rating
                        })

            if hotels:
                state["hotels"] = hotels
            else:
                state["hotels"] = get_fallback_hotels(city)
                
            print("Hotels fetched:", len(state["hotels"]))

        except Exception as e:
            print(f"Hotel API error: {e}, using fallback")
            state["hotels"] = get_fallback_hotels(city)

    except Exception as e:
        print(f"Hotel agent error: {e}")
        state["hotels"] = []

    return state
