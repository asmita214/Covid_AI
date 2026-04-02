import { useState } from "react";

const SCENARIOS = [
  { label: "Lockdown", value: -50, color: "#16a34a" },
  { label: "Normal",   value: 0,   color: "#1a73e8" },
  { label: "Surge",    value: 50,  color: "#dc2626" },
];

export default function SimulationPanel() {
  const [mobility, setMobility] = useState(0);

  const impactLabel =
    mobility < -20 ? "Strong containment" :
    mobility < 0   ? "Mild containment" :
    mobility === 0 ? "Baseline" :
    mobility < 20  ? "Mild spread" :
                     "High spread risk";

  const impactColor =
    mobility < -20 ? "#16a34a" :
    mobility < 0   ? "#22c55e" :
    mobility === 0 ? "#1a73e8" :
    mobility < 20  ? "#f59e0b" :
                     "#dc2626";

  const trackFill = mobility >= 0
    ? `linear-gradient(to right, #e5e7eb 50%, #fca5a5 ${50 + mobility}%)`
    : `linear-gradient(to right, #bbf7d0 ${50 + mobility}%, #e5e7eb 50%)`;

  return (
    <div
      className="bg-white rounded-2xl p-6 border border-gray-100 flex flex-col gap-5"
      style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}
    >
      {/* Header */}
      <div>
        <h2 className="text-base font-semibold text-gray-900">Simulation Panel</h2>
        <p className="text-xs text-gray-400 mt-0.5">Adjust parameters to model scenarios</p>
      </div>

      {/* Scenario Presets */}
      <div>
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
          Quick Scenarios
        </p>
        <div className="flex gap-2">
          {SCENARIOS.map((s) => (
            <button
              key={s.label}
              onClick={() => setMobility(s.value)}
              className="flex-1 text-xs font-medium py-2 rounded-lg border transition-all duration-150"
              style={
                mobility === s.value
                  ? { background: s.color, color: "#fff", borderColor: s.color }
                  : { background: "#f9fafb", color: "#6b7280", borderColor: "#e5e7eb" }
              }
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Slider */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <p className="text-xs font-medium text-gray-500">Mobility Impact</p>
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-full"
            style={{ background: `${impactColor}18`, color: impactColor }}
          >
            {mobility > 0 ? "+" : ""}{mobility}%
          </span>
        </div>

        <input
          type="range"
          min="-50"
          max="50"
          value={mobility}
          onChange={(e) => setMobility(Number(e.target.value))}
          className="w-full accent-blue-600"
          style={{ accentColor: impactColor }}
        />

        <div className="flex justify-between text-xs text-gray-300 mt-1">
          <span>−50%</span>
          <span>0</span>
          <span>+50%</span>
        </div>
      </div>

      {/* Impact Badge */}
      <div
        className="rounded-xl px-4 py-3 flex items-center gap-3"
        style={{ background: `${impactColor}10`, border: `1px solid ${impactColor}25` }}
      >
        <div
          className="w-2 h-2 rounded-full flex-shrink-0"
          style={{ background: impactColor }}
        />
        <div>
          <p className="text-xs font-semibold" style={{ color: impactColor }}>
            {impactLabel}
          </p>
          <p className="text-xs text-gray-400 mt-0.5">
            {Math.abs(mobility)}% {mobility >= 0 ? "increase" : "decrease"} in population movement
          </p>
        </div>
      </div>

      {/* Note */}
      <p className="text-xs text-gray-300 text-center">
        Visual simulation · does not affect model output
      </p>
    </div>
  );
}