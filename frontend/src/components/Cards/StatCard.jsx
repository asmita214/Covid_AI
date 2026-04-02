export default function StatCard({ title, value, change }) {
  const isPositive = change > 0;

  return (
    <div
      className="bg-white rounded-2xl p-5 border border-gray-100 hover:-translate-y-0.5 transition-all duration-200 relative overflow-hidden"
      style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}
    >
      {/* Top accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
        style={{ background: isPositive ? "#ef4444" : "#22c55e" }}
      />

      <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
        {title}
      </p>

      <div className="flex items-end justify-between">
        <span className="text-3xl font-bold tracking-tight text-gray-900">
          {value ?? "—"}
        </span>

        <div
          className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full"
          style={{
            background: isPositive ? "#fef2f2" : "#f0fdf4",
            color: isPositive ? "#dc2626" : "#16a34a",
          }}
        >
          <span>{isPositive ? "↑" : "↓"}</span>
          <span>{Math.abs(change)}%</span>
        </div>
      </div>

      <div
        className="mt-3 h-1 rounded-full"
        style={{ background: "#f3f4f6" }}
      >
        <div
          className="h-1 rounded-full transition-all duration-700"
          style={{
            width: `${Math.min(Math.abs(change) * 2, 100)}%`,
            background: isPositive ? "#ef4444" : "#22c55e",
          }}
        />
      </div>
    </div>
  );
}