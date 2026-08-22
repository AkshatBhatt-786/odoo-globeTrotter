import sqlite3
from flask import Blueprint, jsonify, request
from database import get_db_connection

trips_bp = Blueprint('trips_bp', __name__)

# * 1. CREATE A NEW TRIP (User initiates a new travel plan)
@trips_bp.route('/create', methods=['POST'])
def create_trip():
    data = request.get_json()
    
    # validating the input data
    if not data or not data.get('user_id') or not data.get('trip_name'):
        return jsonify({'error': 'Missing required fields (user_id, trip_name)'}), 400

    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        # Executing RAW SQL to Insert
        cursor.execute(
            '''INSERT INTO trips (user_id, trip_name, description, start_date, end_date) 
               VALUES (?, ?, ?, ?, ?)''',
            (data['user_id'], data['trip_name'], data.get('description', ''), data['start_date'], data['end_date'])
        )
        conn.commit()
        return jsonify({'message': 'Trip created successfully!', 'trip_id': cursor.lastrowid}), 201
    finally:
        conn.close()

# * 2. GET ALL TRIPS (Dashboard view for a specific user)
@trips_bp.route('/user/<int:user_id>', methods=['GET'])
def get_user_trips(user_id):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Executing RAW SQL Select
    cursor.execute("SELECT * FROM trips WHERE user_id = ?", (user_id,))
    
    # converting sqlite3.Row objects to standard Python dictionaries
    trips = [dict(row) for row in cursor.fetchall()]
    conn.close()
    
    return jsonify({'trips': trips}), 200

# * 3. ADD A CITY/STOP (Assign a destination to a trip)
@trips_bp.route('/<int:trip_id>/stops', methods=['POST'])
def add_stop(trip_id):
    data = request.get_json()
    
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        # Executing RAW SQL to Insert
        cursor.execute(
            '''INSERT INTO stops (trip_id, city_name, arrival_date, departure_date, display_order) 
               VALUES (?, ?, ?, ?, ?)''',
            (trip_id, data['city_name'], data['arrival_date'], data['departure_date'], data.get('display_order', 1))
        )
        conn.commit()
        return jsonify({'message': 'Stop added successfully!', 'stop_id': cursor.lastrowid}), 201
    finally:
        conn.close()

# * 4. ADD AN ACTIVITY (Assign things to do at a specific stop)
@trips_bp.route('/stops/<int:stop_id>/activities', methods=['POST'])
def add_activity(stop_id):
    data = request.get_json()
    
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        # Executing RAW SQL to Insert
        cursor.execute(
            '''INSERT INTO activities (stop_id, activity_name, category, estimated_cost, scheduled_time) 
               VALUES (?, ?, ?, ?, ?)''',
            (stop_id, data['activity_name'], data.get('category', 'General'), data.get('estimated_cost', 0.0), data.get('scheduled_time', ''))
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
    
    # fetching the main trip details
    cursor.execute("SELECT * FROM trips WHERE id = ?", (trip_id,))
    trip_row = cursor.fetchone()
    
    # validating if trip exists
    if not trip_row:
        conn.close()
        return jsonify({'error': 'Trip not found'}), 404
        
    trip = dict(trip_row)
    
    # fetching all stops associated with this trip
    cursor.execute("SELECT * FROM stops WHERE trip_id = ? ORDER BY display_order ASC", (trip_id,))
    stops = [dict(row) for row in cursor.fetchall()]
    
    # fetching activities for each individual stop
    for stop in stops:
        cursor.execute("SELECT * FROM activities WHERE stop_id = ?", (stop['id'],))
        stop['activities'] = [dict(row) for row in cursor.fetchall()]
        
    # attaching the populated stops back to the main trip object
    trip['stops'] = stops
    conn.close()
    
    return jsonify({'itinerary': trip}), 200