import React, { useState, useEffect } from 'react';

export default function MonthlyReport() {
  const [monthlySum, setMonthlySum] = useState(0);

  useEffect(() => {
    const list = JSON.parse(localStorage.getItem('storedAppliances') || '[]');
    const daily = list.reduce((acc, item) => acc + ((item.powerRating * item.hoursUsed) / 1000), 0);
    setMonthlySum(daily * 30);
  }, []);

  return (
    <div className="card" style={{ borderLeft: '4px solid var(--success)' }}>
      <h4 style={{ margin: '0 0 0.5rem 0' }}>30-Day Extended Operational Horizon</h4>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Extrapolated load models assuming stable utility configurations across a billing period:</p>
      <h2 style={{ color: 'var(--success)', fontSize: '2.5rem', margin: '1rem 0' }}>{monthlySum.toFixed(2)} kWh <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ Month</span></h2>
      <div style={{ background: 'var(--bg-app)', padding: '1rem', borderRadius: '6px', fontSize: '0.9rem' }}>
        <strong>Projected Tier-1 Operational Utility Cost:</strong> ${(monthlySum * 0.12).toFixed(2)} <span style={{ color: 'var(--text-muted)' }}>(Assuming structural index baseline of $0.12/kWh)</span>
      </div>
    </div>
  );
}