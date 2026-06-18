import React, { useCallback } from 'react';
import { Leaf, Activity, BarChart3, Target, Home } from 'lucide-react';
import './index.css';

import { useEcoState } from './hooks/useEcoState';
import { NavButton } from './components/UI';
import { OnboardingTab, TrackerTab, AnalyticsTab, ActionPlanTab } from './components/Tabs';

/**
 * ============================================================================
 * Zero Data Leakage / Privacy-First Client Execution
 * ============================================================================
 */

export default function App() {
  const {
    activeTab, setActiveTab,
    electricity, setElectricity,
    petrol, setPetrol,
    lpg, setLpg,
    diet, setDiet,
    commute, setCommute,
    emissions
  } = useEcoState();

  const treeEquivalent = (emissions.totalCO2 / 20).toFixed(1);
  const isDangerZone = emissions.totalCO2 > 300;

  const handleDietSelect = useCallback((selectedDiet) => setDiet(selectedDiet), [setDiet]);
  
  const handleCommuteSelect = useCallback((selectedCommute) => {
    setCommute(selectedCommute);
    if (selectedCommute === 'Transit') setPetrol(0);
    else if (selectedCommute === 'Two-wheeler') setPetrol(15);
    else if (selectedCommute === 'Car') setPetrol(50);
  }, [setCommute, setPetrol]);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'onboarding':
        return <OnboardingTab diet={diet} commute={commute} onDietSelect={handleDietSelect} onCommuteSelect={handleCommuteSelect} onNext={() => setActiveTab('tracker')} />;
      case 'tracker':
        return <TrackerTab electricity={electricity} setElectricity={setElectricity} petrol={petrol} setPetrol={setPetrol} lpg={lpg} setLpg={setLpg} isDangerZone={isDangerZone} totalCO2={emissions.totalCO2} />;
      case 'analytics':
        return <AnalyticsTab emissions={emissions} treeEquivalent={treeEquivalent} />;
      case 'action-plan':
        return <ActionPlanTab electricity={electricity} petrol={petrol} diet={diet} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/40 via-slate-950 to-slate-950 text-slate-100 flex items-center justify-center font-sans antialiased selection:bg-emerald-500/30">
      
      {/* Premium Glass Dashboard Container */}
      <div className="w-full md:max-w-[1200px] md:h-[85vh] h-[100dvh] bg-slate-900/50 md:backdrop-blur-2xl md:border border-white/10 md:rounded-[2.5rem] md:shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col md:flex-row overflow-hidden relative">
        
        {/* Decorative ambient light */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none hidden md:block" />

        {/* Sidebar (Desktop) / Bottom Nav (Mobile) */}
        <nav className="order-2 md:order-1 md:w-72 bg-slate-900/90 md:bg-white/[0.02] border-t md:border-t-0 md:border-r border-white/5 flex md:flex-col items-center md:items-stretch z-20 justify-around md:justify-start pb-safe md:pb-8 md:pt-10 md:px-6 relative backdrop-blur-xl">
          
          {/* Logo Desktop */}
          <div className="hidden md:flex items-center gap-3 mb-12 pl-2">
            <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 p-2.5 rounded-2xl shadow-[0_0_20px_rgba(52,211,153,0.3)]">
              <Leaf className="w-6 h-6 text-slate-950" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">EcoTrace</h1>
          </div>

          <div className="flex md:flex-col w-full gap-2 md:gap-3 p-3 md:p-0">
            <NavButton id="onboarding" icon={<Home />} label="Onboarding" activeTab={activeTab} setActiveTab={setActiveTab} />
            <NavButton id="tracker" icon={<Activity />} label="Tracker" activeTab={activeTab} setActiveTab={setActiveTab} />
            <NavButton id="analytics" icon={<BarChart3 />} label="Analytics" activeTab={activeTab} setActiveTab={setActiveTab} />
            <NavButton id="action-plan" icon={<Target />} label="Action Plan" activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>

          {/* Desktop Total Badge */}
          <div className="hidden md:block mt-auto bg-slate-800/50 p-6 rounded-3xl border border-white/5 shadow-inner backdrop-blur-md relative overflow-hidden group">
            <div className={`absolute inset-0 bg-gradient-to-t transition-opacity duration-1000 opacity-20 ${isDangerZone ? 'from-red-500' : 'from-emerald-500'}`} />
            <div className="relative z-10">
              <p className="text-xs font-bold text-slate-400 mb-1 uppercase tracking-widest">Live Footprint</p>
              <div className="flex items-baseline gap-2">
                <span className={`text-4xl font-black tracking-tighter ${isDangerZone ? 'text-red-400' : 'text-white'}`}>
                  {emissions.totalCO2.toFixed(1)}
                </span>
                <span className="text-sm font-bold text-slate-500">kg</span>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="order-1 md:order-2 flex-1 flex flex-col relative z-10">
          
          {/* Mobile Top Header */}
          <header className="md:hidden bg-slate-900/80 backdrop-blur-xl border-b border-white/5 p-5 flex justify-between items-center z-20 sticky top-0 shadow-sm">
            <div className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-emerald-400" />
              <h1 className="text-xl font-bold text-white tracking-wide">EcoTrace</h1>
            </div>
            <div className={`px-4 py-1.5 rounded-full text-xs font-bold border flex gap-1.5 items-center transition-colors shadow-[0_0_15px_rgba(0,0,0,0.2)] ${isDangerZone ? 'bg-red-500/20 border-red-500/50 text-red-200' : 'bg-slate-800 border-white/10 text-slate-300'}`}>
              <span>Total:</span>
              <span className={isDangerZone ? 'text-red-400' : 'text-emerald-400'}>{emissions.totalCO2.toFixed(1)} kg</span>
            </div>
          </header>

          {/* Dynamic Tab Content */}
          <div className="flex-1 overflow-y-auto scroll-smooth custom-scrollbar">
            <div className="max-w-4xl mx-auto h-full p-2 md:p-10 pb-8 md:pb-16">
              {renderTabContent()}
            </div>
          </div>
        </main>

      </div>
    </div>
  );
}
