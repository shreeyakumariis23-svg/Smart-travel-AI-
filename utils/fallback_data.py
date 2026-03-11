def get_fallback_flights(origin, destination):
    return [
        {"airline": "Air India", "flight_number": "AI101", "price": 5000},
        {"airline": "IndiGo", "flight_number": "IG202", "price": 4500},
        {"airline": "SpiceJet", "flight_number": "SG303", "price": 4200},
    ]

def get_fallback_hotels(city):
    return [
        {"name": "Hotel Paradise", "address": f"Main Street, {city}", "price": 3000, "rating": 4.5},
        {"name": "City Center Hotel", "address": f"Downtown, {city}", "price": 2500, "rating": 4.0},
        {"name": "Budget Inn", "address": f"Outskirts, {city}", "price": 1500, "rating": 3.5},
    ]

def get_fallback_attractions(city):
    return [
        {"name": f"Main Temple in {city}", "type": "Religious"},
        {"name": f"Central Market of {city}", "type": "Shopping"},
        {"name": f"Beach/Park in {city}", "type": "Nature"},
        {"name": f"Museum of {city}", "type": "Culture"},
        {"name": f"Local Restaurant", "type": "Food"},
    ]
