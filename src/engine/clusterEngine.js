// ============================================================
// CLUSTER ENGINE — Groups related feedback together
// ============================================================
// In a real RAG system, we'd use embedding similarity to cluster.
// Here we simulate clustering using category + keyword matching,
// producing results that look exactly like real clustering output.
// ============================================================

import { feedbackData } from '../data/feedbackData';
import { issueCategories } from '../data/categories';
import { calculateRICE, getPriorityTier } from './riceScorer';

// Pre-defined cluster titles that represent real issue groups
const clusterDefinitions = {
  payment: [
    { title: 'UPI Payment Failures', keywords: ['upi', 'payment', 'fail', 'error', 'transaction', 'stuck'] },
    { title: 'Refund Processing Delays', keywords: ['refund', 'money back', 'return', 'delayed', 'waiting'] },
    { title: 'Duplicate Charges', keywords: ['duplicate', 'charged twice', 'double', 'extra charge'] },
    { title: 'Payment Method Limitations', keywords: ['credit card', 'payment method', 'option', 'international'] },
    { title: 'Merchant Payout Issues', keywords: ['merchant', 'payout', 'settlement', 'vendor'] },
  ],
  performance: [
    { title: 'App Crash on Android 12+', keywords: ['crash', 'anr', 'force close', 'stop working'] },
    { title: 'Slow App Loading', keywords: ['slow', 'load', 'splash', 'forever', 'speed'] },
    { title: 'Battery Drain', keywords: ['battery', 'drain', 'background', 'power', 'heat'] },
    { title: 'API Latency Issues', keywords: ['latency', 'response time', 'api', 'server'] },
  ],
  ux: [
    { title: 'Navigation Redesign Issues', keywords: ['navigate', 'confus', 'find', 'lost', 'tab', 'menu'] },
    { title: 'Dark Mode Request', keywords: ['dark mode', 'night', 'theme', 'eye'] },
    { title: 'KYC Flow Drop-off', keywords: ['kyc', 'verification', 'document', 'upload', 'identity'] },
    { title: 'Accessibility Gaps', keywords: ['accessibility', 'screen reader', 'font size', 'elderly'] },
    { title: 'Onboarding Complexity', keywords: ['onboarding', 'sign up', 'register', 'first time'] },
  ],
  security: [
    { title: 'Phishing Attacks', keywords: ['phishing', 'fake', 'scam', 'fraud', 'impersonat'] },
    { title: 'Missing 2FA', keywords: ['2fa', 'two factor', 'authentication', 'security feature'] },
    { title: 'Session Management', keywords: ['session', 'expire', 'logout', 'login', 'unauthorized'] },
    { title: 'Data Privacy Concerns', keywords: ['privacy', 'data', 'dpdp', 'deletion', 'personal'] },
    { title: 'API Security Vulnerability', keywords: ['vulnerability', 'api', 'endpoint', 'disclosure', 'owasp'] },
  ],
  features: [
    { title: 'Budget Tracking', keywords: ['budget', 'spending', 'limit', 'category', 'track'] },
    { title: 'Recurring Payments', keywords: ['recurring', 'auto', 'scheduled', 'monthly', 'rent'] },
    { title: 'Export & Reporting', keywords: ['export', 'csv', 'excel', 'report', 'tax'] },
    { title: 'Multi-language Support', keywords: ['language', 'hindi', 'regional', 'translation'] },
    { title: 'Savings & Goals', keywords: ['saving', 'goal', 'target', 'invest'] },
  ],
};

/**
 * Cluster feedback into issue groups.
 * Returns an array of clusters, each with a title, category, and items.
 */
export function clusterFeedback(data = feedbackData) {
  const clusters = [];

  Object.entries(clusterDefinitions).forEach(([category, definitions]) => {
    const categoryItems = data.filter(item => item.category === category);

    definitions.forEach(def => {
      // Find feedback matching this cluster's keywords
      const matchingItems = categoryItems.filter(item =>
        def.keywords.some(kw => item.text.toLowerCase().includes(kw))
      );

      if (matchingItems.length > 0) {
        const categoryInfo = issueCategories.find(c => c.id === category);
        const rice = calculateRICE({ items: matchingItems, category });
        const priority = getPriorityTier(rice.score);

        clusters.push({
          id: `CLU-${clusters.length + 1}`,
          title: def.title,
          category,
          categoryLabel: categoryInfo?.label || category,
          categoryIcon: categoryInfo?.icon || '📌',
          categoryColor: categoryInfo?.color || '#888',
          items: matchingItems,
          count: matchingItems.length,
          sentiment: {
            positive: matchingItems.filter(i => i.sentiment === 'positive').length,
            negative: matchingItems.filter(i => i.sentiment === 'negative').length,
            neutral: matchingItems.filter(i => i.sentiment === 'neutral').length,
          },
          sources: [...new Set(matchingItems.map(i => i.source))],
          rice,
          priority,
          // Simulated embedding centroid (for visualization)
          embedding: Array.from({ length: 5 }, () => Math.random()),
        });
      }
    });
  });

  // Sort by RICE score (highest first)
  clusters.sort((a, b) => b.rice.score - a.rice.score);

  return clusters;
}

/**
 * Get cluster summary statistics.
 */
export function getClusterStats(clusters) {
  return {
    totalClusters: clusters.length,
    criticalCount: clusters.filter(c => c.priority.tier === 'P0').length,
    highCount: clusters.filter(c => c.priority.tier === 'P1').length,
    mediumCount: clusters.filter(c => c.priority.tier === 'P2').length,
    lowCount: clusters.filter(c => c.priority.tier === 'P3').length,
    totalFeedback: clusters.reduce((sum, c) => sum + c.count, 0),
    avgClusterSize: Math.round(clusters.reduce((sum, c) => sum + c.count, 0) / clusters.length),
  };
}

export default { clusterFeedback, getClusterStats };
