from typing import TypedDict, List, Optional

class TravelState(TypedDict):
    origin: str
    destination: str
    startDate: str
    endDate: str
    days: int
    budget: float
    travelers: int
    preferences: str
    user_attractions: List[str]
    flights: list
    hotels: list
    attractions: list
    total_cost: float
    itinerary: str
    selected_flight: Optional[dict]
    selected_hotel: Optional[dict]
    booking_details: dict
