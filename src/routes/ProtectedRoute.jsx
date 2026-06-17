import React from 'react';
import { Navigate } from 'react-router-dom';
import { useEnergy } from '../context/EnergyContext';

export default function ProtectedRoute({ children }) {
  const { user } = useEnergy();
  return user ? children : <Navigate to="/login" replace />;
}