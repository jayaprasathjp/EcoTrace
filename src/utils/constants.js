/**
 * @fileoverview Application-wide constants for calculating and analyzing Carbon Footprints.
 * Using deterministic constants prevents magic numbers in UI components and ensures
 * consistency across state calculations and component rendering.
 */

export const EMISSION_FACTORS = {
  ELECTRICITY_KG_PER_KWH: 0.85,
  PETROL_KG_PER_LITER: 2.3,
  LPG_KG_PER_KG: 3.0,
  DIET_NON_VEG_KG: 42,
  DIET_VEG_KG: 30,
};

export const THRESHOLDS = {
  DANGER_ZONE_CO2_KG: 300,
  HIGH_ELECTRICITY_KWH: 200,
  HIGH_PETROL_LITERS: 40,
};

export const CONVERSIONS = {
  TREES_PER_KG_CO2: 1 / 20, // 1 tree absorbs ~20kg CO2/year
};

export const COMMUTE_OPTIONS = {
  TRANSIT: 'Transit',
  TWO_WHEELER: 'Two-wheeler',
  CAR: 'Car',
};

export const DIET_OPTIONS = {
  VEG: 'Veg',
  NON_VEG: 'Non-Veg',
};

export const TAB_IDS = {
  ONBOARDING: 'onboarding',
  TRACKER: 'tracker',
  ANALYTICS: 'analytics',
  ACTION_PLAN: 'action-plan',
};
