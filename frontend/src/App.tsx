import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
} from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ItineraryBuilder from "./pages/ItineraryBuilder";

import "./index.css";

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        {/* Modern Purple & White Navbar */}
        <nav className="bg-white shadow-sm border-b border-primary-100 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              {/* Logo Area */}
              <div className="flex items-center">
                <div className="flex-shrink-0 flex items-center cursor-pointer">
                  <span className="text-2xl font-extrabold text-primary-600 tracking-tight">
                    Globe
                  </span>
                  <span className="text-2xl font-extrabold text-slate-800 tracking-tight">
                    Trotter
                  </span>
                </div>
              </div>

              {/* Desktop Menu */}
              <div className="flex items-center space-x-8">
                <Link
                  to="/"
                  className="text-sm font-semibold text-slate-500 hover:text-primary-600 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/dashboard"
                  className="text-sm font-semibold text-slate-500 hover:text-primary-600 transition-colors"
                >
                  Dashboard
                </Link>
                <Link
                  to="/builder"
                  className="inline-flex items-center justify-center px-5 py-2.5 border border-transparent text-sm font-semibold rounded-lg text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all shadow-sm hover:shadow"
                >
                  Plan a Trip
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/builder" element={<ItineraryBuilder />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
