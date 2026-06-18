import { memo } from "react";
import PropTypes from "prop-types";
import { Flame, Zap, Car } from "lucide-react";
import { SliderControl } from "../UI";
import { THRESHOLDS } from "../../utils/constants";

/**
 * TrackerTab handles dynamic sliding inputs for footprint evaluation.
 */
export const TrackerTab = memo(function TrackerTab({
  electricity,
  setElectricity,
  petrol,
  setPetrol,
  lpg,
  setLpg,
  isDangerZone,
  totalCO2,
}) {
  return (
    <section
      className="space-y-8 md:space-y-10 animate-in fade-in zoom-in-95 duration-700"
      aria-label="Tracker"
    >
      <div className="text-center mt-2">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Update Usage
        </h2>
        <p className="text-slate-400 md:text-lg mt-2">
          Adjust the sliders to see real-time environmental impact.
        </p>
      </div>

      {isDangerZone && (
        <div
          className="bg-red-500/10 border border-red-500/50 p-5 rounded-2xl flex items-start gap-4 shadow-[0_0_20px_rgba(239,68,68,0.1)] animate-pulse"
          role="alert"
          aria-live="assertive"
        >
          <div className="bg-red-500/20 p-2 rounded-xl">
            <Flame className="text-red-400 w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h4 className="text-red-300 font-bold text-base md:text-lg">
              Danger Zone Reached
            </h4>
            <p className="text-red-400/80 text-sm md:text-base mt-1">
              Your footprint has exceeded {THRESHOLDS.DANGER_ZONE_CO2_KG}kg CO₂.
              Check the Action Plan.
            </p>
          </div>
        </div>
      )}

      <div className="space-y-8 bg-slate-800/40 backdrop-blur-xl p-6 md:p-10 rounded-[2rem] border border-white/5 shadow-2xl">
        <SliderControl
          label="Electricity"
          value={electricity}
          setValue={setElectricity}
          max={500}
          unit="kWh"
          icon={<Zap className="text-yellow-400" />}
          colorClass="accent-yellow-400"
        />
        <SliderControl
          label="Petrol"
          value={petrol}
          setValue={setPetrol}
          max={150}
          unit="Liters"
          icon={<Car className="text-slate-300" />}
          colorClass="accent-slate-400"
        />
        <SliderControl
          label="LPG"
          value={lpg}
          setValue={setLpg}
          max={30}
          unit="kg"
          icon={<Flame className="text-orange-400" />}
          colorClass="accent-orange-400"
        />
      </div>

      <div
        className={`p-8 md:p-10 rounded-[2rem] text-center shadow-2xl transition-all duration-700 backdrop-blur-md relative overflow-hidden group ${isDangerZone ? "bg-red-950/40 border border-red-500/30" : "bg-emerald-950/40 border border-emerald-500/30"}`}
        aria-live="polite"
      >
        <div
          className={`absolute inset-0 bg-gradient-to-t opacity-20 transition-opacity duration-1000 ${isDangerZone ? "from-red-500/50" : "from-emerald-500/50"}`}
        />
        <div className="relative z-10">
          <p
            className={`text-sm font-bold uppercase tracking-widest mb-3 ${isDangerZone ? "text-red-300/80" : "text-emerald-300/80"}`}
          >
            Total Current Footprint
          </p>
          <p
            className={`text-6xl md:text-7xl font-black tracking-tighter drop-shadow-md ${isDangerZone ? "text-red-400" : "text-emerald-400"}`}
          >
            {totalCO2.toFixed(1)}{" "}
            <span
              className={`text-2xl md:text-3xl font-bold opacity-70 ${isDangerZone ? "text-red-300" : "text-emerald-300"}`}
            >
              kg
            </span>
          </p>
        </div>
      </div>
    </section>
  );
});

TrackerTab.propTypes = {
  electricity: PropTypes.number.isRequired,
  setElectricity: PropTypes.func.isRequired,
  petrol: PropTypes.number.isRequired,
  setPetrol: PropTypes.func.isRequired,
  lpg: PropTypes.number.isRequired,
  setLpg: PropTypes.func.isRequired,
  isDangerZone: PropTypes.bool.isRequired,
  totalCO2: PropTypes.number.isRequired,
};
