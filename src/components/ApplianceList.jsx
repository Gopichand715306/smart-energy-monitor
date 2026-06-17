import React from 'react';
import ApplianceCard from './ApplianceCard';

export default function ApplianceList({ appliances }) {
  if (appliances.length === 0) return <div className="card">No electrical monitoring clusters assigned.</div>;
  return (
    <div className="appliance-grid">
      {appliances.map(item => <ApplianceCard key={item.id} appliance={item} />)}
    </div>
  );
}