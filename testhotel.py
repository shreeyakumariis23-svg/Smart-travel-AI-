import requests

GEOAPIFY_API_KEY = "83412950b976435cbfff310d7b4c198f"

city = input("Enter city name: ")
budget = float(input("Enter max budget per night (₹): "))

# -------------------------
# Step 1: Convert city → coordinates
# -------------------------
geo_url = "https://nominatim.openstreetmap.org/search"

geo_params = {
    "q": city,
    "format": "json",
    "limit": 1
}

headers = {
    "User-Agent": "travel-agent-app"
}

geo_response = requests.get(geo_url, params=geo_params, headers=headers)
geo_data = geo_response.json()

if not geo_data:
    print("City not found")
    exit()

lat = geo_data[0]["lat"]
lon = geo_data[0]["lon"]

print(f"\nCoordinates: {lat}, {lon}")

# -------------------------
# Step 2: Search hotels
# -------------------------
hotel_url = "https://api.geoapify.com/v2/places"

hotel_params = {
    "categories": "accommodation.hotel",
    "filter": f"circle:{lon},{lat},5000",
    "limit": 20,
    "apiKey": GEOAPIFY_API_KEY
}

response = requests.get(hotel_url, params=hotel_params)
data = response.json()

hotels = data.get("features", [])

print("\nHotels found:\n")

# -------------------------
# Step 3: Show results
# -------------------------
for hotel in hotels:

    name = hotel["properties"].get("name", "Unknown Hotel")
    address = hotel["properties"].get("formatted", "No address")

    # Fake price for demo (since Geoapify doesn't return price)
    import random
    price = random.randint(1000, 8000)

    if price <= budget:
        print("Hotel:", name)
        print("Address:", address)
        print("Price: ₹", price)
        print("---------------------------")