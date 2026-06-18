import React, { useState, useMemo, useCallback } from 'react';
import PropTypes from 'prop-types';
import { Leaf, Activity, Bus, Zap, Flame, Car, CheckCircle, Circle, BarChart3 } from 'lucide-react';
import { SelectionCard, SliderControl } from './UI';
import { DIET_OPTIONS, COMMUTE_OPTIONS, THRESHOLDS } from '../utils/constants';

/**
 * OnboardingTab establishes the baseline profile.
 */
export const OnboardingTab = React.memo(function OnboardingTab({ diet, commute, onDietSelect, onCommuteSelect, onNext }) {
  const handleVeg = useCallback(() => onDietSelect(DIET_OPTIONS.VEG), [onDietSelect]);
  const handleNonVeg = useCallback(() => onDietSelect(DIET_OPTIONS.NON_VEG), [onDietSelect]);
  
  const handleTransit = useCallback(() => onCommuteSelect(COMMUTE_OPTIONS.TRANSIT), [onCommuteSelect]);
  const handleTwoWheeler = useCallback(() => onCommuteSelect(COMMUTE_OPTIONS.TWO_WHEELER), [onCommuteSelect]);
  const handleCar = useCallback(() => onCommuteSelect(COMMUTE_OPTIONS.CAR), [onCommuteSelect]);

  return (
    <section className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700" aria-label="Onboarding">
      <div className="text-center space-y-3 mt-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">EcoTrace</span></h2>
        <p className="text-slate-400 md:text-lg">Let's establish your baseline to accurately track your footprint.</p>
      </div>

      <div className="space-y-5">
        <h3 className="font-bold text-slate-300 uppercase tracking-widest text-sm flex items-center gap-2">
          <span className="w-8 h-px bg-slate-700"></span>
          Dietary Profile
          <span className="w-8 h-px bg-slate-700"></span>
        </h3>
        <div className="grid grid-cols-2 gap-4 md:gap-6">
          <SelectionCard active={diet === DIET_OPTIONS.VEG} onClick={handleVeg} icon={<Leaf className="text-emerald-400" />} title="Vegetarian" ariaLabel="Select Vegetarian Diet" />
          <SelectionCard active={diet === DIET_OPTIONS.NON_VEG} onClick={handleNonVeg} icon={<Flame className="text-orange-400" />} title="Non-Veg" ariaLabel="Select Non-Vegetarian Diet" />
        </div>
      </div>

      <div className="space-y-5">
        <h3 className="font-bold text-slate-300 uppercase tracking-widest text-sm flex items-center gap-2">
          <span className="w-8 h-px bg-slate-700"></span>
          Primary Commute
          <span className="w-8 h-px bg-slate-700"></span>
        </h3>
        <div className="grid grid-cols-3 gap-3 md:gap-6">
          <SelectionCard active={commute === COMMUTE_OPTIONS.TWO_WHEELER} onClick={handleTwoWheeler} icon={<Zap className="text-blue-400" />} title="2-Wheeler" compact ariaLabel="Select Two-wheeler Commute" />
          <SelectionCard active={commute === COMMUTE_OPTIONS.CAR} onClick={handleCar} icon={<Car className="text-red-400" />} title="Car" compact ariaLabel="Select Car Commute" />
          <SelectionCard active={commute === COMMUTE_OPTIONS.TRANSIT} onClick={handleTransit} icon={<Bus className="text-teal-400" />} title="Transit" compact ariaLabel="Select Public Transit Commute" />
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

/**
 * TrackerTab handles dynamic sliding inputs for footprint evaluation.
 */
export const TrackerTab = React.memo(function TrackerTab({ electricity, setElectricity, petrol, setPetrol, lpg, setLpg, isDangerZone, totalCO2 }) {
  return (
    <section className="space-y-8 md:space-y-10 animate-in fade-in zoom-in-95 duration-700" aria-label="Tracker">
      <div className="text-center mt-2">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">Update Usage</h2>
        <p className="text-slate-400 md:text-lg mt-2">Adjust the sliders to see real-time environmental impact.</p>
      </div>

      {isDangerZone && (
        <div className="bg-red-500/10 border border-red-500/50 p-5 rounded-2xl flex items-start gap-4 shadow-[0_0_20px_rgba(239,68,68,0.1)] animate-pulse" role="alert" aria-live="assertive">
          <div className="bg-red-500/20 p-2 rounded-xl">
            <Flame className="text-red-400 w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h4 className="text-red-300 font-bold text-base md:text-lg">Danger Zone Reached</h4>
            <p className="text-red-400/80 text-sm md:text-base mt-1">Your footprint has exceeded {THRESHOLDS.DANGER_ZONE_CO2_KG}kg CO₂. Check the Action Plan.</p>
          </div>
        </div>
      )}

      <div className="space-y-8 bg-slate-800/40 backdrop-blur-xl p-6 md:p-10 rounded-[2rem] border border-white/5 shadow-2xl">
        <SliderControl label="Electricity" value={electricity} setValue={setElectricity} max={500} unit="kWh" icon={<Zap className="text-yellow-400" />} colorClass="accent-yellow-400" />
        <SliderControl label="Petrol" value={petrol} setValue={setPetrol} max={150} unit="Liters" icon={<Car className="text-slate-300" />} colorClass="accent-slate-400" />
        <SliderControl label="LPG" value={lpg} setValue={setLpg} max={30} unit="kg" icon={<Flame className="text-orange-400" />} colorClass="accent-orange-400" />
      </div>
      
      <div className={`p-8 md:p-10 rounded-[2rem] text-center shadow-2xl transition-all duration-700 backdrop-blur-md relative overflow-hidden group ${isDangerZone ? 'bg-red-950/40 border border-red-500/30' : 'bg-emerald-950/40 border border-emerald-500/30'}`} aria-live="polite">
        <div className={`absolute inset-0 bg-gradient-to-t opacity-20 transition-opacity duration-1000 ${isDangerZone ? 'from-red-500/50' : 'from-emerald-500/50'}`} />
        <div className="relative z-10">
          <p className={`text-sm font-bold uppercase tracking-widest mb-3 ${isDangerZone ? 'text-red-300/80' : 'text-emerald-300/80'}`}>Total Current Footprint</p>
          <p className={`text-6xl md:text-7xl font-black tracking-tighter drop-shadow-md ${isDangerZone ? 'text-red-400' : 'text-emerald-400'}`}>
            {totalCO2.toFixed(1)} <span className={`text-2xl md:text-3xl font-bold opacity-70 ${isDangerZone ? 'text-red-300' : 'text-emerald-300'}`}>kg</span>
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

/**
 * AnalyticsTab provides data visualization for the emissions footprint.
 */
export const AnalyticsTab = React.memo(function AnalyticsTab({ emissions, treeEquivalent }) {
  // Memoize array mapping to prevent unnecessary recalculations on re-render
  const chartData = useMemo(() => {
    return [
      { name: 'Electricity', value: emissions.elecCO2, color: '#facc15' },
      { name: 'Petrol', value: emissions.petrolCO2, color: '#94a3b8' },
      { name: 'LPG', value: emissions.lpgCO2, color: '#fb923c' },
      { name: 'Diet', value: emissions.dietCO2, color: '#34d399' },
    ].filter(d => d.value > 0);
  }, [emissions]);

  const maxVal = useMemo(() => Math.max(...chartData.map(d => d.value), 1), [chartData]);

  return (
    <section className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-700" aria-label="Analytics">
      <div className="text-center mt-2">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">Impact Analytics</h2>
      </div>
      
      <div className="bg-gradient-to-br from-emerald-500 to-teal-700 rounded-[2rem] p-8 md:p-10 text-white shadow-[0_0_40px_rgba(16,185,129,0.2)] relative overflow-hidden group" aria-label="Real World Impact">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <Leaf className="absolute -bottom-8 -right-8 w-48 h-48 text-white opacity-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-1000" aria-hidden="true" />
        <div className="relative z-10">
          <h3 className="font-black text-emerald-100 mb-4 text-sm uppercase tracking-widest flex items-center gap-2">
            <Activity className="w-5 h-5" /> Real World Context
          </h3>
          <p className="text-xl md:text-2xl leading-snug font-medium text-emerald-50">
            Your monthly footprint is equivalent to cutting down <br className="hidden md:block" />
            <span className="font-black text-5xl md:text-6xl inline-block mt-3 mr-3 text-yellow-300 drop-shadow-[0_0_15px_rgba(253,224,71,0.5)]">{treeEquivalent}</span> 
            mature trees.
          </p>
        </div>
      </div>

      <div className="bg-slate-800/40 backdrop-blur-xl p-8 md:p-10 rounded-[2rem] border border-white/5 shadow-2xl" aria-label="Emissions Breakdown">
        <h3 className="font-bold text-slate-300 mb-8 uppercase tracking-widest text-sm flex items-center gap-2">
          <BarChart3 className="w-5 h-5" /> Emissions Breakdown
        </h3>
        <div className="space-y-8">
          {chartData.map((item, idx) => (
            <div key={idx} className="space-y-3">
              <div className="flex justify-between text-sm md:text-base font-bold text-white">
                <span className="tracking-wide">{item.name}</span>
                <span className="font-mono text-slate-300">{item.value.toFixed(1)} kg</span>
              </div>
              <div className="h-4 md:h-5 w-full bg-slate-900/80 rounded-full overflow-hidden border border-white/5 shadow-inner">
                <div 
                  className="h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_currentColor]"
                  style={{ width: `${(item.value / maxVal) * 100}%`, backgroundColor: item.color }}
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

/**
 * ActionPlanTab builds a dynamic list of actions based on the user's footprint.
 */
export const ActionPlanTab = React.memo(function ActionPlanTab({ electricity, petrol, diet }) {
  const [commits, setCommits] = useState({});

  const toggleCommit = useCallback((ruleId) => {
    setCommits(prev => ({...prev, [ruleId]: !prev[ruleId]}));
  }, []);

  // Memoize rules computation to prevent object recreation on re-render
  const rules = useMemo(() => {
    const computedRules = [];
    
    if (petrol > THRESHOLDS.HIGH_PETROL_LITERS) {
      computedRules.push({
        id: 'rule1',
        title: 'Transit Challenge',
        desc: 'Switch 2 commutes to public transit to massively reduce tailpipe emissions.',
        savings: '15kg CO2',
        icon: <Bus className="text-teal-400 w-7 h-7" />
      });
    }
    
    if (electricity > THRESHOLDS.HIGH_ELECTRICITY_KWH) {
      computedRules.push({
        id: 'rule2',
        title: 'Appliance Check',
        desc: 'Switch to BLDC fans and rigorously kill standby power on heavy appliances.',
        savings: '22kg CO2',
        icon: <Zap className="text-yellow-400 w-7 h-7" />
      });
    }

    if (diet === DIET_OPTIONS.NON_VEG) {
      computedRules.push({
        id: 'rule3',
        title: 'Green Mondays',
        desc: 'Swap meat for plant-based proteins just one day a week for high impact.',
        savings: '12kg CO2',
        icon: <Leaf className="text-emerald-400 w-7 h-7" />
      });
    }
    return computedRules;
  }, [petrol, electricity, diet]);

  return (
    <section className="space-y-8 md:space-y-10 animate-in fade-in slide-in-from-left-4 duration-700" aria-label="Action Plan">
      <div className="text-center mt-2">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">Action Plan</h2>
        <p className="text-slate-400 md:text-lg mt-2">Rule-based optimizations for your profile.</p>
      </div>

      {rules.length === 0 ? (
        <div className="bg-emerald-500/10 text-emerald-400 p-10 rounded-[2rem] text-center shadow-[0_0_30px_rgba(16,185,129,0.1)] border border-emerald-500/20 flex flex-col items-center backdrop-blur-md">
          <div className="bg-emerald-500/20 p-4 rounded-full mb-6">
            <Leaf className="w-16 h-16 text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.5)]" aria-hidden="true" />
          </div>
          <h3 className="font-black text-2xl text-white">Flawless Efficiency!</h3>
          <p className="text-emerald-200/80 mt-3 max-w-sm text-lg">Your current footprint metrics are deeply optimized. Keep maintaining these great habits!</p>
        </div>
      ) : (
        <div className="space-y-5">
          {rules.map(rule => (
            <div key={rule.id} className="bg-slate-800/40 backdrop-blur-xl rounded-[2rem] p-6 md:p-8 shadow-2xl border border-white/5 flex flex-col gap-6 transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] hover:border-white/10 group">
              <div className="flex items-start gap-5">
                <div className="bg-white/5 p-4 rounded-2xl shrink-0 border border-white/10 group-hover:scale-110 transition-transform duration-500" aria-hidden="true">
                  {rule.icon}
                </div>
                <div className="flex-1 pt-1">
                  <h4 className="font-bold text-white text-xl md:text-2xl leading-none">{rule.title}</h4>
                  <p className="text-slate-400 mt-3 leading-relaxed text-sm md:text-base">{rule.desc}</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-5 border-t border-white/10">
                <span className="text-xs md:text-sm font-black text-emerald-400 bg-emerald-500/10 px-4 py-2 rounded-xl border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]" aria-label={`Estimated savings: ${rule.savings}`}>
                  SAVES ~{rule.savings}
                </span>
                <button 
                  onClick={() => toggleCommit(rule.id)}
                  aria-pressed={commits[rule.id] || false}
                  aria-label={`Commit to ${rule.title}`}
                  className={`text-sm md:text-base font-bold flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${commits[rule.id] ? 'bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:bg-emerald-400 scale-[1.02]' : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'}`}
                >
                  {commits[rule.id] ? <CheckCircle className="w-5 h-5 stroke-[2.5]" /> : <Circle className="w-5 h-5 stroke-[2.5]" />}
                  {commits[rule.id] ? 'Committed' : 'Commit'}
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
  diet: PropTypes.string.isRequired,
};
