import { renderHook, act } from '@testing-library/react';
import { useEcoState } from './useEcoState';
import { describe, it, expect } from 'vitest';

describe('useEcoState', () => {
  it('initializes with default values and correct emissions', () => {
    const { result } = renderHook(() => useEcoState());
    
    expect(result.current.electricity).toBe(150);
    expect(result.current.petrol).toBe(30);
    expect(result.current.lpg).toBe(14);
    expect(result.current.diet).toBe('Veg');
    expect(result.current.commute).toBe('Two-wheeler');
    
    // Check initial emissions calculation
    // Elec: 150 * 0.85 = 127.5
    // Petrol: 30 * 2.3 = 69
    // LPG: 14 * 3.0 = 42
    // Diet (Veg): 30
    // Total = 127.5 + 69 + 42 + 30 = 268.5
    expect(result.current.emissions.totalCO2).toBe(268.5);
  });

  it('clamps electricity bounds', () => {
    const { result } = renderHook(() => useEcoState());
    
    act(() => {
      result.current.setElectricity(600); // Exceeds max 500
    });
    
    expect(result.current.electricity).toBe(500); // Clamped
    
    act(() => {
      result.current.setElectricity(-50); // Under min 0
    });
    
    expect(result.current.electricity).toBe(0); // Clamped
  });

  it('clamps petrol bounds', () => {
    const { result } = renderHook(() => useEcoState());
    
    act(() => {
      result.current.setPetrol(200); // Exceeds max 150
    });
    
    expect(result.current.petrol).toBe(150);
    
    act(() => {
      result.current.setPetrol(-10);
    });
    
    expect(result.current.petrol).toBe(0);
  });

  it('clamps lpg bounds', () => {
    const { result } = renderHook(() => useEcoState());
    
    act(() => {
      result.current.setLpg(50); // Exceeds max 30
    });
    
    expect(result.current.lpg).toBe(30);
    
    act(() => {
      result.current.setLpg(-5);
    });
    
    expect(result.current.lpg).toBe(0);
  });

  it('calculates diet emissions correctly', () => {
    const { result } = renderHook(() => useEcoState());
    
    act(() => {
      result.current.setDiet('Non-Veg');
    });
    
    expect(result.current.emissions.dietCO2).toBe(42);
    
    act(() => {
      result.current.setDiet('Veg');
    });
    
    expect(result.current.emissions.dietCO2).toBe(30);
  });
});
