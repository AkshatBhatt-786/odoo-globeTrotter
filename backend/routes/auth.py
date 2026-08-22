import sqlite3
from flask import Blueprint, jsonify, request
from werkzeug.security import generate_password_hash, check_password_hash
from database import get_db_connection

auth_bp = Blueprint('auth_bp', __name__)

# * 1. REGISTER ENDPOINT (Guest user becomes Traveler)
@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    
    # validating the input data
    if not data or not data.get('email') or not data.get('password') or not data.get('full_name'):
        return jsonify({'error': 'Missing required fields (full_name, email, password)'}), 400

    full_name = data['full_name']
    email = data['email']
    password = data['password']
    
    # hashing the password before storing it in the database
    hashed_pw = generate_password_hash(password)
    
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        # Executing RAW SQL to Insert
        cursor.execute(
            "INSERT INTO users (full_name, email, password_hash) VALUES (?, ?, ?)",
            (full_name, email, hashed_pw)
        )
        conn.commit()
        new_user_id = cursor.lastrowid # Get the newly created User's ID
        
        # Return the user object directly to log them in automatically
        return jsonify({
            'message': 'User registered successfully!',
            'user': {
                'id': new_user_id,
                'full_name': full_name,
                'email': email
            }
        }), 201
        
    except sqlite3.IntegrityError:
        # The database throws this error because email must be UNIQUE
        return jsonify({'error': 'Email already exists'}), 409
    finally:
        conn.close()

# * 2. LOGIN ENDPOINT (Traveler / Admin logs in)

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    
    if not data or not data.get('email') or not data.get('password'):
        return jsonify({'error': 'Missing email or password'}), 400

    email = data['email']
    password = data['password']
    
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Executing RAW SQL Select
    cursor.execute("SELECT * FROM users WHERE email = ?", (email,))
    user = cursor.fetchone()
    conn.close()
    
    # Checking if user exists AND password matches the hash
    if user and check_password_hash(user['password_hash'], password):
        return jsonify({
            'message': 'Login successful!',
            'user': {
                'id': user['id'],
                'full_name': user['full_name'],
                'email': user['email']
            }
        }), 200
    else:
        return jsonify({'error': 'Invalid email or password'}), 401