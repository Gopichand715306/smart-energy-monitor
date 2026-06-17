import React, { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(err, info) {
    console.error("ErrorBoundary caught runtime execution trace:", err, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '3rem', textAlign: 'center' }}>
          <div className="card" style={{ display: 'inline-block', maxWidth: '500px' }}>
            <h3 style={{ color: 'var(--danger)' }}>System Processing Interrupt Detected</h3>
            <p>Something went wrong. Please refresh the page.</p>
            <button className="btn btn-primary" onClick={() => window.location.reload()}>Reinitialize Context</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}