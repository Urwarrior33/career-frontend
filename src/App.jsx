/**
 * Main App Component
 * 
 * Sets up routing for the application.
 * Routes:
 * - /login - Login/Register page
 * - /profile - Profile creation form
 * - /career - Career recommendation display
 * - /dashboard - Main dashboard with roadmap and progress
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Career from './pages/Career';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/career" element={<Career />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
