from flask import Flask
from flask_cors import CORS
from database import init_db

# importing our modular route blueprints
from routes.auth import auth_bp
from routes.trips import trips_bp

# * 1. INITIALIZE FLASK APP (Setting up the core server)
app = Flask(__name__)

# enabling CORS so the React frontend can talk to this API
CORS(app)

# initializing the raw SQL database when the server boots up
init_db()

# * 2. REGISTER BLUEPRINTS (Applying v1 API versioning)
app.register_blueprint(auth_bp, url_prefix='/api/v1/auth')
app.register_blueprint(trips_bp, url_prefix='/api/v1/trips')

# * 3. START SERVER (Running the application)
if __name__ == '__main__':
    # running in debug mode for the hackathon
    app.run(debug=True, port=5000)