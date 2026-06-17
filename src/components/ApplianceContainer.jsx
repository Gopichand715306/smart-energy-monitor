import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getApplianceData } from '../services/energyService';

export default function ApplianceContainer() {
  const { id } = useParams();
  const [device, setDevice] = useState(null);
  const [status, setStatus] = useState({ loading: true, error: '' });

  useEffect(() => {
    const controller = new AbortController();
    
    async function acquireSpecifications() {
      try {
        const cacheRead = localStorage.getItem('storedAppliances');
        if (cacheRead) {
          const matched = JSON.parse(cacheRead).find(item => item.id === id);
          if (matched) {
            setDevice(matched);
            setStatus({ loading: false, error: '' });
            return;
          }
        }
        const data = await getApplianceData(id, controller.signal);
        if (data) setDevice(data);
        else setStatus({ loading: false, error: 'Asset specification context not found.' });
      } catch (err) {
        if (err.name !== 'AbortError') {
          setStatus({ loading: false, error: 'Failed to accurately decode registry index records.' });
        }
      }
    }

    acquireSpecifications();
    return () => controller.abort();
  }, [id]);

  if (status.loading) return <div className="card">Syncing asset data channels...</div>;
  if (status.error) return <div className="card error-msg">{status.error}</div>;

  return (
    <div className="card" style={{ maxWidth: '700px', margin: '0 auto' }}>
      <Link to="/dashboard" style={{ textDecoration: 'none', color: 'var(--primary)', fontWeight: 600 }}>&larr; Return to Workspace</Link>
      <h2 style={{ marginTop: '1rem' }}>Telemetry Specifications: {device.name}</h2>
      <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '1rem 0' }} />
      <div style={{ display: 'grid', gap: '1rem', padding: '0.5rem 0' }}>
        <p><strong>Registry Tracking ID:</strong> <code style={{ background: 'var(--bg-app)', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>{device.id}</code></p>
        <p><strong>Assigned Spatial Zone:</strong> {device.category}</p>
        <p><strong>Baseline Power Draw Rating:</strong> {device.powerRating} Watts</p>
        <p><strong>Active Processing Runtime:</strong> {device.hoursUsed} Hours/Day</p>
        <p><strong>Calculated Net Footprint:</strong> <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>{((device.powerRating * device.hoursUsed) / 1000).toFixed(2)} kWh</span></p>
      </div>
    </div>
  );
}