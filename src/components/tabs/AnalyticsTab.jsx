import { useMemo, memo } from "react";
import PropTypes from "prop-types";
import { Leaf, Activity, BarChart3 } from "lucide-react";

/**
 * AnalyticsTab provides data visualization for the emissions footprint.
 */
export const AnalyticsTab = memo(function AnalyticsTab({
  emissions,
  treeEquivalent,
}) {
  // Memoize array mapping to prevent unnecessary recalculations on re-render
  const chartData = useMemo(() => {
    return [
      { name: "Electricity", value: emissions.elecCO2, color: "#facc15" },
      { name: "Petrol", value: emissions.petrolCO2, color: "#94a3b8" },
      { name: "LPG", value: emissions.lpgCO2, color: "#fb923c" },
      { name: "Diet", value: emissions.dietCO2, color: "#34d399" },
    ].filter((d) => d.value > 0);
  }, [emissions]);

  const maxVal = useMemo(
    () => Math.max(...chartData.map((d) => d.value), 1),
    [chartData],
  );

  return (
    <section
      className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-700"
      aria-label="Analytics"
    >
      <div className="text-center mt-2">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Impact Analytics
        </h2>
      </div>

      <div
        className="bg-gradient-to-br from-emerald-500 to-teal-700 rounded-[2rem] p-8 md:p-10 text-white shadow-[0_0_40px_rgba(16,185,129,0.2)] relative overflow-hidden group"
        aria-label="Real World Impact"
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <Leaf
          className="absolute -bottom-8 -right-8 w-48 h-48 text-white opacity-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-1000"
          aria-hidden="true"
        />
        <div className="relative z-10">
          <h3 className="font-black text-emerald-100 mb-4 text-sm uppercase tracking-widest flex items-center gap-2">
            <Activity className="w-5 h-5" /> Real World Context
          </h3>
          <p className="text-xl md:text-2xl leading-snug font-medium text-emerald-50">
            Your monthly footprint is equivalent to cutting down{" "}
            <br className="hidden md:block" />
            <span className="font-black text-5xl md:text-6xl inline-block mt-3 mr-3 text-yellow-300 drop-shadow-[0_0_15px_rgba(253,224,71,0.5)]">
              {treeEquivalent}
            </span>
            mature trees.
          </p>
        </div>
      </div>

      <div
        className="bg-slate-800/40 backdrop-blur-xl p-8 md:p-10 rounded-[2rem] border border-white/5 shadow-2xl"
        aria-label="Emissions Breakdown"
      >
        <h3 className="font-bold text-slate-300 mb-8 uppercase tracking-widest text-sm flex items-center gap-2">
          <BarChart3 className="w-5 h-5" /> Emissions Breakdown
        </h3>
        <div className="space-y-8">
          {chartData.map((item, idx) => (
            <div key={idx} className="space-y-3">
              <div className="flex justify-between text-sm md:text-base font-bold text-white">
                <span className="tracking-wide">{item.name}</span>
                <span className="font-mono text-slate-300">
                  {item.value.toFixed(1)} kg
                </span>
              </div>
              <div className="h-4 md:h-5 w-full bg-slate-900/80 rounded-full overflow-hidden border border-white/5 shadow-inner">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_currentColor]"
                  style={{
                    width: `${(item.value / maxVal) * 100}%`,
                    backgroundColor: item.color,
                  }}
                  role="progressbar"
                  aria-valuenow={item.value}
                  aria-valuemin="0"
                  aria-valuemax={maxVal}
                  aria-label={`${item.name} emissions progress`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

AnalyticsTab.propTypes = {
  emissions: PropTypes.shape({
    elecCO2: PropTypes.number.isRequired,
    petrolCO2: PropTypes.number.isRequired,
    lpgCO2: PropTypes.number.isRequired,
    dietCO2: PropTypes.number.isRequired,
  }).isRequired,
  treeEquivalent: PropTypes.string.isRequired,
};
