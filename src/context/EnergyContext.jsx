import React, { createContext, useState, useContext, useEffect } from 'react';

const EnergyContext = createContext();

export function EnergyProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('userTheme') || 'light');
  const [user, setUser] = useState(() => localStorage.getItem('username') || null);
  const [totalAppliancesCount, setTotalAppliancesCount] = useState(0);

  // Initialize a mock users database in localStorage if it doesn't exist
  useEffect(() => {
    if (!localStorage.getItem('registeredUsers')) {
      const defaultUsers = [{ username: 'admin', password: 'password123' }];
      localStorage.setItem('registeredUsers', JSON.stringify(defaultUsers));
    }
  }, []);

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem('userTheme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  
  const loginUser = (username) => {
    setUser(username);
    localStorage.setItem('username', username);
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem('username');
    localStorage.removeItem('storedAppliances'); // Clears dashboard on logout
  };

  return (
    <EnergyContext.Provider value={{
      theme, toggleTheme, user, loginUser, logoutUser, totalAppliancesCount, setTotalAppliancesCount
    }}>
      {children}
    </EnergyContext.Provider>
  );
}

export function useEnergy() {
  return useContext(EnergyContext);
}