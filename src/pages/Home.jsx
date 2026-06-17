import React from 'react';
import { Link } from 'react-router-dom';
import { useEnergy } from '../context/EnergyContext';

export default function Home() {
  const { user } = useEnergy();

  return (
    <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem', marginTop: '2rem' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.05em', marginBottom: '1rem' }}>
        Smart Energy Consumption Monitoring System
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', maxWidth: '650px', margin: '0 auto 2rem auto', lineHeight: '1.6' }}>
        An academic computing dashboard engineered to audit active household appliances, visualize spatial operational load matrices, and generate projection trends.
      </p>
      <div>
        {user ? (
          <Link to="/dashboard" className="btn btn-primary">Launch Diagnostics Console</Link>
        ) : (
          <Link to="/login" className="btn btn-primary" style={{ fontSize: '1.05rem', padding: '0.75rem 2rem' }}>Initialize Terminal Guard &rarr;</Link>
        )}
      </div>
    </div>
  );
}