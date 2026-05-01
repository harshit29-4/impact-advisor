// RAG Engine — Simulated Retrieval-Augmented Generation pipeline
// In production, this would use real embeddings + vector DB + LLM

const ragResponses = {
  'payment': {
    summary: 'Payment issues are the #1 concern with 62 reports of UPI failures, 34 refund delays, and 18 duplicate charges. HDFC bank transactions show a specific pattern of refund SLA breaches.',
    recommendations: [
      'Escalate UPI server timeout (PAY_502) to NPCI for resolution',
      'Set up dedicated refund reconciliation pipeline for HDFC transactions',
      'Implement duplicate transaction detection middleware before payment processing',
      'Add real-time payment status tracking for users',
    ],
    relatedClusters: ['UPI Payment Failures', 'Refund Processing Delays', 'Duplicate Charges'],
  },
  'performance': {
    summary: 'Performance regression in v3.2 caused a 340% increase in crash rates on Android 12 devices. P95 API latency degraded from 200ms to 1.2s. Battery drain reports up 45% MoM.',
    recommendations: [
      'Rollback v3.2 cache optimization on Android 12 as emergency hotfix',
      'Profile API endpoints to identify latency bottleneck — likely database query optimization needed',
      'Implement background job throttling to reduce battery consumption',
      'Set up synthetic monitoring for crash rate and latency SLAs',
    ],
    relatedClusters: ['App Crash on Android 12+', 'API Latency Issues', 'Battery Drain'],
  },
  'ux': {
    summary: 'Navigation redesign receiving mixed feedback. 40% drop-off at KYC document upload step. Strong user demand for dark mode (1,234 social engagements) and better accessibility.',
    recommendations: [
      'A/B test simplified KYC flow with camera auto-capture to reduce drop-off',
      'Prioritize dark mode implementation — highest engagement feature request',
      'Conduct screen reader audit across all critical user flows',
      'Consider reverting to bottom navigation for key actions based on user confusion reports',
    ],
    relatedClusters: ['KYC Flow Drop-off', 'Navigation Redesign Issues', 'Dark Mode Request'],
  },
  'security': {
    summary: 'Active phishing campaign targeting users. API information disclosure vulnerability discovered. Missing 2FA is the #1 security feature request with 31 mentions.',
    recommendations: [
      'Issue immediate user advisory about phishing campaign via push notification',
      'Patch API endpoint to remove email from response headers (OWASP fix)',
      'Fast-track 2FA implementation — start with TOTP, then add hardware key support',
      'Implement self-serve data deletion to comply with DPDP Act',
    ],
    relatedClusters: ['Phishing Attacks', 'API Security Vulnerability', 'Missing 2FA'],
  },
  'features': {
    summary: 'Top feature requests: budget tracking, recurring payments, and multi-language support. Export/CSV functionality needed for tax compliance. Savings goals feature has high engagement.',
    recommendations: [
      'Prioritize recurring payments — high reach, low effort, immediate user value',
      'Add CSV export for transaction history before tax season',
      'Plan budget tracking as a Q3 initiative — requires analytics infrastructure',
      'Add Hindi language support as first step toward multi-language',
    ],
    relatedClusters: ['Recurring Payments', 'Budget Tracking', 'Export & Reporting'],
  },
};

// Simulated chat responses for "Ask the Agent" feature
const chatResponses = [
  { query: /payment|pay|upi|transaction/i, response: ragResponses.payment.summary + '\n\nTop recommendation: ' + ragResponses.payment.recommendations[0] },
  { query: /crash|slow|performance|battery|lag/i, response: ragResponses.performance.summary + '\n\nTop recommendation: ' + ragResponses.performance.recommendations[0] },
  { query: /ui|ux|design|navigation|dark mode|accessibility/i, response: ragResponses.ux.summary + '\n\nTop recommendation: ' + ragResponses.ux.recommendations[0] },
  { query: /security|phishing|2fa|hack|privacy/i, response: ragResponses.security.summary + '\n\nTop recommendation: ' + ragResponses.security.recommendations[0] },
  { query: /feature|budget|recurring|export|language/i, response: ragResponses.features.summary + '\n\nTop recommendation: ' + ragResponses.features.recommendations[0] },
  { query: /team|workload|capacity|assign/i, response: 'Team workload analysis: Engineering is at 78% capacity with 2 critical issues. Payments team is overloaded at 92% with the UPI failure crisis. Security team has critical phishing and vulnerability items. Consider cross-team support from Product Design (currently at 45% capacity).' },
  { query: /priority|rice|score|rank/i, response: 'Top 3 priorities by RICE score:\n1. UPI Payment Failures (RICE: 8,420) — P0 Critical\n2. App Crash on Android 12+ (RICE: 6,230) — P0 Critical\n3. Refund Processing Delays (RICE: 4,890) — P0 Critical\n\nAll three need immediate sprint allocation.' },
  { query: /trend|week|month|time/i, response: 'Trending this week:\n📈 Payment failures up 34% (correlates with HDFC gateway issues)\n📈 Crash reports up 340% (v3.2 regression)\n📉 UX complaints down 12% (bottom nav rollout helping)\n📈 Security concerns up 67% (phishing campaign)\n\nOverall sentiment score: -0.31 (declining)' },
];

export function queryRAG(question) {
  const match = chatResponses.find(r => r.query.test(question));
  if (match) return match.response;
  return `Based on analysis of ${523} feedback items across 4 sources:\n\nThe most pressing issues are in Payments (UPI failures, refund delays) and Performance (Android 12 crashes, API latency). I recommend focusing your next sprint on these critical items.\n\nCould you be more specific? Try asking about: payments, performance, security, UX, features, team workload, or priorities.`;
}

export function getCategoryInsight(category) {
  return ragResponses[category] || null;
}

export { ragResponses };
export default { queryRAG, getCategoryInsight, ragResponses };
