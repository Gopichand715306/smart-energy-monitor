import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import ApplianceCard from '../components/ApplianceCard';

describe('ApplianceCard Visual Integration Check', () => {
  test('Renders dynamic attributes accurately onto layouts', () => {
    const dummy = { id: '77', name: 'Toaster', category: 'Kitchen', powerRating: 1000, hoursUsed: 3 };
    render(
      <BrowserRouter>
        <ApplianceCard appliance={dummy} />
      </BrowserRouter>
    );

    expect(screen.getByText('Toaster')).toBeInTheDocument();
    expect(screen.getByText(/Category: Kitchen/i)).toBeInTheDocument();
    expect(screen.getByText(/Consumption: 3.00 kWh/i)).toBeInTheDocument();
  });
});