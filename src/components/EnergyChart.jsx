import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function EnergyChart({ data }) {
  const processedDataset = data.map(item => ({
    name: item.name,
    kWh: Number(((item.powerRating * item.hoursUsed) / 1000).toFixed(2))
  }));

  const COLOR_PALETTE = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  return (
    <div className="card" style={{ marginTop: '2rem' }}>
      <h3 style={{ margin: '0 0 1.5rem 0' }}>Infrastructure Performance Analytics</h3>
      <div className="grid-2">
        <div>
          <h5 style={{ margin: '0 0 1rem 0', color: 'var(--text-muted)' }}>Load Balance Metrics (kWh/Day)</h5>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={processedDataset}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="name" stroke="var(--text-muted)" tick={{ fontSize: 11 }} />
                <YAxis stroke="var(--text-muted)" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }} />
                <Bar dataKey="kWh" fill="var(--primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div>
          <h5 style={{ margin: '0 0 1rem 0', color: 'var(--text-muted)' }}>Relative Energy Distribution Share</h5>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={processedDataset} dataKey="kWh" cx="50%" cy="50%" outerRadius={75} label={({ name }) => name}>
                  {processedDataset.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLOR_PALETTE[index % COLOR_PALETTE.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}