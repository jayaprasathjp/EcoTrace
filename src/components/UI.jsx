import React, { useCallback } from "react";
import PropTypes from "prop-types";

/**
 * A navigation button used for switching between main tabs.
 */
export const NavButton = React.memo(function NavButton({
  id,
  icon,
  label,
  activeTab,
  setActiveTab,
}) {
  const isActive = activeTab === id;

  const handleClick = useCallback(() => {
    setActiveTab(id);
  }, [id, setActiveTab]);

  return (
    <button
      onClick={handleClick}
      className={`relative flex flex-col md:flex-row items-center md:justify-start w-full py-3 md:py-4 md:px-5 gap-1.5 md:gap-4 transition-all duration-300 rounded-2xl md:rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 group overflow-hidden ${isActive ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[inset_0px_0px_20px_rgba(16,185,129,0.05)]" : "text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent"}`}
      aria-label={`Navigate to ${label}`}
      aria-current={isActive ? "page" : undefined}
    >
      {isActive && (
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent opacity-50 hidden md:block" />
      )}

      <div
        className={`relative z-10 transition-transform duration-300 ${isActive ? "scale-110 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "group-hover:scale-110"}`}
      >
        {React.cloneElement(icon, {
          className: "w-6 h-6 md:w-6 md:h-6 stroke-[2.5]",
        })}
      </div>
      <span
        className={`relative z-10 text-[11px] md:text-sm font-bold transition-all duration-300 ${isActive ? "text-white" : ""}`}
      >
        {label}
      </span>

      <div
        className={`md:hidden w-1 h-1 rounded-full bg-emerald-400 absolute bottom-1 transition-all duration-300 ${isActive ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
      />
    </button>
  );
});

NavButton.propTypes = {
  id: PropTypes.string.isRequired,
  icon: PropTypes.element.isRequired,
  label: PropTypes.string.isRequired,
  activeTab: PropTypes.string.isRequired,
  setActiveTab: PropTypes.func.isRequired,
};

/**
 * A selectable card used for categorical choices (Diet, Commute).
 */
export const SelectionCard = React.memo(function SelectionCard({
  active,
  onClick,
  icon,
  title,
  compact,
  ariaLabel,
}) {
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onClick();
      }
    },
    [onClick],
  );

  return (
    <div
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-pressed={active}
      className={`relative flex flex-col items-center justify-center p-5 md:p-8 rounded-[2rem] border transition-all duration-500 ease-out cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 overflow-hidden group ${active ? "border-emerald-500/50 bg-emerald-500/10 shadow-[0_0_40px_rgba(16,185,129,0.15)] scale-[1.02] md:scale-105" : "border-white/5 bg-slate-800/40 hover:border-white/20 hover:bg-slate-800/80 backdrop-blur-md"}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      {active && (
        <div
          className="absolute top-4 right-4 w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,1)] animate-pulse"
          aria-hidden="true"
        />
      )}

      <div
        className={`${compact ? "mb-3 md:mb-4" : "mb-4 md:mb-6"} relative z-10 p-3.5 rounded-2xl bg-white/5 border border-white/10 transition-transform duration-500 ${active ? "scale-110 border-emerald-500/30 bg-emerald-500/20" : "group-hover:scale-110"}`}
      >
        {React.cloneElement(icon, {
          className: `w-6 h-6 md:w-8 md:h-8 ${active ? "drop-shadow-[0_0_8px_currentColor]" : "opacity-80"}`,
        })}
      </div>
      <span
        className={`relative z-10 text-sm md:text-base font-bold tracking-wide transition-colors ${active ? "text-white" : "text-slate-400"}`}
      >
        {title}
      </span>
    </div>
  );
});

SelectionCard.propTypes = {
  active: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
  icon: PropTypes.element.isRequired,
  title: PropTypes.string.isRequired,
  compact: PropTypes.bool,
  ariaLabel: PropTypes.string,
};

/**
 * An accessible slider control for numeric inputs.
 */
export const SliderControl = React.memo(function SliderControl({
  label,
  value,
  setValue,
  max,
  unit,
  icon,
  colorClass,
}) {
  const handleChange = useCallback(
    (e) => {
      setValue(Number(e.target.value));
    },
    [setValue],
  );

  return (
    <div className="space-y-4 md:space-y-6 group">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3 md:gap-4">
          <div
            className="bg-slate-800/80 p-3 rounded-2xl border border-white/5 shadow-inner transition-colors group-hover:border-white/10"
            aria-hidden="true"
          >
            {React.cloneElement(icon, {
              className: "w-5 h-5 md:w-6 md:h-6 opacity-90",
            })}
          </div>
          <label
            className="font-bold text-slate-200 text-base md:text-lg tracking-wide"
            htmlFor={`slider-${label}`}
          >
            {label}
          </label>
        </div>
        <div className="text-right bg-slate-900/90 px-4 py-2 md:py-2.5 md:px-5 rounded-2xl border border-white/5 shadow-inner backdrop-blur-md">
          <span className="text-xl md:text-3xl font-black text-white font-mono tracking-tight">
            {value}
          </span>
          <span className="text-xs md:text-sm font-bold text-slate-500 ml-2">
            {unit}
          </span>
        </div>
      </div>
      <input
        id={`slider-${label}`}
        type="range"
        min="0"
        max={max}
        value={value}
        onChange={handleChange}
        className={`w-full h-2 md:h-3.5 rounded-full appearance-none cursor-pointer bg-slate-800 border border-white/5 shadow-inner focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 ${colorClass}`}
        aria-label={`${label} usage in ${unit}`}
      />
    </div>
  );
});

SliderControl.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
  setValue: PropTypes.func.isRequired,
  max: PropTypes.number.isRequired,
  unit: PropTypes.string.isRequired,
  icon: PropTypes.element.isRequired,
  colorClass: PropTypes.string.isRequired,
};
