import React, { useRef, useState } from 'react';

export default function FeedbackForm() {
  const nameRef = useRef();
  const suggestionRef = useRef();
  const [successMsg, setSuccessMsg] = useState('');

  const submitFeedback = (e) => {
    e.preventDefault();
    const parsedName = nameRef.current.value.trim();
    const parsedSuggestion = suggestionRef.current.value.trim();

    if (!parsedName || !parsedSuggestion) {
      alert('Operational logs require completion of all system fields.');
      return;
    }
    setSuccessMsg(`System log updated. Thank you, Operator ${parsedName}!`);
    nameRef.current.value = '';
    suggestionRef.current.value = '';
  };

  return (
    <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h3 style={{ margin: '0 0 1rem 0' }}>Operator Suggestions Form</h3>
      <form onSubmit={submitFeedback}>
        <div className="form-group">
          <label>Operator Signature / Name</label>
          <input type="text" ref={nameRef} className="form-control" placeholder="Operator Name" />
        </div>
        <div className="form-group">
          <label>System Optimization Insights</label>
          <textarea ref={suggestionRef} className="form-control" rows="5" placeholder="Detail hardware configuration abnormalities or layout feedback..."></textarea>
        </div>
        <button type="submit" className="btn btn-primary">Transmit Diagnostics</button>
      </form>
      {successMsg && <p style={{ color: 'var(--success)', fontWeight: 'bold', marginTop: '1rem' }}>{successMsg}</p>}
    </div>
  );
}