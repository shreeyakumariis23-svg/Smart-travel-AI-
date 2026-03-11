import requests

API_KEY = "bbd07177d64f8e6356b58cf71154185b"

url = f"http://api.aviationstack.com/v1/flights?access_key={API_KEY}&dep_iata=BLR&arr_iata=KTM"

response = requests.get(url)

data = response.json()

for flight in data["data"][:5]:
    airline = flight["airline"]["name"]
    flight_number = flight["flight"]["iata"]
    departure = flight["departure"]["airport"]
    arrival = flight["arrival"]["airport"]

    print("Airline:", airline)
    print("Flight:", flight_number)
    print("From:", departure)
    print("To:", arrival)
    print("---------------------")