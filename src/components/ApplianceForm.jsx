import React, { useState } from 'react';

export default function ApplianceForm({ onAddAppliance }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Kitchen');
  const [power, setPower] = useState('');
  const [hours, setHours] = useState('');
  const [error, setError] = useState('');

  const submitForm = (e) => {
    e.preventDefault();
    if (!name.trim() || !power || !hours) {
      setError('Please populate all missing registration target fields.');
      return;
    }
    if (Number(power) <= 0 || Number(hours) <= 0 || Number(hours) > 24) {
      setError('Please input valid parameters (Power > 0W, Hours between 0 and 24).');
      return;
    }
    setError('');
    onAddAppliance({
      id: Date.now().toString(),
      name: name.trim(),
      category,
      powerRating: Number(power),
      hoursUsed: Number(hours)
    });
    setName('');
    setPower('');
    setHours('');
  };

  return (
    <div className="card">
      <h4 style={{ margin: '0 0 1.25rem 0' }}>Register Monitored Asset Node</h4>
      <form onSubmit={submitForm}>
        {error && <div className="error-msg" style={{ marginBottom: '1rem' }}>{error}</div>}
        <div className="form-group">
          <label>Device Operational Title</label>
          <input type="text" className="form-control" value={name} onChange={e => setName(e.target.value)} placeholder="e.g., Central Air Conditioner" />
        </div>
        <div className="form-group">
          <label>Zone Classification</label>
          <select className="form-control" value={category} onChange={e => setCategory(e.target.value)}>
            <option value="Kitchen">Kitchen Appliances</option>
            <option value="Living Room">Living Room Spaces</option>
            <option value="Laundry">Laundry Systems</option>
            <option value="Office">Office Infrastructure</option>
            <option value="Other">Miscellaneous Utilities</option>
          </select>
        </div>
        <div className="form-group">
          <label>Power Consumption Profile (Watts)</label>
          <input type="number" className="form-control" value={power} onChange={e => setPower(e.target.value)} placeholder="e.g., 1800" />
        </div>
        <div className="form-group">
          <label>Daily Usage Window (Hours)</label>
          <input type="number" step="0.5" className="form-control" value={hours} onChange={e => setHours(e.target.value)} placeholder="e.g., 5.5" />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Link Hardware Telemetry</button>
      </form>
    </div>
  );
}