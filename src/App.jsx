import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useEnergy } from './context/EnergyContext';
import ErrorBoundary from './ErrorBoundary';
import ProtectedRoute from './routes/ProtectedRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Feedback from './pages/Feedback';
import ApplianceContainer from './components/ApplianceContainer';
import DailyReport from './pages/DailyReport';
import MonthlyReport from './pages/MonthlyReport';

const Reports = lazy(() => import('./pages/Reports'));

// Internal helper to handle cleaner look navigation items highlights
function NavLinkHelper({ to, children }) {
  const location = useLocation();
  const isActive = location.pathname.startsWith(to);
  return <Link to={to} className={isActive ? 'active' : ''}>{children}</Link>;
}

export default function App() {
  const { theme, toggleTheme, user, logoutUser, totalAppliancesCount } = useEnergy();

  return (
    <Router>
      <ErrorBoundary>
        <div className="app-container">
          <nav className={`navbar ${theme === 'dark' ? 'dark-nav' : ''}`}>
            <div className="nav-brand">
              <span>⚡ EnergyMonitor Pro</span>
              {user && <span className="badge">Tracking {totalAppliancesCount} Units</span>}
            </div>
            <div className="nav-links">
              <Link to="/">Overview</Link>
              {user ? (
                <>
                  <NavLinkHelper to="/dashboard">Console</NavLinkHelper>
                  <NavLinkHelper to="/reports">Analytics</NavLinkHelper>
                  <NavLinkHelper to="/feedback">Feedback</NavLinkHelper>
                  <button onClick={logoutUser} className="theme-btn" style={{ backgroundColor: '#b91c1c' }}>Disconnect</button>
                </>
              ) : (
                <Link to="/login">Sign In</Link>
              )}
              <button onClick={toggleTheme} className="theme-btn">
                {theme === 'light' ? '🌙 Dark UI' : '☀️ Light UI'}
              </button>
            </div>
          </nav>

          <main className="container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/dashboard/appliance/:id" element={<ProtectedRoute><ApplianceContainer /></ProtectedRoute>} />
              
              <Route path="/reports" element={
                <ProtectedRoute>
                  <Suspense fallback={<div className="card">Loading Analytics Modules...</div>}>
                    <Reports />
                  </Suspense>
                </ProtectedRoute>
              }>
                <Route index element={<DailyReport />} />
                <Route path="daily" element={<DailyReport />} />
                <Route path="monthly" element={<MonthlyReport />} />
              </Route>

              <Route path="/feedback" element={<ProtectedRoute><Feedback /></ProtectedRoute>} />
            </Routes>
          </main>
        </div>
      </ErrorBoundary>
    </Router>
  );
}