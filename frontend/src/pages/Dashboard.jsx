import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/Cards/StatCard";
import InsightCard from "../components/Cards/InsightCard";
import ForecastChart from "../components/Chart/ForecastChart";
import SimulationPanel from "../components/Controls/SimulationPanel";
import { getPredictions } from "../services/api";
import { calculateStats } from "../utils/calcStats";
import { generateInsights } from "../utils/generateInsights";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    setLoading(true);
    const res = await getPredictions();
    setData(res);
    setLoading(false);
  };

  const stats = calculateStats(data);
  const insights = generateInsights(data);

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />

        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* HEADER */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-sm flex-shrink-0"
                style={{ background: "linear-gradient(135deg, #0f4c81 0%, #1a73e8 100%)" }}
              >
                🦠
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                    COVID Intelligence
                  </h1>
                  <span
                    className="text-xs font-semibold px-2 py-0.5 rounded-full"
                    style={{ background: "#e8f0fe", color: "#1a73e8" }}
                  >
                    AI
                  </span>
                </div>
                <p className="text-sm text-gray-400 mt-0.5">
                  Epidemic prediction & real-time analysis
                </p>
              </div>
            </div>

            <button
              onClick={handlePredict}
              disabled={loading}
              className="relative flex items-center gap-2 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ background: loading ? "#6b7280" : "linear-gradient(135deg, #0f4c81 0%, #1a73e8 100%)" }}
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Running Model...
                </>
              ) : (
                <>
                  <span>▶</span>
                  Run Prediction
                </>
              )}
            </button>
          </div>

          {/* STATS */}
          {stats && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <StatCard title="Predicted Peak" value={stats.peak} change={stats.growth} />
              <StatCard title="Avg Cases (7d)" value={stats.avg} change={-stats.growth} />
              <StatCard title="Growth Rate" value={`${stats.growth}%`} change={stats.growth} />
            </div>
          )}

          {/* Empty state before prediction */}
          {data.length === 0 && !loading && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div
                className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl mb-5 shadow-sm"
                style={{ background: "#e8f0fe" }}
              >
                📡
              </div>
              <h3 className="text-lg font-semibold text-gray-700 mb-1">No prediction data yet</h3>
              <p className="text-sm text-gray-400 max-w-xs">
                Click <span className="font-medium text-blue-600">Run Prediction</span> to fetch AI-generated epidemic forecasts.
              </p>
            </div>
          )}

          {/* MAIN GRID */}
          {data.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2">
                <ForecastChart data={data} />
              </div>
              <SimulationPanel />
            </div>
          )}

          {/* INSIGHTS */}
          {insights.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-base font-semibold text-gray-800">AI Insights</h2>
                <span
                  className="text-xs font-medium px-2 py-0.5 rounded-full"
                  style={{ background: "#e8f0fe", color: "#1a73e8" }}
                >
                  {insights.length}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {insights.map((text, i) => (
                  <InsightCard key={i} text={text} />
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}