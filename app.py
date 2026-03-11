from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from main import graph
from agents.booking_agent import booking_agent
from utils.booking_db import save_booking, get_all_bookings, get_booking, cancel_booking
from utils.pdf_generator import generate_receipt_pdf
from datetime import datetime
import os
import traceback

app = Flask(__name__)
CORS(app)

trip_sessions = {}

@app.route('/api/plan-trip', methods=['POST'])
def plan_trip():
    try:
        data = request.json
        
        start_date = data.get('startDate', '')
        end_date = data.get('endDate', '')
        days = 1
        
        if start_date and end_date:
            try:
                start = datetime.strptime(start_date, '%Y-%m-%d')
                end = datetime.strptime(end_date, '%Y-%m-%d')
                days = max(1, (end - start).days)
            except:
                days = 1
        
        initial_state = {
            "origin": data.get('origin', ''),
            "destination": data.get('destination', ''),
            "startDate": start_date,
            "endDate": end_date,
            "days": days,
            "travelers": int(data.get('travelers', 1)),
            "budget": int(data.get('budget', 0)),
            "preferences": data.get('preferences', ''),
            "user_attractions": [],
            "flights": [],
            "hotels": [],
            "attractions": [],
            "total_cost": 0,
            "itinerary": "",
            "selected_flight": None,
            "selected_hotel": None,
            "booking_details": {}
        }
        
        result = graph.invoke(initial_state)
        
        session_id = str(hash(str(initial_state)))
        trip_sessions[session_id] = result
        
        attractions = result.get("attractions", [])
        if attractions and isinstance(attractions[0], dict):
            attractions_list = attractions
        else:
            attractions_list = [{"name": str(a)} for a in attractions]
        
        return jsonify({
            "session_id": session_id,
            "origin": result.get("origin"),
            "destination": result.get("destination"),
            "startDate": result.get("startDate"),
            "endDate": result.get("endDate"),
            "travelers": result.get("travelers"),
            "budget": result.get("budget"),
            "flights": result.get("flights", []),
            "hotels": result.get("hotels", []),
            "attractions": attractions_list,
            "itinerary": result.get("itinerary", "")
        })
    except Exception as e:
        print(f"Error: {str(e)}")
        print(traceback.format_exc())
        return jsonify({"error": str(e)}), 500

@app.route('/api/book', methods=['POST'])
def book():
    try:
        data = request.json
        session_id = data.get('session_id')
        selected_flight = data.get('flight')
        selected_hotel = data.get('hotel')
        selected_insurance = data.get('insurance')
        
        if session_id not in trip_sessions:
            return jsonify({"error": "Session not found"}), 404
        
        state = trip_sessions[session_id]
        state["selected_flight"] = selected_flight
        state["selected_hotel"] = selected_hotel
        
        state = booking_agent(state)
        trip_sessions[session_id] = state
        
        total_cost = (selected_flight.get("price", 0) if selected_flight else 0) + \
                     ((selected_hotel.get("price", 0) * state.get("days", 1)) if selected_hotel else 0) + \
                     (selected_insurance.get("price", 0) if selected_insurance else 0)
        
        booking_data = {
            "destination": state.get("destination"),
            "origin": state.get("origin"),
            "startDate": state.get("startDate"),
            "endDate": state.get("endDate"),
            "days": state.get("days"),
            "travelers": state.get("travelers"),
            "flight": selected_flight,
            "hotel": selected_hotel,
            "insurance": selected_insurance,
            "total_cost": total_cost,
            "booking_details": state.get("booking_details", {})
        }
        
        saved_booking = save_booking(booking_data)
        
        return jsonify({
            "status": "success",
            "booking_id": saved_booking.get('booking_id'),
            "booking_ref": saved_booking.get('booking_ref'),
            "booking_details": state.get("booking_details", {}),
            "total_cost": total_cost
        })
    except Exception as e:
        print(f"Booking error: {str(e)}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/bookings', methods=['GET'])
def get_bookings():
    try:
        bookings = get_all_bookings()
        return jsonify({"bookings": bookings})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/booking/<int:booking_id>', methods=['GET'])
def get_booking_details(booking_id):
    try:
        booking = get_booking(booking_id)
        if not booking:
            return jsonify({"error": "Booking not found"}), 404
        return jsonify(booking)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/booking/<int:booking_id>/receipt', methods=['GET'])
def download_receipt(booking_id):
    try:
        booking = get_booking(booking_id)
        if not booking:
            return jsonify({"error": "Booking not found"}), 404
        
        pdf_buffer = generate_receipt_pdf(booking)
        return send_file(
            pdf_buffer,
            mimetype='application/pdf',
            as_attachment=True,
            download_name=f"receipt_{booking.get('booking_ref')}.pdf"
        )
    except Exception as e:
        print(f"Receipt error: {str(e)}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/booking/<int:booking_id>/cancel', methods=['POST'])
def cancel_booking_endpoint(booking_id):
    try:
        booking = get_booking(booking_id)
        if not booking:
            return jsonify({"error": "Booking not found"}), 404
        
        cancel_booking(booking_id)
        return jsonify({"status": "success", "message": "Booking cancelled"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({"status": "ok"})

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    debug = os.getenv('FLASK_ENV', 'development') == 'development'
    app.run(debug=debug, port=port, host='0.0.0.0')
