import { useCallback, memo } from "react";
import PropTypes from "prop-types";
import { Leaf, Activity, Bus, Zap, Flame, Car } from "lucide-react";
import { SelectionCard } from "../UI";
import { DIET_OPTIONS, COMMUTE_OPTIONS } from "../../utils/constants";

/**
 * OnboardingTab establishes the baseline profile.
 */
export const OnboardingTab = memo(function OnboardingTab({
  diet,
  commute,
  onDietSelect,
  onCommuteSelect,
  onNext,
}) {
  const handleVeg = useCallback(
    () => onDietSelect(DIET_OPTIONS.VEG),
    [onDietSelect],
  );
  const handleNonVeg = useCallback(
    () => onDietSelect(DIET_OPTIONS.NON_VEG),
    [onDietSelect],
  );

  const handleTransit = useCallback(
    () => onCommuteSelect(COMMUTE_OPTIONS.TRANSIT),
    [onCommuteSelect],
  );
  const handleTwoWheeler = useCallback(
    () => onCommuteSelect(COMMUTE_OPTIONS.TWO_WHEELER),
    [onCommuteSelect],
  );
  const handleCar = useCallback(
    () => onCommuteSelect(COMMUTE_OPTIONS.CAR),
    [onCommuteSelect],
  );

  return (
    <section
      className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700"
      aria-label="Onboarding"
    >
      <div className="text-center space-y-3 mt-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Welcome to{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
            EcoTrace
          </span>
        </h2>
        <p className="text-slate-400 md:text-lg">
          Let's establish your baseline to accurately track your footprint.
        </p>
      </div>

      <div className="space-y-5">
        <h3 className="font-bold text-slate-300 uppercase tracking-widest text-sm flex items-center gap-2">
          <span className="w-8 h-px bg-slate-700"></span>
          Dietary Profile
          <span className="w-8 h-px bg-slate-700"></span>
        </h3>
        <div className="grid grid-cols-2 gap-4 md:gap-6">
          <SelectionCard
            active={diet === DIET_OPTIONS.VEG}
            onClick={handleVeg}
            icon={<Leaf className="text-emerald-400" />}
            title="Vegetarian"
            ariaLabel="Select Vegetarian Diet"
          />
          <SelectionCard
            active={diet === DIET_OPTIONS.NON_VEG}
            onClick={handleNonVeg}
            icon={<Flame className="text-orange-400" />}
            title="Non-Veg"
            ariaLabel="Select Non-Vegetarian Diet"
          />
        </div>
      </div>

      <div className="space-y-5">
        <h3 className="font-bold text-slate-300 uppercase tracking-widest text-sm flex items-center gap-2">
          <span className="w-8 h-px bg-slate-700"></span>
          Primary Commute
          <span className="w-8 h-px bg-slate-700"></span>
        </h3>
        <div className="grid grid-cols-3 gap-3 md:gap-6">
          <SelectionCard
            active={commute === COMMUTE_OPTIONS.TWO_WHEELER}
            onClick={handleTwoWheeler}
            icon={<Zap className="text-blue-400" />}
            title="2-Wheeler"
            compact
            ariaLabel="Select Two-wheeler Commute"
          />
          <SelectionCard
            active={commute === COMMUTE_OPTIONS.CAR}
            onClick={handleCar}
            icon={<Car className="text-red-400" />}
            title="Car"
            compact
            ariaLabel="Select Car Commute"
          />
          <SelectionCard
            active={commute === COMMUTE_OPTIONS.TRANSIT}
            onClick={handleTransit}
            icon={<Bus className="text-teal-400" />}
            title="Transit"
            compact
            ariaLabel="Select Public Transit Commute"
          />
        </div>
      </div>

      <button
        onClick={onNext}
        aria-label="Start Tracking"
        className="w-full mt-10 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black py-4 md:py-5 px-6 rounded-2xl shadow-[0_0_30px_rgba(16,185,129,0.3)] transition-all hover:scale-[1.02] active:scale-95 flex justify-center items-center gap-3 outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/50 text-lg"
      >
        Start Tracking <Activity className="w-6 h-6 stroke-[3]" />
      </button>
    </section>
  );
});

OnboardingTab.propTypes = {
  diet: PropTypes.string.isRequired,
  commute: PropTypes.string.isRequired,
  onDietSelect: PropTypes.func.isRequired,
  onCommuteSelect: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
};
