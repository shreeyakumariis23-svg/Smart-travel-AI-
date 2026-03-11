from langgraph.graph import StateGraph
from state import TravelState

from agents.planner_agent import planner_agent
from agents.flight_agent import flight_agent
from agents.hotel_agent import hotel_agent
from agents.attraction_agent import attraction_agent
from agents.preference_agent import preference_agent
from agents.budget_agent import budget_agent
from agents.itinerary_agent import itinerary_agent


builder = StateGraph(TravelState)

builder.add_node("planner", planner_agent)
builder.add_node("flights", flight_agent)
builder.add_node("hotels", hotel_agent)
builder.add_node("attractions", attraction_agent)
builder.add_node("preferences", preference_agent)
builder.add_node("budget", budget_agent)
builder.add_node("itinerary", itinerary_agent)

builder.set_entry_point("planner")

builder.add_edge("planner", "flights")
builder.add_edge("flights", "hotels")
builder.add_edge("hotels", "attractions")
builder.add_edge("attractions", "preferences")
builder.add_edge("preferences", "budget")
builder.add_edge("budget", "itinerary")

graph = builder.compile()