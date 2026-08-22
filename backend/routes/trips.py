from flask import Blueprint, jsonify, request
from database import get_db_connection

trips_bp = Blueprint('trips_bp', __name__)

@trips_bp.route('/create', methods=['POST'])
def create_trip():
    return jsonify({"message": "Trips route ready for Raw SQL!"})