from flask import Blueprint, jsonify, request
from database import get_db_connection

auth_bp = Blueprint('auth_bp', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    return jsonify({"message": "Auth route ready for Raw SQL!"})