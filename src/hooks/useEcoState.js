import { useState, useMemo, useCallback } from 'react';

/**
 * ============================================================================
 * Zero Data Leakage / Privacy-First Client Execution
 * 
 * All calculations and state management in this application are performed
 * 100% locally on the client device. No external APIs or AI calls are made,
 * ensuring complete privacy of user data and instant execution without network latency.
 * ============================================================================
 */

export function useEcoState() {
  const [activeTab, setActiveTab] = useState('onboarding');
  
  const [electricity, _setElectricity] = useState(150); // kWh (Max: 500)
  const [petrol, _setPetrol] = useState(30); // Liters (Max: 150)
  const [lpg, _setLpg] = useState(14); // kg (Max: 30)
  const [diet, setDiet] = useState('Veg'); // 'Veg' | 'Non-Veg'
  const [commute, setCommute] = useState('Two-wheeler'); // 'Two-wheeler' | 'Car' | 'Transit'

  // Security: Input sanitization / Clamping values to ensure they do not exceed bounds
  const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

  const setElectricity = useCallback((val) => _setElectricity(clamp(val, 0, 500)), []);
  const setPetrol = useCallback((val) => _setPetrol(clamp(val, 0, 150)), []);
  const setLpg = useCallback((val) => _setLpg(clamp(val, 0, 30)), []);

  const emissions = useMemo(() => {
    const elecCO2 = electricity * 0.85;
    const petrolCO2 = petrol * 2.3;
    const lpgCO2 = lpg * 3.0;
    const dietCO2 = diet === 'Non-Veg' ? 42 : 30; // 12kg differential
    const totalCO2 = elecCO2 + petrolCO2 + lpgCO2 + dietCO2;
    
    return {
      elecCO2,
      petrolCO2,
      lpgCO2,
      dietCO2,
      totalCO2
    };
  }, [electricity, petrol, lpg, diet]);

  return {
    activeTab, setActiveTab,
    electricity, setElectricity,
    petrol, setPetrol,
    lpg, setLpg,
    diet, setDiet,
    commute, setCommute,
    emissions
  };
}
