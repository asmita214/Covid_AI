export function generateInsights(data) {
  if (!data || data.length === 0) return [];

  const insights = [];

  const growth =
    ((data[data.length - 1] - data[0]) / data[0]) * 100;

  const peak = Math.max(...data);

  // Insight 1
  if (growth > 5) {
    insights.push(
      "Cases are expected to increase significantly over the next few days."
    );
  } else if (growth < -5) {
    insights.push(
      "Cases are likely to decline, indicating possible control over spread."
    );
  } else {
    insights.push(
      "Cases are relatively stable with no major spikes expected."
    );
  }

  // Insight 2
  insights.push(
    `Peak predicted cases may reach around ${Math.round(peak)}.`
  );

  return insights;
}