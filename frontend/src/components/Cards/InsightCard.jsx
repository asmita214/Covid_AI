const TYPE_STYLES = {
  Trend:       { badge: { background: "#E1F5EE", color: "#0F6E56" }, accent: "#1D9E75" },
  Risk:        { badge: { background: "#FCEBEB", color: "#A32D2D" }, accent: "#D85A30" },
  Opportunity: { badge: { background: "#E6F1FB", color: "#185FA5" }, accent: "#378ADD" },
  Performance: { badge: { background: "#FAEEDA", color: "#854F0B" }, accent: "#EF9F27" },
};

const FALLBACK = { badge: { background: "#F3F4F6", color: "#6B7280" }, accent: "#9CA3AF" };

export default function InsightCard({ insight = {}, text }) {

  // Support both new shape { type, title, text, confidence, meta }
  // and legacy shape where insight is just a string (text prop)
  const isLegacy = typeof insight === "string" || (!insight.title && text);
  const body     = isLegacy ? (text || insight) : (insight.text || insight.body || "");
  const title    = isLegacy ? "AI Insight" : (insight.title || "Insight");
  const type     = isLegacy ? "Trend" : (insight.type || "Trend");
  const conf     = insight.confidence ? `${insight.confidence}%` : null;
  const meta     = insight.meta || null;

  const styles = TYPE_STYLES[type] || FALLBACK;

  return (
    <div
      className="bg-white rounded-2xl border border-gray-100 p-6 relative overflow-hidden flex flex-col gap-3 hover:-translate-y-0.5 transition-transform duration-150"
      style={{ borderLeft: `3px solid ${styles.accent}` }}
    >
      {/* Top row */}
      <div className="flex items-center justify-between">
        <span
          className="text-xs font-medium px-3 py-1 rounded-full"
          style={styles.badge}
        >
          {type}
        </span>
        {conf && (
          <span className="text-xs font-mono text-gray-300">
            Confidence: {conf}
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="text-sm font-semibold text-gray-800 leading-snug">
        {title}
      </h3>

      {/* Body */}
      <p className="text-sm text-gray-500 leading-relaxed flex-1">
        {body}
      </p>

      {/* Footer */}
      {meta && (
        <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs font-mono text-gray-300">{meta}</span>
        </div>
      )}
    </div>
  );
}