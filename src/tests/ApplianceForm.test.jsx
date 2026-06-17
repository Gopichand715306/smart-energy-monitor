import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ApplianceForm from '../components/ApplianceForm';

describe('ApplianceForm Validation Test Sub-Suite', () => {
  test('Displays validation alerts when passing blank fields', () => {
    const mockAdd = jest.fn();
    render(<ApplianceForm onAddAppliance={mockAdd} />);
    
    fireEvent.click(screen.getByRole('button', { name: /track system configuration/i }));
    expect(screen.getByText(/all profile setup input parameters are required/i)).toBeInTheDocument();
    expect(mockAdd).not.toHaveBeenCalled();
  });

  test('Validates input rules correctly for out-of-bounds metrics', () => {
    const mockAdd = jest.fn();
    render(<ApplianceForm onAddAppliance={mockAdd} />);

    fireEvent.change(screen.getByPlaceholderText(/e.g. Microwave Oven/i), { target: { value: 'Tester Lamp' } });
    fireEvent.change(screen.getByPlaceholderText(/e.g. 1200/i), { target: { value: '-200' } }); // Out of bounds rating 
    fireEvent.change(screen.getByPlaceholderText(/e.g. 1.5/i), { target: { value: '4' } });

    fireEvent.click(screen.getByRole('button', { name: /track system configuration/i }));
    expect(screen.getByText(/power rating criteria must evaluate to positive integers greater than 0/i)).toBeInTheDocument();
  });
});