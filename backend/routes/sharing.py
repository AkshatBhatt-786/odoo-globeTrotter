from flask import Blueprint, jsonify
from database import get_db_connection

sharing_bp = Blueprint('sharing_bp', __name__)


# * GET PUBLIC ITINERARY (Read-only shareable view of a trip)
@sharing_bp.route('/<int:trip_id>', methods=['GET'])
def get_public_itinerary(trip_id):
    """
    Returns a read-only JSON representation of a trip for public sharing.
    Anyone with the trip_id can access this endpoint — no auth required.
    """
    conn = get_db_connection()
    cursor = conn.cursor()

    # Fetch trip details
    cursor.execute("SELECT id, trip_name, description, start_date, end_date FROM trips WHERE id = ?", (trip_id,))
    trip_row = cursor.fetchone()

    if not trip_row:
        conn.close()
        return jsonify({'error': 'Trip not found or has not been shared.'}), 404

    trip = dict(trip_row)

    # Fetch all stops ordered by display_order
    cursor.execute(
        "SELECT id, city_name, arrival_date, departure_date, display_order FROM stops WHERE trip_id = ? ORDER BY display_order ASC",
        (trip_id,)
    )
    stops = [dict(row) for row in cursor.fetchall()]

    # Fetch activities for each stop
    for stop in stops:
        cursor.execute(
            "SELECT activity_name, category, estimated_cost, scheduled_time FROM activities WHERE stop_id = ? ORDER BY scheduled_time ASC",
            (stop['id'],)
        )
        stop['activities'] = [dict(row) for row in cursor.fetchall()]

    trip['stops'] = stops
    conn.close()

    return jsonify({
        'shared_trip': trip,
        'message': 'This is a read-only shared itinerary.'
    }), 200
