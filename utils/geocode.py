import requests

def get_coordinates(city):

    url = "https://nominatim.openstreetmap.org/search"

    params = {
        "q": city,
        "format": "json",
        "limit": 1
    }

    headers = {"User-Agent": "travel-agent"}

    response = requests.get(url, params=params, headers=headers)

    data = response.json()

    lat = data[0]["lat"]
    lon = data[0]["lon"]

    return lat, lon