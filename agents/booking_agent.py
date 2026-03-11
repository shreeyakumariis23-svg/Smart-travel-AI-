def booking_agent(state):
    selected_flight = state.get("selected_flight")
    selected_hotel = state.get("selected_hotel")
    booking_details = {}

    if selected_flight:
        booking_details["flight"] = {
            "airline": selected_flight.get("airline"),
            "flight_number": selected_flight.get("flight_number"),
            "price": selected_flight.get("price"),
            "status": "booked"
        }

    if selected_hotel:
        booking_details["hotel"] = {
            "name": selected_hotel.get("name"),
            "address": selected_hotel.get("address"),
            "price_per_night": selected_hotel.get("price"),
            "nights": state.get("days", 1),
            "total_price": selected_hotel.get("price", 0) * state.get("days", 1),
            "status": "booked"
        }

    state["booking_details"] = booking_details
    print("Booking confirmed:", booking_details)

    return state
