import { useState, useMemo, useCallback } from "react";
import {
  EMISSION_FACTORS,
  COMMUTE_OPTIONS,
  DIET_OPTIONS,
  TAB_IDS,
} from "../utils/constants";

/**
 * Custom hook to manage and calculate environmental footprint state deterministically.
 * Provides clamped state setters and a memoized emissions calculation object.
 *
 * @returns {Object} State values, setters, and calculated emissions
 */
export function useEcoState() {
  const [activeTab, setActiveTab] = useState(TAB_IDS.ONBOARDING);

  // Base Inputs
  const [electricity, setElectricityRaw] = useState(150); // kWh
  const [petrol, setPetrolRaw] = useState(30); // Liters
  const [lpg, setLpgRaw] = useState(14); // kg

  // Categorical Inputs
  const [diet, setDiet] = useState(DIET_OPTIONS.VEG);
  const [commute, setCommute] = useState(COMMUTE_OPTIONS.TWO_WHEELER);

  // Clamped Setters for Security & Integrity
  const setElectricity = useCallback(
    (val) => setElectricityRaw(Math.min(Math.max(0, val), 500)),
    [],
  );
  const setPetrol = useCallback(
    (val) => setPetrolRaw(Math.min(Math.max(0, val), 150)),
    [],
  );
  const setLpg = useCallback(
    (val) => setLpgRaw(Math.min(Math.max(0, val), 30)),
    [],
  );

  // Compute Emissions deterministically via useMemo to avoid re-calculating on unchanged inputs
  const emissions = useMemo(() => {
    const elecCO2 = electricity * EMISSION_FACTORS.ELECTRICITY_KG_PER_KWH;
    const petrolCO2 = petrol * EMISSION_FACTORS.PETROL_KG_PER_LITER;
    const lpgCO2 = lpg * EMISSION_FACTORS.LPG_KG_PER_KG;
    const dietCO2 =
      diet === DIET_OPTIONS.NON_VEG
        ? EMISSION_FACTORS.DIET_NON_VEG_KG
        : EMISSION_FACTORS.DIET_VEG_KG;

    return {
      elecCO2,
      petrolCO2,
      lpgCO2,
      dietCO2,
      totalCO2: elecCO2 + petrolCO2 + lpgCO2 + dietCO2,
    };
  }, [electricity, petrol, lpg, diet]);

  return {
    activeTab,
    setActiveTab,
    electricity,
    setElectricity,
    petrol,
    setPetrol,
    lpg,
    setLpg,
    diet,
    setDiet,
    commute,
    setCommute,
    emissions,
  };
}
