import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App Integration', () => {
  it('renders onboarding initially', () => {
    render(<App />);
    expect(screen.getByText(/Welcome to/i)).toBeInTheDocument();
  });

  it('navigates to tracker tab', () => {
    render(<App />);
    // Onboarding 'Start Tracking' button
    const startBtn = screen.getByRole('button', { name: /Start Tracking/i });
    fireEvent.click(startBtn);
    
    // Should be on tracker tab
    expect(screen.getByText(/Update Usage/i)).toBeInTheDocument();
  });

  it('shows Danger Zone when footprint exceeds 300kg', () => {
    render(<App />);
    // Navigate to Tracker
    fireEvent.click(screen.getByRole('button', { name: /Tracker/i, hidden: true }));
    
    // Assume sliders can be changed. Testing via testing library:
    const elecSlider = screen.getByLabelText(/Electricity usage/i);
    fireEvent.change(elecSlider, { target: { value: '500' } }); // 500 * 0.85 = 425kg
    
    expect(screen.getByText(/Danger Zone/i)).toBeInTheDocument();
  });

  it('renders conditional rule card for high electricity', () => {
    render(<App />);
    
    // Navigate to tracker and set high electricity
    fireEvent.click(screen.getByRole('button', { name: /Tracker/i, hidden: true }));
    const elecSlider = screen.getByLabelText(/Electricity usage/i);
    fireEvent.change(elecSlider, { target: { value: '300' } });
    
    // Navigate to Action Plan
    fireEvent.click(screen.getByRole('button', { name: /Action Plan/i, hidden: true }));
    
    // Should see Appliance Check rule
    expect(screen.getByText(/Appliance Check/i)).toBeInTheDocument();
  });
});
