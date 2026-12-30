const day = (n) => { const d = new Date(Date.now() - n * 86400000); return d.toISOString().split("T")[0]; };
function series(days, scale = 1) {
  const out = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    const wk = d.getDay() === 0 || d.getDay() === 6;
    const growth = 1 + (days - i) / days * 0.35;
    const base = i < 7 ? (560 + (7 - i) * 22 + (i % 3) * 28) * growth * scale : (wk ? 470 : 600) * growth * scale + ((i * 37) % 60);
    const ok = Math.round(base * 0.94), bad = Math.round(base * 0.06);
    out.push({ date: d.toISOString().split("T")[0], successful: ok, failed: bad });
  }
  return out;
}
// Each of the 12 active rules is checked against every email, and most rules match few of them.
const EMAILS = 6248;
// id, name, emails it matched, actions done
const rules = [
  ["r-03", "Archive newsletters", 1412, 2824],
  ["r-02", "Block cold outreach", 968, 2904],
  ["r-01", "Needs Response triage", 731, 731],
  ["r-06", "Receipts to Finance", 402, 804],
  ["r-04", "AI project drafts", 318, 318],
];
function analytics(u) {
  const off = +(u.searchParams.get("offset") || 0);
  const range = u.searchParams.get("dateRange") || "30d";
  const days = range === "7d" ? 7 : range === "90d" ? 90 : 30;
  const scale = off ? 0.8 : 1;
  const f = days / 30 * scale;
  const emails = Math.round(EMAILS * f), total = emails * 12, matched = Math.round(4367 * f);
  // The same days as before, sized so that they add up to the checks above.
  const shape = series(days), sum = shape.reduce((s, p) => s + p.successful + p.failed, 0);
  const ts = shape.map((p) => {
    const checks = Math.round(((p.successful + p.failed) / sum) * total);
    const ok = Math.round(checks * (matched / total));
    return { date: p.date, successful: ok, failed: checks - ok };
  });
  return {
    dateRange: "Last 30 Days",
    overview: { totalRules: 14, activeRules: 12, totalExecutions: total, successRate: Math.round((matched / total) * 100), emailsProcessed: emails, totalActions: Math.round(8940 * f) },
    executionBreakdown: { successful: matched, failed: total - matched },
    topRules: rules.map(([id, name, m, a]) => ({ id, name, executions: emails, matches: Math.round(m * f), successRate: Math.round((m * f / emails) * 100), actions: Math.round(a * f) })),
    rulesWithExecutions: 12,
    timeSeries: ts, timeSeriesTruncated: false,
    actionDistribution: [
      { type: "apply_label", count: Math.round(3114 * f) },
      { type: "archive", count: Math.round(2406 * f) },
      { type: "mark_read", count: Math.round(1187 * f) },
      { type: "assign_tracking_label", count: Math.round(1049 * f) },
      { type: "start_nudge", count: Math.round(612 * f) },
      { type: "draft_reply", count: Math.round(318 * f) },
      { type: "unsubscribe", count: Math.round(254 * f) },
    ],
    actionDistributionTruncated: false,
    actionsDoneOnly: true,
  };
}
export default {
  "/api/analytics": analytics,
  "/api/analytics/ai-usage": (u) => {
    const days = { "7d": 7, "90d": 90 }[u.searchParams.get("dateRange")] || 30;
    const f = days / 30;
    return {
      providerDistribution: [{ provider: "anthropic", count: Math.round(3110 * f), percentage: 64 }, { provider: "openai", count: Math.round(1750 * f), percentage: 36 }],
      byokDistribution: { byok: 0, platform: Math.round(4860 * f), byokPercentage: 0 },
      tokenTrends: series(days).map((p) => ({ date: p.date, promptTokens: p.successful * 420, completionTokens: p.successful * 200, totalTokens: p.successful * 620 })),
      costBreakdown: [
        { operation: "email_classification", cost: 6.42 * f, count: Math.round(3320 * f), percentage: 46 },
        { operation: "draft_generation", cost: 5.18 * f, count: Math.round(980 * f), percentage: 37 },
        { operation: "cold_email_detection", cost: 2.37 * f, count: Math.round(560 * f), percentage: 17 },
      ],
      totalCost: +(13.97 * f).toFixed(2),
      totalOperations: Math.round(4860 * f),
      totalTokens: Math.round(3_840_000 * f),
    };
  },
};
