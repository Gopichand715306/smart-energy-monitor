import React from 'react';
import FeedbackForm from '../components/FeedbackForm';

export default function Feedback() {
  return (
    <div>
      <h2 style={{ margin: '0 0 0.5rem 0' }}>Interface Assessment Input</h2>
      <p style={{ color: 'var(--text-muted)', margin: '0 0 1.5rem 0' }}>Submit tracking optimization suggestions down to class evaluation frameworks.</p>
      <FeedbackForm />
    </div>
  );
}