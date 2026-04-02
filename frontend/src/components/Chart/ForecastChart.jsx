import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Area, AreaChart, ReferenceLine,
} from "recharts";
import { getNext7Days } from "../../utils/formatDate";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-xl px-4 py-3 text-sm shadow-lg border border-gray-100"
      style={{ background: "#fff", minWidth: 140 }}
    >
      <p className="text-gray-400 text-xs mb-1">{label}</p>
      <p className="font-bold text-gray-900" style={{ color: "#1a73e8" }}>
        {payload[0].value.toLocaleString()} cases
      </p>
    </div>
  );
};

export default function ForecastChart({ data }) {
  const dates = getNext7Days();

  const chartData = data.map((val, i) => ({
    date: dates[i],
    cases: Math.round(val),
  }));

  const maxVal = Math.max(...chartData.map((d) => d.cases));

  return (
    <div
      className="bg-white rounded-2xl p-6 border border-gray-100"
      style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-base font-semibold text-gray-900">7-Day Forecast</h2>
          <p className="text-xs text-gray-400 mt-0.5">Predicted case trajectory</p>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ background: "#1a73e8" }}
          />
          <span className="text-xs text-gray-400">Predicted cases</span>
        </div>
      </div>

      {/* Chart */}
      <div style={{ height: 280 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="caseGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1a73e8" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#1a73e8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: "#9ca3af" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#9ca3af" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}
              width={40}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#e5e7eb", strokeWidth: 1 }} />
            <ReferenceLine
              y={maxVal}
              stroke="#ef4444"
              strokeDasharray="4 4"
              strokeWidth={1}
              label={{ value: "Peak", position: "right", fontSize: 10, fill: "#ef4444" }}
            />
            <Area
              type="monotone"
              dataKey="cases"
              stroke="#1a73e8"
              strokeWidth={2.5}
              fill="url(#caseGradient)"
              dot={{ r: 4, fill: "#1a73e8", strokeWidth: 2, stroke: "#fff" }}
              activeDot={{ r: 6, fill: "#1a73e8", stroke: "#fff", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}