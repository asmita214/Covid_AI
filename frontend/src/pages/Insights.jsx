import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import InsightCard from "../components/Cards/InsightCard";
import { getPredictions } from "../services/api";
import { generateInsights } from "../utils/generateInsights";

export default function Insights() {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    loadInsights();
  }, []);

  const loadInsights = async () => {
    setLoading(true);
    const data = await getPredictions();
    const ai = generateInsights(data);
    setInsights(ai);
    setLoading(false);
  };

  const filters = ["All", "Trend", "Risk", "Opportunity", "Performance"];

  const filtered =
    activeFilter === "All"
      ? insights
      : insights.filter((i) => i.type === activeFilter);

  return (
    <div className="flex bg-background min-h-screen">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <div className="p-6 space-y-6">

          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#1D9E75" }}>
                <span className="text-white text-lg">🧠</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">AI Insights</h1>
                <p className="text-sm text-gray-400">Powered by predictive analytics</p>
              </div>
              <span className="ml-2 text-xs font-medium px-3 py-1 rounded-full" style={{ background: "#E1F5EE", color: "#0F6E56" }}>
                Live
              </span>
            </div>
            <button
              onClick={loadInsights}
              className="flex items-center gap-2 text-sm text-gray-500 border border-gray-200 rounded-lg px-4 py-2 hover:bg-gray-50 transition"
            >
              🔄 Refresh
            </button>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Total Insights", value: insights.length, color: "#1D9E75", bg: "#E1F5EE" },
              { label: "Risks Detected", value: insights.filter(i => i.type === "Risk").length, color: "#A32D2D", bg: "#FCEBEB" },
              { label: "Opportunities", value: insights.filter(i => i.type === "Opportunity").length, color: "#185FA5", bg: "#E6F1FB" },
              { label: "Avg Confidence", value: insights.length ? Math.round(insights.reduce((s, i) => s + (i.confidence || 0), 0) / insights.length) + "%" : "—", color: "#854F0B", bg: "#FAEEDA" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl border border-gray-100 p-4 relative overflow-hidden"
                style={{ borderTop: `3px solid ${stat.color}` }}
              >
                <div className="text-2xl font-bold tracking-tight" style={{ color: stat.color }}>
                  {loading ? "..." : stat.value}
                </div>
                <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Filter Chips */}
          <div className="flex gap-2 flex-wrap">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="text-xs font-medium px-4 py-1.5 rounded-full border transition"
                style={
                  activeFilter === f
                    ? { background: "#1D9E75", color: "#fff", borderColor: "#1D9E75" }
                    : { background: "#fff", color: "#6b7280", borderColor: "#e5e7eb" }
                }
              >
                {f}
              </button>
            ))}
          </div>

          {/* Timestamp */}
          <p className="text-xs text-gray-300 font-mono -mt-2">
            {insights.length > 0 && !loading ? `${filtered.length} insight${filtered.length !== 1 ? "s" : ""} shown` : ""}
          </p>

          {/* Cards Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-48 rounded-2xl bg-gray-100 animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <div className="text-4xl mb-3">🔍</div>
              <p className="text-sm">No insights found for this filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((insight, i) => (
                <InsightCard key={i} insight={insight} />
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}