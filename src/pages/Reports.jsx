import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

export default function Reports() {
  const segment = useLocation();

  return (
    <div>
      <h2 style={{ margin: '0 0 0.5rem 0' }}>Forecasting & Projections Core</h2>
      <p style={{ color: 'var(--text-muted)', margin: '0 0 1.5rem 0' }}>Statistical timeline extrapolations compiled from cached storage parameters.</p>
      
      <div className="tabs">
        <Link to="/reports/daily" className={`tab-link ${segment.pathname.includes('daily') || segment.pathname === '/reports' ? 'active' : ''}`}>
          24-Hour Active Cycle Ledger
        </Link>
        <Link to="/reports/monthly" className={`tab-link ${segment.pathname.includes('monthly') ? 'active' : ''}`}>
          30-Day Estimated Amortization
        </Link>
      </div>
      <Outlet />
    </div>
  );
}