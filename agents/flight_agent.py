import requests
import random
from utils.airport_lookup import get_airport_code
from utils.fallback_data import get_fallback_flights
from config import AVIATIONSTACK_API_KEY


def flight_agent(state):
    try:
        origin_city = state.get("origin")
        destination_city = state.get("destination")

        if not origin_city or not destination_city:
            print("Missing origin or destination")
            state["flights"] = []
            return state

        origin = get_airport_code(origin_city)
        destination = get_airport_code(destination_city)

        if not origin or not destination:
            print("Airport code not found, using fallback")
            state["flights"] = get_fallback_flights(origin_city, destination_city)
            return state

        if not AVIATIONSTACK_API_KEY:
            print("AVIATIONSTACK_API_KEY not configured, using fallback")
            state["flights"] = get_fallback_flights(origin_city, destination_city)
            return state

        url = "http://api.aviationstack.com/v1/flights"
        params = {
            "access_key": AVIATIONSTACK_API_KEY,
            "dep_iata": origin,
            "arr_iata": destination
        }

        try:
            response = requests.get(url, params=params, timeout=10)
            data = response.json()
            flights = []

            for flight in data.get("data", [])[:20]:
                airline = flight.get("airline", {}).get("name")
                flight_number = flight.get("flight", {}).get("iata")
                
                if airline and flight_number:
                    base_price = 3000
                    airline_multiplier = {
                        "Air India": 1.2,
                        "IndiGo": 0.9,
                        "SpiceJet": 0.85,
                        "GoAir": 0.8,
                        "Vistara": 1.3,
                        "Alliance Air": 0.75
                    }
                    
                    multiplier = airline_multiplier.get(airline, 1.0)
                    price = int(base_price * multiplier + random.randint(500, 3000))
                    
                    flights.append({
                        "airline": airline,
                        "flight_number": flight_number,
                        "price": price
                    })

            if flights:
                state["flights"] = flights
            else:
                state["flights"] = get_fallback_flights(origin_city, destination_city)
                
            print("Flights fetched:", len(state["flights"]))

        except Exception as e:
            print(f"Flight API error: {e}, using fallback")
            state["flights"] = get_fallback_flights(origin_city, destination_city)

    except Exception as e:
        print(f"Flight agent error: {e}")
        state["flights"] = []

    return state
