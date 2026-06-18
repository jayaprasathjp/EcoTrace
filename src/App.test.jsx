import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "./App";
import { AnalyticsTab, ActionPlanTab } from "./components/tabs";

describe("App Integration & Optimization", () => {
  it("renders onboarding initially with suspense", async () => {
    render(<App />);
    // Wait for the Suspense lazy load to complete
    await waitFor(() => {
      expect(screen.getByText(/Welcome to/i)).toBeInTheDocument();
    });
  });

  it("navigates to tracker tab", async () => {
    render(<App />);

    // Wait for lazy load
    await waitFor(() => {
      expect(screen.getByText(/Start Tracking/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText(/Start Tracking/i));

    await waitFor(() => {
      expect(screen.getByText(/Update Usage/i)).toBeInTheDocument();
    });
  });

  it("shows Danger Zone when footprint exceeds threshold", async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/Start Tracking/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText(/Start Tracking/i));

    await waitFor(() => {
      expect(screen.getByText(/Update Usage/i)).toBeInTheDocument();
    });

    const electricitySlider = screen.getByLabelText(
      /Electricity usage in kWh/i,
    );
    fireEvent.change(electricitySlider, { target: { value: 500 } });

    expect(screen.getByText(/Danger Zone Reached/i)).toBeInTheDocument();
  });
});

describe("Tab Component Logic", () => {
  it("AnalyticsTab calculates and renders correct chart proportions", () => {
    const mockEmissions = {
      elecCO2: 100,
      petrolCO2: 50,
      lpgCO2: 25,
      dietCO2: 60,
      totalCO2: 235,
    };

    render(<AnalyticsTab emissions={mockEmissions} treeEquivalent="11.8" />);

    // Check if the tree equivalent logic renders correctly
    expect(screen.getByText(/11.8/i)).toBeInTheDocument();

    // Check if all parts of chartData render correctly
    expect(screen.getByText(/Electricity/i)).toBeInTheDocument();
    expect(screen.getByText(/100.0 kg/i)).toBeInTheDocument();
  });

  it("ActionPlanTab renders Flawless Efficiency when inputs are low", () => {
    // Pass parameters below thresholds: petrol <= 40, elec <= 200, diet === Veg, lpg <= 15
    render(<ActionPlanTab electricity={100} petrol={20} lpg={10} diet="Veg" />);
    expect(screen.getByText(/Flawless Efficiency!/i)).toBeInTheDocument();
  });

  it("ActionPlanTab renders dynamic rules when inputs are high", () => {
    render(
      <ActionPlanTab electricity={250} petrol={50} lpg={20} diet="Non-Veg" />,
    );

    // Should render Transit Challenge (petrol > 40)
    expect(screen.getByText(/Transit Challenge/i)).toBeInTheDocument();
    expect(screen.getByText(/Carpool Network/i)).toBeInTheDocument();

    // Should render Appliance Audit (electricity > 200)
    expect(screen.getByText(/Appliance Audit/i)).toBeInTheDocument();

    // Should render Green Mondays (diet === Non-Veg)
    expect(screen.getByText(/Green Mondays/i)).toBeInTheDocument();
  });
});
