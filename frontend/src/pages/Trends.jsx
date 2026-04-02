import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Legend
} from "recharts";
import axios from "axios";

const COLORS = { "2020": "#EF9F27", "2021": "#E24B4A", "2022": "#1D9E75" };
const FILLS = { "2020": "rgba(239,159,39,0.10)", "2021": "rgba(226,75,74,0.10)", "2022": "rgba(29,158,117,0.10)" };
const BADGES = {
  "2020": { label: "Emerging", cls: "bg-amber-50 text-amber-700" },
  "2021": { label: "Critical", cls: "bg-red-50 text-red-700" },
  "2022": { label: "Stabilizing", cls: "bg-teal-50 text-teal-700" },
};
const PHASES = [
  { year: "2020", cls: "border-l-amber-400 bg-amber-50", titleCls: "text-amber-800", text: "First cases detected in Jan. National lockdown slowed early spread. Cases peaked in Sept at ~97K/day before easing." },
  { year: "2021", cls: "border-l-red-400 bg-red-50", titleCls: "text-red-800", text: "Devastating Delta wave peaking at ~414K/day in May. Healthcare infrastructure severely strained across all states." },
  { year: "2022", cls: "border-l-teal-400 bg-teal-50", titleCls: "text-teal-800", text: "Omicron triggered a brief Jan spike but faded quickly. Vaccination and natural immunity led to sustained stabilisation." },
];

const fmt = (n) => {
  if (!n && n !== 0) return "—";
  if (n >= 1e5) return (n / 1e5).toFixed(1) + "L";
  if (n >= 1e3) return (n / 1e3).toFixed(0) + "K";
  return n;
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-lg px-3 py-2 text-sm">
      <p className="text-gray-400 text-xs mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.color }} className="font-medium">
          {fmt(p.value)} cases
        </p>
      ))}
    </div>
  );
};

const YearChart = ({ yearData, year, view }) => {
  const formatted = yearData.map((d) => ({
    date: new Date(d.date).toLocaleDateString("en-IN", { month: "short", day: "numeric" }),
    cases: d.cases,
  }));
  const peak = Math.max(...yearData.map((d) => d.cases));
  const peakDay = yearData.find((d) => d.cases === peak);
  const peakLabel = peakDay
    ? new Date(peakDay.date).toLocaleDateString("en-IN", { month: "short", day: "numeric" })
    : "";

  if (view !== "all" && view !== year) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-bold text-xl text-gray-900" style={{ fontFamily: "'Syne', sans-serif" }}>
            {year}
          </p>
          <p className="text-xs text-gray-400 mt-0.5">
            {view === "all" ? BADGES[year].label : ""}
          </p>
        </div>
        <span className={`text-[10px] font-medium px-2.5 py-1 rounded-full ${BADGES[year].cls}`}>
          {BADGES[year].label}
        </span>
      </div>
      <ResponsiveContainer width="100%" height={140}>
        <LineChart data={formatted}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="date" hide />
          <YAxis
            tickFormatter={fmt}
            tick={{ fontSize: 10, fill: "#9ca3af" }}
            width={36}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="cases"
            stroke={COLORS[year]}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: COLORS[year] }}
          />
        </LineChart>
      </ResponsiveContainer>
      <p className="text-xs text-gray-400 mt-2">
        Peak <span className="text-gray-700 font-medium">{fmt(peak)}</span> on {peakLabel}
      </p>
    </div>
  );
};

export default function Trends() {
  const [data, setData] = useState({});
  const [view, setView] = useState("all");

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/india_trends");
      setData(res.data);
    } catch (e) {
      console.error("Failed to load trends", e);
    }
  };

  const peak2021 = data["2021"] ? Math.max(...data["2021"].map((d) => d.cases)) : null;
  const avg2020 = data["2020"]
    ? Math.round(data["2020"].reduce((a, b) => a + b.cases, 0) / data["2020"].length)
    : null;
  const avg2022 = data["2022"]
    ? Math.round(data["2022"].reduce((a, b) => a + b.cases, 0) / data["2022"].length)
    : null;

  const TABS = ["all", "2020", "2021", "2022"];

  return (
    <div className="flex bg-background min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <div className="p-6 space-y-6 max-w-6xl">
          {/* Header */}
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="text-2xl">🇮🇳</span>
              <h1
                className="text-3xl font-bold text-gray-900"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                India — Pandemic Evolution
              </h1>
            </div>
            <p className="text-sm text-gray-400 ml-9">Daily case trends · 2020–2022</p>
          </div>

          {/* KPI row */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Peak single day", value: fmt(peak2021), sub: "May 2021", subCls: "text-red-500" },
              { label: "2020 avg / day", value: fmt(avg2020), sub: "Initial spread", subCls: "text-amber-500" },
              { label: "2022 avg / day", value: fmt(avg2022), sub: "Recovery phase", subCls: "text-teal-600" },
            ].map((k) => (
              <div key={k.label} className="bg-gray-50 rounded-xl p-4">
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">{k.label}</p>
                <p
                  className="text-2xl font-bold text-gray-900"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {k.value || "—"}
                </p>
                <p className={`text-xs mt-0.5 ${k.subCls}`}>{k.sub}</p>
              </div>
            ))}
          </div>

          {/* Tab switcher */}
          <div className="flex gap-2">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setView(t)}
                className={`text-xs px-4 py-1.5 rounded-full border transition-all ${
                  view === t
                    ? "bg-gray-900 text-white border-transparent"
                    : "bg-transparent text-gray-500 border-gray-200 hover:border-gray-400"
                }`}
              >
                {t === "all" ? "All years" : t}
              </button>
            ))}
          </div>

          {/* Charts grid */}
          <div className={`grid gap-4 ${view === "all" ? "grid-cols-1 md:grid-cols-3" : "grid-cols-1 md:grid-cols-2"}`}>
            {["2020", "2021", "2022"].map((yr) =>
              data[yr] ? (
                <YearChart key={yr} yearData={data[yr]} year={yr} view={view} />
              ) : null
            )}
          </div>

          {/* Phase analysis */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <h2
              className="font-semibold text-base text-gray-900 mb-4"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Phase analysis
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 rounded-xl overflow-hidden border border-gray-100">
              {PHASES.map((p) => (
                <div key={p.year} className={`border-l-4 p-4 ${p.cls}`}>
                  <p className={`text-xs font-bold mb-1 ${p.titleCls}`}>{p.year}</p>
                  <p className="text-xs text-gray-600 leading-relaxed">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}