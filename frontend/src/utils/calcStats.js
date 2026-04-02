export function calculateStats(data) {
  if (!data || data.length === 0) return null;

  const peak = Math.max(...data);

  const avg =
    data.reduce((sum, val) => sum + val, 0) / data.length;

  const growth =
    ((data[data.length - 1] - data[0]) / data[0]) * 100;

  return {
    peak: Math.round(peak),
    avg: Math.round(avg),
    growth: growth.toFixed(2)
  };
}