import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { EnergyProvider } from '../context/EnergyContext';
import DashboardContainer from '../components/DashboardContainer';

jest.mock('../services/energyService', () => ({
  getEnergyData: jest.fn(() => Promise.resolve([
    { id: '1', name: 'Mock Fan', category: 'Other', powerRating: 100, hoursUsed: 10 }
  ]))
}));

describe('Dashboard Architecture Integration Workflow', () => {
  test('Updates derived counters instantly when adding a new appliance', async () => {
    render(
      <EnergyProvider>
        <DashboardContainer />
      </EnergyProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('Mock Fan')).toBeInTheDocument();
    });

    // Initial derived state verification: (100W * 10Hrs) / 1000 = 1.00 kWh
    expect(screen.getByText(/1.00/)).toBeInTheDocument();

    // Fill the inputs to append a new item
    fireEvent.change(screen.getByPlaceholderText(/e.g. Microwave Oven/i), { target: { value: 'Juicer' } });
    fireEvent.change(screen.getByPlaceholderText(/e.g. 1200/i), { target: { value: '500' } });
    fireEvent.change(screen.getByPlaceholderText(/e.g. 1.5/i), { target: { value: '4' } }); // 2.00 kWh

    fireEvent.click(screen.getByRole('button', { name: /track system configuration/i }));

    expect(screen.getByText('Juicer')).toBeInTheDocument();
    // Combined target verification check: 1.00 baseline + 2.00 new = 3.00 kWh total
    expect(screen.getByText(/3.00/)).toBeInTheDocument();
  });
});