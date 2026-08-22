import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ItineraryBuilder from "./pages/ItineraryBuilder";
import Profile from "./pages/Profile";
import AppShell from "./components/layout/AppShell";
import { getUser } from "./utils/auth";
import "./index.css";

/** Wraps a page in AppShell only when the user is authenticated */
const ProtectedRoute: React.FC<{ element: React.ReactElement }> = ({ element }) => {
  const user = getUser();
  if (!user) return <Navigate to="/" replace />;
  return <AppShell>{element}</AppShell>;
};

const App: React.FC = () => (
  <Router>
    <Routes>
      {/* Public — full-screen login (no sidebar) */}
      <Route path="/" element={<Login />} />

      {/* Protected — wrapped in AppShell (sidebar + header + footer) */}
      <Route path="/dashboard" element={<ProtectedRoute element={<Dashboard />} />} />
      <Route path="/builder"   element={<ProtectedRoute element={<ItineraryBuilder />} />} />
      <Route path="/profile"   element={<ProtectedRoute element={<Profile />} />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </Router>
);

export default App;
