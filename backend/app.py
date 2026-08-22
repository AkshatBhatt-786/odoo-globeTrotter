from flask import Flask
from flask_cors import CORS
from database import init_db

# importing our modular route blueprints
from routes.auth import auth_bp
from routes.trips import trips_bp
from routes.sharing import sharing_bp

# * 1. INITIALIZE FLASK APP
app = Flask(__name__)

# enabling CORS so the React frontend can talk to this API
CORS(app)

# initializing the raw SQL database when the server boots up
init_db()

# * 2. REGISTER BLUEPRINTS (v1 API versioning)
app.register_blueprint(auth_bp,    url_prefix='/api/v1/auth')
app.register_blueprint(trips_bp,   url_prefix='/api/v1/trips')
app.register_blueprint(sharing_bp, url_prefix='/api/v1/share')

# * 3. START SERVER
if __name__ == '__main__':
    app.run(debug=True, port=5000)