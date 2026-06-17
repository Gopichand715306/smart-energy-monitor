import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEnergy } from '../context/EnergyContext';

export default function Login() {
  const [isLoginTab, setIsLoginTab] = useState(true); // Toggles between Login and SignUp
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const { loginUser } = useEnergy();
  const navigate = useNavigate();

  // Helper to grab fresh user list from local storage
  const getRegisteredUsers = () => {
    return JSON.parse(localStorage.getItem('registeredUsers') || '[]');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Basic Validation
    if (!username.trim() || !password) {
      setError('All fields are required.');
      return;
    }

    const users = getRegisteredUsers();

    if (isLoginTab) {
      // --- LOGIN LOGIC ---
      const foundUser = users.find(
        (u) => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password
      );

      if (foundUser) {
        loginUser(foundUser.username);
        navigate('/dashboard');
      } else {
        setError('Invalid username or password. (Try admin / password123)');
      }
    } else {
      // --- SIGN UP LOGIC ---
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters long.');
        return;
      }

      const userExists = users.some((u) => u.username.toLowerCase() === username.trim().toLowerCase());
      if (userExists) {
        setError('Username is already taken.');
        return;
      }

      // Save new user account
      const updatedUsers = [...users, { username: username.trim(), password }];
      localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
      
      setSuccess('Account created successfully! You can now log in.');
      setIsLoginTab(true); // Flip back to login view
      setPassword('');
      setConfirmPassword('');
    }
  };

  return (
    <div className="card" style={{ maxWidth: '400px', margin: '4rem auto', padding: '2rem' }}>
      {/* Tab Switcher inside Form */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
        <button 
          type="button"
          onClick={() => { setIsLoginTab(true); setError(''); setSuccess(''); }}
          style={{
            flex: 1, padding: '0.5rem', background: 'none', border: 'none',
            borderBottom: isLoginTab ? '2px solid var(--primary)' : '2px solid transparent',
            color: isLoginTab ? 'var(--primary)' : 'var(--text-muted)',
            fontWeight: 'bold', cursor: 'pointer'
          }}
        >
          Sign In
        </button>
        <button 
          type="button"
          onClick={() => { setIsLoginTab(false); setError(''); setSuccess(''); }}
          style={{
            flex: 1, padding: '0.5rem', background: 'none', border: 'none',
            borderBottom: !isLoginTab ? '2px solid var(--primary)' : '2px solid transparent',
            color: !isLoginTab ? 'var(--primary)' : 'var(--text-muted)',
            fontWeight: 'bold', cursor: 'pointer'
          }}
        >
          Register
        </button>
      </div>

      <h3 style={{ marginTop: 0, marginBottom: '1rem', textAlign: 'center' }}>
        {isLoginTab ? 'Welcome Back' : 'Create Operator Account'}
      </h3>

      <form onSubmit={handleSubmit}>
        {error && <div className="error-msg" style={{ marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
        {success && <div style={{ color: 'var(--success)', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center', fontWeight: '500' }}>{success}</div>}

        <div className="form-group">
          <label>Username</label>
          <input 
            type="text" 
            className="form-control" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            placeholder="e.g., admin" 
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input 
            type="password" 
            className="form-control" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="••••••••" 
          />
        </div>

        {!isLoginTab && (
          <div className="form-group">
            <label>Confirm Password</label>
            <input 
              type="password" 
              className="form-control" 
              value={confirmPassword} 
              onChange={(e) => setConfirmPassword(e.target.value)} 
              placeholder="••••••••" 
            />
          </div>
        )}

        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
          {isLoginTab ? 'Sign In' : 'Register Account'}
        </button>
      </form>
      
      {isLoginTab && (
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '1.5rem', marginBtm: 0 }}>
          Default Demo: <strong>admin</strong> / <strong>password123</strong>
        </p>
      )}
    </div>
  );
}