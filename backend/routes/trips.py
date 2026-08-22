from flask import Blueprint, jsonify, request
from database import get_db_connection
from models.validators import validate_trip_payload, validate_stop_payload, validate_activity_payload

trips_bp = Blueprint('trips_bp', __name__)


# * 1. CREATE A NEW TRIP (User initiates a new travel plan)
@trips_bp.route('/create', methods=['POST'])
def create_trip():
    data = request.get_json()

    # Validate using the centralized validator
    is_valid, error_msg = validate_trip_payload(data)
    if not is_valid:
        return jsonify({'error': error_msg}), 400

    conn = get_db_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
            '''INSERT INTO trips (user_id, trip_name, description, start_date, end_date)
               VALUES (?, ?, ?, ?, ?)''',
            (data['user_id'], data['trip_name'].strip(), data.get('description', ''),
             data['start_date'], data['end_date'])
        )
        conn.commit()
        return jsonify({'message': 'Trip created successfully!', 'trip_id': cursor.lastrowid}), 201
    finally:
        conn.close()


# * 2. GET ALL TRIPS FOR A USER (Dashboard view)
@trips_bp.route('/user/<int:user_id>', methods=['GET'])
def get_user_trips(user_id):
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM trips WHERE user_id = ? ORDER BY start_date ASC", (user_id,))
    trips = [dict(row) for row in cursor.fetchall()]
    conn.close()

    return jsonify({'trips': trips}), 200


# * 3. ADD A CITY/STOP (Assign a destination to a trip)
@trips_bp.route('/<int:trip_id>/stops', methods=['POST'])
def add_stop(trip_id):
    data = request.get_json()

    is_valid, error_msg = validate_stop_payload(data)
    if not is_valid:
        return jsonify({'error': error_msg}), 400

    conn = get_db_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
            '''INSERT INTO stops (trip_id, city_name, arrival_date, departure_date, display_order)
               VALUES (?, ?, ?, ?, ?)''',
            (trip_id, data['city_name'].strip(), data['arrival_date'],
             data['departure_date'], data.get('display_order', 1))
        )
        conn.commit()
        return jsonify({'message': 'Stop added successfully!', 'stop_id': cursor.lastrowid}), 201
    finally:
        conn.close()


# * 4. ADD AN ACTIVITY (Assign things to do at a specific stop)
@trips_bp.route('/stops/<int:stop_id>/activities', methods=['POST'])
def add_activity(stop_id):
    data = request.get_json()

    is_valid, error_msg = validate_activity_payload(data)
    if not is_valid:
        return jsonify({'error': error_msg}), 400

    conn = get_db_connection()
    cursor = conn.cursor()

    try:
        cursor.execute(
            '''INSERT INTO activities (stop_id, activity_name, category, estimated_cost, scheduled_time)
               VALUES (?, ?, ?, ?, ?)''',
            (stop_id, data['activity_name'].strip(), data.get('category', 'General'),
             float(data.get('estimated_cost', 0.0)), data.get('scheduled_time', ''))
        )
        conn.commit()
        return jsonify({'message': 'Activity added successfully!', 'activity_id': cursor.lastrowid}), 201
    finally:
        conn.close()


# * 5. GET FULL ITINERARY (Fetch the complete trip timeline)
@trips_bp.route('/<int:trip_id>/itinerary', methods=['GET'])
def get_itinerary(trip_id):
    conn = get_db_connection()
    cursor = conn.cursor()

    # Fetch trip
    cursor.execute("SELECT * FROM trips WHERE id = ?", (trip_id,))
    trip_row = cursor.fetchone()

    if not trip_row:
        conn.close()
        return jsonify({'error': 'Trip not found'}), 404

    trip = dict(trip_row)

    # Fetch stops ordered
    cursor.execute(
        "SELECT * FROM stops WHERE trip_id = ? ORDER BY display_order ASC",
        (trip_id,)
    )
    stops = [dict(row) for row in cursor.fetchall()]

    # Fetch activities for each stop
    for stop in stops:
        cursor.execute(
            "SELECT * FROM activities WHERE stop_id = ? ORDER BY scheduled_time ASC",
            (stop['id'],)
        )
        stop['activities'] = [dict(row) for row in cursor.fetchall()]

    trip['stops'] = stops
    conn.close()

    return jsonify({'itinerary': trip}), 200