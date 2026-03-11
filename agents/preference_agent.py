def preference_agent(state):
    api_places = state.get("attractions", [])
    user_places = state.get("user_attractions", [])

    if not api_places:
        state["attractions"] = user_places
    else:
        state["attractions"] = api_places

    print("After preference merge:", len(state["attractions"]))

    return state
