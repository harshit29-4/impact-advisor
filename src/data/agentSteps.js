// ============================================================
// AGENT WORKFLOW STEP DEFINITIONS
// ============================================================
// These define the visual steps shown in the Agent Workflow page.
// Each step represents what the AI agent does autonomously.
// ============================================================

export const agentSteps = [
  {
    id: 1,
    title: 'Ingest Feedback',
    description: 'Collecting feedback from Play Store, Support Tickets, Social Media, and NPS Surveys',
    detail: 'The agent connects to 4 data sources and pulls in all new feedback since the last run. Each piece of feedback is tagged with its source, timestamp, and user metadata.',
    icon: '📥',
    status: 'completed',
    duration: '2.3s',
    stats: { processed: 523, sources: 4 },
    color: '#388BFD',
  },
  {
    id: 2,
    title: 'Generate Embeddings',
    description: 'Converting feedback text into vector representations for semantic search',
    detail: 'Each feedback text is converted into a 768-dimensional vector (embedding) using the Gemini Embedding API. Similar feedback will have similar vectors, enabling semantic clustering.',
    icon: '🧬',
    status: 'completed',
    duration: '8.7s',
    stats: { vectors: 523, dimensions: 768 },
    color: '#8B5CF6',
  },
  {
    id: 3,
    title: 'Cluster Issues',
    description: 'Grouping related feedback into issue clusters using semantic similarity',
    detail: 'Using cosine similarity on the embeddings, the agent groups feedback into clusters. For example, "payment fails" and "transaction error" end up in the same cluster even though they use different words.',
    icon: '🔗',
    status: 'completed',
    duration: '3.1s',
    stats: { clusters: 24, avgSize: 21.8 },
    color: '#22D3EE',
  },
  {
    id: 4,
    title: 'Score & Prioritize',
    description: 'Applying RICE framework to rank issues by business impact',
    detail: 'Each cluster is scored using RICE (Reach × Impact × Confidence ÷ Effort). The agent estimates Reach from feedback volume, Impact from sentiment severity, Confidence from data quality, and Effort from historical patterns.',
    icon: '📊',
    status: 'completed',
    duration: '1.5s',
    stats: { scored: 24, critical: 5 },
    color: '#F59E0B',
  },
  {
    id: 5,
    title: 'Route to Teams',
    description: 'Mapping prioritized issues to the responsible teams based on category',
    detail: 'Using the category-to-team mapping, the agent assigns each issue cluster to the most relevant team. Issues can be routed to multiple teams when they span boundaries (e.g., a payment UX issue goes to both Payments and Design).',
    icon: '🔀',
    status: 'completed',
    duration: '0.8s',
    stats: { teams: 5, assignments: 31 },
    color: '#10B981',
  },
  {
    id: 6,
    title: 'Generate Insights',
    description: 'Creating department-wise summaries and executive digest',
    detail: 'The agent uses the LLM to generate natural language summaries for each team, highlighting their top priorities, trending issues, and recommended actions. An executive summary is created for PMs.',
    icon: '📧',
    status: 'completed',
    duration: '4.2s',
    stats: { summaries: 6, recommendations: 15 },
    color: '#EC4899',
  },
];

export const departmentInsights = [
  {
    team: 'Engineering',
    icon: '⚙️',
    color: '#388BFD',
    summary: 'Critical performance regression detected in v3.2. App crash rate increased 340% on Android 12 devices. P95 API latency at 1.2s (SLA: 200ms).',
    topIssues: [
      { title: 'Android 12 Crash Spike', severity: 'critical', count: 47 },
      { title: 'API Latency Degradation', severity: 'critical', count: 38 },
      { title: 'Battery Drain in Background', severity: 'high', count: 29 },
    ],
    recommendation: 'Immediate hotfix needed for Android 12 crash. Recommend rolling back v3.2 cache optimization. Schedule performance sprint for next cycle.',
    trend: 'worsening',
  },
  {
    team: 'Payments',
    icon: '💳',
    color: '#22D3EE',
    summary: 'UPI transaction failure rate at 12% (target: <2%). HDFC refund pipeline delayed. 12 merchants reporting payout delays. Revenue at risk: ₹2.3L.',
    topIssues: [
      { title: 'UPI Payment Failures', severity: 'critical', count: 62 },
      { title: 'Refund SLA Breach (HDFC)', severity: 'critical', count: 34 },
      { title: 'Duplicate Charge Reports', severity: 'high', count: 18 },
    ],
    recommendation: 'Escalate UPI failures to NPCI. Set up dedicated refund reconciliation for HDFC. Add duplicate transaction detection middleware.',
    trend: 'worsening',
  },
  {
    team: 'Product Design',
    icon: '🎨',
    color: '#8B5CF6',
    summary: 'Navigation redesign receiving mixed feedback. KYC flow showing 40% drop-off at document upload. Strong demand for dark mode and accessibility features.',
    topIssues: [
      { title: 'KYC Drop-off at Upload', severity: 'high', count: 28 },
      { title: 'Navigation Confusion', severity: 'medium', count: 45 },
      { title: 'Accessibility Gaps', severity: 'medium', count: 22 },
    ],
    recommendation: 'Run A/B test on simplified KYC flow with camera auto-capture. Consider reverting to bottom nav for key actions. Prioritize screen reader audit.',
    trend: 'stable',
  },
  {
    team: 'Security & Compliance',
    icon: '🛡️',
    color: '#EF4444',
    summary: 'Active phishing campaign mimicking app notifications. API information disclosure vulnerability reported. DPDP Act compliance gap in data deletion.',
    topIssues: [
      { title: 'Phishing Campaign Active', severity: 'critical', count: 15 },
      { title: 'API Info Disclosure', severity: 'critical', count: 8 },
      { title: 'Missing 2FA Support', severity: 'high', count: 31 },
    ],
    recommendation: 'Issue user advisory about phishing. Patch API headers immediately. Fast-track 2FA implementation — it\'s the #1 security feature request.',
    trend: 'worsening',
  },
  {
    team: 'Customer Support',
    icon: '🎧',
    color: '#10B981',
    summary: 'Ticket volume up 23% WoW. Average first response time: 4.2 hours (SLA: 2 hours). Top contact reason: payment failures and refund status inquiries.',
    topIssues: [
      { title: 'Payment Failure Inquiries', severity: 'high', count: 89 },
      { title: 'Refund Status Requests', severity: 'medium', count: 67 },
      { title: 'Account Access Issues', severity: 'medium', count: 34 },
    ],
    recommendation: 'Create self-service refund tracker to reduce ticket volume. Add payment failure troubleshooting chatbot. Hire 3 additional L1 agents for peak coverage.',
    trend: 'worsening',
  },
];

export default { agentSteps, departmentInsights };
