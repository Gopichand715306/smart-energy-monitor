import React, { useState, useEffect } from 'react';

export default function DailyReport() {
  const [totalKWh, setTotalKWh] = useState(0);

  useEffect(() => {
    const list = JSON.parse(localStorage.getItem('storedAppliances') || '[]');
    setTotalKWh(list.reduce((acc, item) => acc + ((item.powerRating * item.hoursUsed) / 1000), 0));
  }, []);

  return (
    <div className="card" style={{ borderLeft: '4px solid var(--primary)' }}>
      <h4 style={{ margin: '0 0 0.5rem 0' }}>Continuous Real-Time Load Inventory</h4>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Integrated system telemetry summation over a single operational tracking iteration window:</p>
      <h2 style={{ color: 'var(--primary)', fontSize: '2.5rem', margin: '1rem 0' }}>{totalKWh.toFixed(2)} kWh <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ Day</span></h2>
    </div>
  );
}