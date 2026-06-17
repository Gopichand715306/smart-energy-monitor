import React from 'react';
import DashboardContainer from '../components/DashboardContainer';

export default function Dashboard() {
  return (
    <div>
      <h2 style={{ margin: '0 0 1.5rem 0', letterSpacing: '-0.025em' }}>Operational Status Workspace</h2>
      <DashboardContainer />
    </div>
  );
}