import json
import os
from datetime import datetime

BOOKINGS_FILE = 'bookings.json'

def load_bookings():
    if os.path.exists(BOOKINGS_FILE):
        with open(BOOKINGS_FILE, 'r') as f:
            return json.load(f)
    return []

def save_booking(booking_data):
    bookings = load_bookings()
    booking_data['booking_id'] = len(bookings) + 1
    booking_data['booking_ref'] = f"TRV{datetime.now().strftime('%Y%m%d%H%M%S')}"
    booking_data['booked_at'] = datetime.now().isoformat()
    booking_data['status'] = 'Confirmed'
    
    bookings.append(booking_data)
    
    with open(BOOKINGS_FILE, 'w') as f:
        json.dump(bookings, f, indent=2)
    
    return booking_data

def get_booking(booking_id):
    bookings = load_bookings()
    for booking in bookings:
        if booking.get('booking_id') == booking_id:
            return booking
    return None

def get_all_bookings():
    return load_bookings()

def cancel_booking(booking_id):
    bookings = load_bookings()
    for booking in bookings:
        if booking.get('booking_id') == booking_id:
            booking['status'] = 'Cancelled'
            break
    
    with open(BOOKINGS_FILE, 'w') as f:
        json.dump(bookings, f, indent=2)
    
    return True
