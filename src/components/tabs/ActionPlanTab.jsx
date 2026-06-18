import { useState, useCallback, useMemo, memo } from "react";
import PropTypes from "prop-types";
import { Leaf, Zap, Bus, CheckCircle, Circle, Flame, Car } from "lucide-react";
import { DIET_OPTIONS, THRESHOLDS } from "../../utils/constants";

/**
 * ActionPlanTab builds a dynamic list of actions based on the user's footprint.
 * Includes multiple personalized rules.
 */
export const ActionPlanTab = memo(function ActionPlanTab({
  electricity,
  petrol,
  lpg,
  diet,
}) {
  const [commits, setCommits] = useState({});

  const toggleCommit = useCallback((ruleId) => {
    setCommits((prev) => ({ ...prev, [ruleId]: !prev[ruleId] }));
  }, []);

  // Memoize rules computation to prevent object recreation on re-render
  // Extended ruleset to align perfectly with personalized deterministic problem statement
  const rules = useMemo(() => {
    const computedRules = [];

    // Petrol Rules
    if (petrol > THRESHOLDS.HIGH_PETROL_LITERS) {
      computedRules.push({
        id: "rule_transit",
        title: "Transit Challenge",
        desc: "Switch 2 commutes a week to public transit to massively reduce tailpipe emissions.",
        savings: "15kg CO2",
        icon: <Bus className="text-teal-400 w-7 h-7" />,
      });
      computedRules.push({
        id: "rule_carpool",
        title: "Carpool Network",
        desc: "Coordinate with colleagues to carpool. Cuts daily commuting emissions by up to 50%.",
        savings: "20kg CO2",
        icon: <Car className="text-blue-400 w-7 h-7" />,
      });
    }

    // Electricity Rules
    if (electricity > THRESHOLDS.HIGH_ELECTRICITY_KWH) {
      computedRules.push({
        id: "rule_appliance",
        title: "Appliance Audit",
        desc: "Switch to BLDC fans and rigorously kill standby power on heavy appliances.",
        savings: "22kg CO2",
        icon: <Zap className="text-yellow-400 w-7 h-7" />,
      });
      computedRules.push({
        id: "rule_ac",
        title: "AC Temperature Tuning",
        desc: "Raise your AC default temperature to 24°C instead of 18-20°C.",
        savings: "18kg CO2",
        icon: <Zap className="text-yellow-500 w-7 h-7" />,
      });
    }

    // LPG Rules
    if (lpg > 15) {
      computedRules.push({
        id: "rule_lpg",
        title: "Smart Cooking",
        desc: "Use pressure cookers and cover pots with lids to reduce cooking gas usage by 30%.",
        savings: "8kg CO2",
        icon: <Flame className="text-orange-400 w-7 h-7" />,
      });
    }

    // Diet Rules
    if (diet === DIET_OPTIONS.NON_VEG) {
      computedRules.push({
        id: "rule_diet",
        title: "Green Mondays",
        desc: "Swap meat for plant-based proteins just one day a week for high impact.",
        savings: "12kg CO2",
        icon: <Leaf className="text-emerald-400 w-7 h-7" />,
      });
    }

    return computedRules;
  }, [petrol, electricity, lpg, diet]);

  return (
    <section
      className="space-y-8 md:space-y-10 animate-in fade-in slide-in-from-left-4 duration-700"
      aria-label="Action Plan"
    >
      <div className="text-center mt-2">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Action Plan
        </h2>
        <p className="text-slate-400 md:text-lg mt-2">
          Rule-based optimizations for your profile.
        </p>
      </div>

      {rules.length === 0 ? (
        <div className="bg-emerald-500/10 text-emerald-400 p-10 rounded-[2rem] text-center shadow-[0_0_30px_rgba(16,185,129,0.1)] border border-emerald-500/20 flex flex-col items-center backdrop-blur-md">
          <div className="bg-emerald-500/20 p-4 rounded-full mb-6">
            <Leaf
              className="w-16 h-16 text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.5)]"
              aria-hidden="true"
            />
          </div>
          <h3 className="font-black text-2xl text-white">
            Flawless Efficiency!
          </h3>
          <p className="text-emerald-200/80 mt-3 max-w-sm text-lg">
            Your current footprint metrics are deeply optimized. Keep
            maintaining these great habits!
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {rules.map((rule) => (
            <div
              key={rule.id}
              className="bg-slate-800/40 backdrop-blur-xl rounded-[2rem] p-6 md:p-8 shadow-2xl border border-white/5 flex flex-col gap-6 transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] hover:border-white/10 group"
            >
              <div className="flex items-start gap-5">
                <div
                  className="bg-white/5 p-4 rounded-2xl shrink-0 border border-white/10 group-hover:scale-110 transition-transform duration-500"
                  aria-hidden="true"
                >
                  {rule.icon}
                </div>
                <div className="flex-1 pt-1">
                  <h4 className="font-bold text-white text-xl md:text-2xl leading-none">
                    {rule.title}
                  </h4>
                  <p className="text-slate-400 mt-3 leading-relaxed text-sm md:text-base">
                    {rule.desc}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-5 border-t border-white/10">
                <span
                  className="text-xs md:text-sm font-black text-emerald-400 bg-emerald-500/10 px-4 py-2 rounded-xl border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]"
                  aria-label={`Estimated savings: ${rule.savings}`}
                >
                  SAVES ~{rule.savings}
                </span>
                <button
                  onClick={() => toggleCommit(rule.id)}
                  aria-pressed={commits[rule.id] || false}
                  aria-label={`Commit to ${rule.title}`}
                  className={`text-sm md:text-base font-bold flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${commits[rule.id] ? "bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:bg-emerald-400 scale-[1.02]" : "bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10"}`}
                >
                  {commits[rule.id] ? (
                    <CheckCircle className="w-5 h-5 stroke-[2.5]" />
                  ) : (
                    <Circle className="w-5 h-5 stroke-[2.5]" />
                  )}
                  {commits[rule.id] ? "Committed" : "Commit"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
});

ActionPlanTab.propTypes = {
  electricity: PropTypes.number.isRequired,
  petrol: PropTypes.number.isRequired,
  lpg: PropTypes.number.isRequired,
  diet: PropTypes.string.isRequired,
};
