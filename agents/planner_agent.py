def planner_agent(state):
    try:
        print("\n🌍 Starting Travel Planning")
        print("Destination:", state.get("destination"))
        print("Budget:", state.get("budget"))
        return state
    except Exception as e:
        print(f"Planner agent error: {e}")
        return state
