def budget_agent(state):
    flights = state.get("flights", [])
    hotels = state.get("hotels", [])
    days = state.get("days", 1)

    if not flights or not hotels:
        state["total_cost"] = 0
        return state

    try:
        cheapest_flight = min((f.get("price", 0) for f in flights), default=0)
        cheapest_hotel = min((h.get("price", 0) for h in hotels), default=0)
        total = cheapest_flight + (cheapest_hotel * days)
        state["total_cost"] = total
        print("Estimated total cost:", total)
    except Exception as e:
        print("Budget calculation error:", e)
        state["total_cost"] = 0

    return state
