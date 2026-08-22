from flask import Flask
from flask_cors import CORS
from database import init_db
from routes.auth import auth_bp
from routes.trips import trips_bp

app = Flask(__name__)
CORS(app)

# Initializing the raw SQL database when the app starts
init_db()

# Registering Blueprints
app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(trips_bp, url_prefix='/api/trips')

if __name__ == '__main__':
    app.run(debug=True, port=5000)