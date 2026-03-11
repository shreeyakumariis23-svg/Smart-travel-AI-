import requests

GEOAPIFY_API_KEY = "83412950b976435cbfff310d7b4c198f"

city = input("Enter city name: ")

# -----------------------
# Step 1: Get coordinates
# -----------------------

geo_url = "https://nominatim.openstreetmap.org/search"

geo_params = {
    "q": city,
    "format": "json",
    "limit": 1
}

headers = {"User-Agent": "travel-agent"}

geo_response = requests.get(geo_url, params=geo_params, headers=headers)
geo_data = geo_response.json()

if not geo_data:
    print("City not found")
    exit()

lat = geo_data[0]["lat"]
lon = geo_data[0]["lon"]

print(f"\nCoordinates: {lat}, {lon}")

# -----------------------
# Step 2: Fetch attractions
# -----------------------

places_url = "https://api.geoapify.com/v2/places"

params = {
    "categories": "tourism.sights,tourism.attraction,entertainment,leisure.park",
    "filter": f"circle:{lon},{lat},20000",
    "limit": 50,
    "apiKey": GEOAPIFY_API_KEY
}

response = requests.get(places_url, params=params)

# check response first
data = response.json()

if "features" not in data:
    print("\nAPI Error:")
    print(data)
    exit()

print("\nAttractions found:\n")

for place in data["features"]:

    name = place["properties"].get("name")
    address = place["properties"].get("formatted")

    if name:
        print("Place:", name)
        print("Address:", address)
        print("-------------------")