import requests
from config import GEOAPIFY_API_KEY

def fetch_attractions(lat, lon):

    url = "https://api.geoapify.com/v2/places"

    params = {
        "categories": "tourism.sights,tourism.attraction,entertainment,leisure.park",
        "filter": f"circle:{lon},{lat},20000",
        "limit": 50,
        "apiKey": GEOAPIFY_API_KEY
    }

    response = requests.get(url, params=params)

    data = response.json()

    attractions = []

    if "features" not in data:
        return attractions

    for place in data["features"]:

        name = place["properties"].get("name")

        if name:
            attractions.append(name)

    return attractions