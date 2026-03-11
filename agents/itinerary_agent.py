from config import llm

def itinerary_agent(state):
    destination = state.get("destination", "")
    days = state.get("days", 1)
    attractions = state.get("attractions", [])
    preferences = state.get("preferences", "")
    budget = state.get("budget", 0)
    cost = state.get("total_cost", 0)

    if not destination or not attractions:
        state["itinerary"] = "Unable to generate itinerary - missing destination or attractions"
        return state

    attractions_list = []
    for a in attractions[:15]:
        if isinstance(a, dict):
            attractions_list.append(a.get("name", str(a)))
        else:
            attractions_list.append(str(a))
    
    attractions_str = "\n".join([f"- {name}" for name in attractions_list])

    prompt = f"""Create a detailed day-by-day travel itinerary for {destination}.

Trip Duration: {days} days
Budget: ₹{budget}
Estimated Cost: ₹{cost}
Preferences: {preferences}

Available Attractions:
{attractions_str}

Generate a day-by-day itinerary in this format:

Day 1: [Date]
- Morning: [Attraction/Activity]
- Afternoon: [Attraction/Activity]
- Evening: [Attraction/Activity]
- Accommodation: [Hotel recommendation]

Day 2: [Date]
- Morning: [Attraction/Activity]
- Afternoon: [Attraction/Activity]
- Evening: [Attraction/Activity]
- Accommodation: [Hotel recommendation]

(Continue for all {days} days)

Include specific attractions from the list above, estimated costs, and travel tips."""

    try:
        response = llm.invoke(prompt)
        state["itinerary"] = response.content
    except Exception as e:
        print("Itinerary generation error:", e)
        state["itinerary"] = f"Error generating itinerary: {str(e)}"

    return state
