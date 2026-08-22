# GlobeTrotter

**Plan less. Travel more.**  
GlobeTrotter is a personalized travel planning application designed to simplify the process of planning and managing multi-city trips, with a special focus on Incredible India.

Created as a Hackathon Project.

![GlobeTrotter](frontend/public/assets/hero-bg.jpg)

## The Problem
Planning a trip involving multiple cities can become complicated. Travelers typically have to juggle destinations, travel dates, daily activities, budgets, and schedules across spreadsheets, notes apps, and booking sites. 

## Our Solution
GlobeTrotter provides users with a single, unified platform to:
- Create multi-city trips easily
- Add multiple destinations and stops
- Schedule day-by-day activities
- Estimate and visualize expenses with a budget breakdown (INR)
- Discover curated Indian destinations (e.g. Golden Triangle, Kerala Backwaters)
- Share travel itineraries with friends and family

## Our Approach
Our primary focus was to build a clean, highly functional, and modular application within the hackathon time constraints. We took a user-centric approach:
1. **Design First:** We started with UI/UX mockups focusing on readability and simplicity, ensuring that users wouldn't feel overwhelmed when planning complex itineraries.
2. **Modular Architecture:** We decoupled the frontend and backend. The React frontend is completely component-driven (Cards, Modals, Badges) making it highly reusable, while the Flask backend uses modular routing (Blueprints) and strict payload validators.
3. **Data Localization:** We localized the user experience to an Indian context by adopting the Rupee for budgeting and showcasing curated Indian travel circuits to immediately inspire the user upon logging in.

## System Workflow & Architecture

```mermaid
graph TD
    %% User Flow
    User([Traveler]) -->|Logs in / Signs up| Frontend
    
    %% Frontend Components
    subgraph Frontend [React 19 + Vite]
        Auth[Auth Module]
        Dash[Dashboard]
        Builder[Itinerary Builder]
        Share[Public Share Page]
    end
    
    %% Internal Routing
    Frontend --> Auth
    Auth --> Dash
    Dash -->|Creates Trip| Builder
    Builder -->|Generates Link| Share
    
    %% API Calls
    Dash <-->|REST API| Backend
    Builder <-->|REST API| Backend
    Share <-->|Read-only API| Backend

    %% Backend Architecture
    subgraph Backend [Python Flask Backend]
        API[API Router / Blueprints]
        Valid[Data Validators]
        DB[(SQLite Database)]
    end
    
    %% Backend Flow
    API --> Valid
    Valid --> DB
```

## Features
* **Interactive Dashboard:** View upcoming trips, active travel days, and discover top recommended destinations.
* **Smart Itinerary Builder:** Add cities, organize dates, and schedule daily activities seamlessly.
* **Budget Tracking:** Track category-wise expenses (Accommodation, Transport, Food, Sightseeing) with a real-time progress bar and total cost estimations.
* **Public Sharing:** Generate a shareable link so your friends and family can view your beautiful itinerary.
* **Responsive Design:** Clean, modern, and accessible UI built with Tailwind CSS.

## Tech Stack
**Frontend:**
* React 19
* TypeScript
* Vite 8
* Tailwind CSS 4
* Lucide React Icons

**Backend:**
* Python Flask
* SQLite (Raw SQL)
* Flask-CORS

## Team
Our team collaborated seamlessly across different domains to bring GlobeTrotter to life:

* **[Akshat Bhatt]** – **Full Stack Development**
  * Architected the core system, integrated the frontend with the backend, and managed the database schema.
* **Nisarg Patel B** – **Frontend Development**
  * Built the interactive React UI, implemented Tailwind styling, and developed the complex Itinerary Builder components.
* **Nisarg Patel** – **Backend Development**
  * Created the Flask REST API, implemented routing blueprints, and developed robust data validation for trips and activities.
* **Khushi** – **UI/UX Design & Media**
  * Designed the application logo, crafted the user experience flow, and produced the project's video presentation.

## Getting Started

### Prerequisites
- Node.js (v18+)
- Python (3.8+)

### 1. Start the Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
*The backend will run on http://localhost:5000*

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
*The frontend will run on http://localhost:5173*

## License
This project was built for a hackathon. All rights reserved by the team.
