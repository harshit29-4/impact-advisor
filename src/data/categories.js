// ============================================================
// CATEGORIES & TEAM MAPPING
// ============================================================
// This defines how issues map to departments/teams.
// Think of it like Jira's "Component" → "Team" mapping.
// ============================================================

export const issueCategories = [
  {
    id: 'payment',
    label: 'Payments',
    icon: '💳',
    color: '#388BFD',
    description: 'Transaction failures, refunds, payment methods',
    keywords: ['payment', 'pay', 'transaction', 'refund', 'upi', 'money', 'charged', 'debit', 'credit', 'bill', 'merchant', 'checkout'],
  },
  {
    id: 'performance',
    label: 'Performance',
    icon: '⚡',
    color: '#F59E0B',
    description: 'Speed, crashes, battery, memory usage',
    keywords: ['crash', 'slow', 'lag', 'battery', 'memory', 'load', 'speed', 'performance', 'hang', 'freeze', 'ANR', 'latency'],
  },
  {
    id: 'ux',
    label: 'User Experience',
    icon: '🎨',
    color: '#8B5CF6',
    description: 'Design, navigation, usability, accessibility',
    keywords: ['ui', 'ux', 'design', 'navigate', 'confusing', 'dark mode', 'font', 'icon', 'button', 'screen', 'layout', 'accessibility'],
  },
  {
    id: 'security',
    label: 'Security',
    icon: '🔒',
    color: '#EF4444',
    description: 'Authentication, data privacy, fraud, compliance',
    keywords: ['security', 'password', 'phishing', 'hack', '2fa', 'otp', 'biometric', 'privacy', 'data', 'fraud', 'vulnerability'],
  },
  {
    id: 'features',
    label: 'Feature Requests',
    icon: '✨',
    color: '#10B981',
    description: 'New capabilities, integrations, enhancements',
    keywords: ['feature', 'add', 'want', 'wish', 'please', 'missing', 'need', 'support', 'option', 'would be great'],
  },
];

export const teams = [
  {
    id: 'engineering',
    label: 'Engineering',
    icon: '⚙️',
    color: '#388BFD',
    lead: 'Arjun Mehta',
    members: 12,
    categories: ['performance', 'payment'],
    description: 'Backend infrastructure, API, and platform reliability',
  },
  {
    id: 'product-design',
    label: 'Product Design',
    icon: '🎨',
    color: '#8B5CF6',
    lead: 'Sneha Patel',
    members: 6,
    categories: ['ux', 'features'],
    description: 'User interface, experience design, and user research',
  },
  {
    id: 'payments',
    label: 'Payments Team',
    icon: '💳',
    color: '#22D3EE',
    lead: 'Vikram Joshi',
    members: 8,
    categories: ['payment'],
    description: 'Payment processing, settlements, and financial operations',
  },
  {
    id: 'security',
    label: 'Security & Compliance',
    icon: '🛡️',
    color: '#EF4444',
    lead: 'Kavya Unnikrishnan',
    members: 5,
    categories: ['security'],
    description: 'Application security, data protection, and regulatory compliance',
  },
  {
    id: 'support',
    label: 'Customer Support',
    icon: '🎧',
    color: '#10B981',
    lead: 'Priya Sharma',
    members: 15,
    categories: ['payment', 'ux', 'features'],
    description: 'User-facing support, escalation management, and feedback triage',
  },
];

export const severityLevels = [
  { id: 'critical', label: 'Critical', color: '#EF4444', icon: '🔴', weight: 4, description: 'Service outage or data loss affecting many users' },
  { id: 'high', label: 'High', color: '#F59E0B', icon: '🟠', weight: 3, description: 'Major functionality broken for a segment of users' },
  { id: 'medium', label: 'Medium', color: '#388BFD', icon: '🔵', weight: 2, description: 'Feature not working as expected, workaround exists' },
  { id: 'low', label: 'Low', color: '#10B981', icon: '🟢', weight: 1, description: 'Minor cosmetic issue or edge case' },
];

// Map category to primary team
export const categoryTeamMap = {
  payment: 'payments',
  performance: 'engineering',
  ux: 'product-design',
  security: 'security',
  features: 'product-design',
};

export default { issueCategories, teams, severityLevels, categoryTeamMap };
