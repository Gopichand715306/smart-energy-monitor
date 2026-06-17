import React, { useState, useEffect } from 'react';
import { getEnergyData } from '../services/energyService';
import ApplianceList from './ApplianceList';
import ApplianceForm from './ApplianceForm';
import EnergyChart from './EnergyChart';
import { useEnergy } from '../context/EnergyContext';

export default function DashboardContainer() {
  const [appliances, setAppliances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { setTotalAppliancesCount } = useEnergy();

  useEffect(() => {
    const controller = new AbortController();

    async function initializeSystemLogs() {
      try {
        setLoading(true);
        const cached = localStorage.getItem('storedAppliances');
        if (cached) {
          const parsed = JSON.parse(cached);
          setAppliances(parsed);
          setTotalAppliancesCount(parsed.length);
          setLoading(false);
        } else {
          const apiData = await getEnergyData(controller.signal);
          setAppliances(apiData);
          setTotalAppliancesCount(apiData.length);
          localStorage.setItem('storedAppliances', JSON.stringify(apiData));
          setLoading(false);
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Failed to securely link local appliances diagnostic arrays.');
          setLoading(false);
        }
      }
    }

    initializeSystemLogs();
    return () => controller.abort();
  }, [setTotalAppliancesCount]);

  const handleAddAppliance = (newItem) => {
    const updated = [...appliances, newItem];
    setAppliances(updated);
    setTotalAppliancesCount(updated.length);
    localStorage.setItem('storedAppliances', JSON.stringify(updated));
  };

  // Derived State Matrix Calculations (Computed directly on execution pass)
  const totalConsumptionKWh = appliances.reduce((sum, item) => sum + ((item.powerRating * item.hoursUsed) / 1000), 0);
  const averageLoad = appliances.length > 0 ? (totalConsumptionKWh / appliances.length) : 0;
  const highestStrainItem = appliances.reduce((max, current) => {
    const currentWeight = current.powerRating * current.hoursUsed;
    const maxWeight = max ? max.powerRating * max.hoursUsed : 0;
    return currentWeight > maxWeight ? current : max;
  }, null);

  return (
    <div>
      {/* Real-time Dynamic Processing Headers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
        <div className="card" style={{ borderTop: '4px solid var(--primary)' }}>
          <small style={{ color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Daily Aggregations</small>
          <h2 style={{ margin: '0.5rem 0 0 0', fontSize: '2rem' }}>{totalConsumptionKWh.toFixed(2)} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>kWh</span></h2>
        </div>
        <div className="card" style={{ borderTop: '4px solid var(--success)' }}>
          <small style={{ color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Average Node Weight</small>
          <h2 style={{ margin: '0.5rem 0 0 0', fontSize: '2rem' }}>{averageLoad.toFixed(2)} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>kWh</span></h2>
        </div>
        <div className="card" style={{ borderTop: '4px solid var(--accent)' }}>
          <small style={{ color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Peak Power Source</small>
          <h2 style={{ margin: '0.5rem 0 0 0', fontSize: '1.5rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {highestStrainItem ? highestStrainItem.name : 'None'}
          </h2>
        </div>
      </div>

      <div className="grid-2">
        <div>
          <h4 style={{ margin: '0 0 1rem 0' }}>Connected Infrastructure Monitoring</h4>
          {loading ? (
            <div className="appliance-grid">
              <div className="skeleton-card"></div>
              <div className="skeleton-card"></div>
            </div>
          ) : error ? (
            <div className="card error-msg">{error}</div>
          ) : (
            <ApplianceList appliances={appliances} />
          )}
        </div>
        <ApplianceForm onAddAppliance={handleAddAppliance} />
      </div>

      {!loading && appliances.length > 0 && <EnergyChart data={appliances} />}
    </div>
  );
}