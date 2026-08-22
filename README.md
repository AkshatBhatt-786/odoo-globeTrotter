# 🌍 GlobeTrotter

Welcome to the GlobeTrotter repository! This document explains our project architecture so the entire team can build, run, and collaborate without any conflicts during the hackathon.

## 🚀 Tech Stack
* **Frontend:** React + TypeScript + Vite + Tailwind CSS v4
* **Backend:** Flask (Python) + Raw SQLite3 Queries (No ORM)

---

## 📁 Project Architecture

The repository is split into two completely isolated folders. **Do not put frontend code in the backend, and vice versa.**

### 1. The Backend (`/backend`)
This is our Flask API. It runs on `http://127.0.0.1:5000`.

* `app.py`: The main server file. It registers our API routes (`/api/v1/...`).
* `database.py`: Contains our raw SQLite3 connection and the `init_db()` function which builds our tables (Users, Trips, Stops, Activities).
* `routes/`: This is where our API endpoints live.
  * `auth.py`: Handles `/api/v1/auth/login` and `/register`.
  * `trips.py`: Handles everything related to creating trips, adding stops, and fetching the itinerary.

### 2. The Frontend (`/frontend`)
This is our React application. It runs on `http://localhost:5173`.

* `src/api/client.ts`: The global Axios client. Use `apiClient.post(...)` or `apiClient.get(...)` to talk to the backend. It automatically points to `http://127.0.0.1:5000/api/v1/`.
* `src/pages/`: The main screens of our application.
  * `Login.tsx`: The Auth screen.
  * `Dashboard.tsx`: Where users see their created trips.
  * `ItineraryBuilder.tsx`: The UI for adding cities and activities to a trip.
* `src/App.tsx`: Our React Router. It controls the navigation bar and which page is currently visible.
* `src/index.css`: Where our Tailwind v4 theme is configured (Custom Purple/White professional theme).

---

## 💻 How to Run the Project Locally

You need **two** terminal windows open to run this app (one for the backend, one for the frontend).

### Terminal 1: Start the Backend
```bash
cd backend

# Create and activate virtual environment (Windows)
python -m venv venv
venv\Scripts\activate

# Install dependencies and start server
pip install -r requirements.txt
python app.py
```

### Terminal 2: Start the Frontend
```bash
cd frontend

# Install dependencies and start Vite dev server
npm install
npm run dev
```

---

## 🤝 Collaboration & Git Rules (IMPORTANT)
To ensure we don't get merge conflicts during the hackathon, please follow this rule:
1. **Never code directly on the `main` branch.**
2. When starting a task, create a branch: `git checkout -b feature/your-feature-name` (e.g., `feature/login-ui`).
3. Push your branch to GitHub and click "Merge Pull Request".
4. Before starting your next feature, ALWAYS run:
   ```bash
   git checkout main
   git pull origin main
   ```
