import sqlite3

# Helper function to connect to the database
def get_db_connection():
    conn = sqlite3.connect('globetrotter.db')
    # This allows us to access columns by name (e.g., row['email'])
    conn.row_factory = sqlite3.Row 
    return conn

# Function to run our raw SQL CREATE TABLE queries
def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()

    # It creates USERS table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            full_name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # It creates TRIPS table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS trips (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            trip_name TEXT NOT NULL,
            description TEXT,
            start_date DATE NOT NULL,
            end_date DATE NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    ''')

    # It creates STOPS table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS stops (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            trip_id INTEGER NOT NULL,
            city_name TEXT NOT NULL,
            arrival_date DATE NOT NULL,
            departure_date DATE NOT NULL,
            display_order INTEGER NOT NULL,
            FOREIGN KEY (trip_id) REFERENCES trips (id)
        )
    ''')

    # Create ACTIVITIES table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS activities (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            stop_id INTEGER NOT NULL,
            activity_name TEXT NOT NULL,
            category TEXT,
            estimated_cost REAL DEFAULT 0.0,
            scheduled_time TIMESTAMP,
            FOREIGN KEY (stop_id) REFERENCES stops (id)
        )
    ''')

    conn.commit()
    conn.close()
    print("Database and tables initialized successfully!")
