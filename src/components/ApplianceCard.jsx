import React from 'react';
import { Link } from 'react-router-dom';

export default function ApplianceCard({ appliance }) {
  const calculatedKWh = ((appliance.powerRating * appliance.hoursUsed) / 1000).toFixed(2);

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyBetween: 'space-between', minHeight: '180px', margin: 0 }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.15rem' }}>{appliance.name}</h3>
          <span style={{ fontSize: '0.75rem', background: 'var(--bg-app)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 500 }}>
            {appliance.category}
          </span>
        </div>
        <p style={{ margin: '0.5rem 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Load Metrics: <strong>{appliance.powerRating}W</strong> for <strong>{appliance.hoursUsed}h/day</strong>
        </p>
      </div>
      <div style={{ marginTop: 'auto', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ color: 'var(--success)', fontWeight: '700', fontSize: '1.1rem' }}>{calculatedKWh} kWh</span>
        <Link to={`/dashboard/appliance/${appliance.id}`} className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
          Inspect
        </Link>
      </div>
    </div>
  );
}