// ============================================================
// RICE SCORING ENGINE
// ============================================================
// RICE = (Reach × Impact × Confidence) / Effort
//
// This is the prioritization framework PMs use to decide
// what to work on first. Higher score = higher priority.
//
// In a real system, these values would come from analytics
// and PM estimates. Here we calculate them from feedback data.
// ============================================================

import { feedbackData } from '../data/feedbackData';
import { issueCategories } from '../data/categories';

/**
 * Calculate the RICE score for an issue cluster.
 * 
 * @param {Object} cluster - A group of related feedback
 * @param {string} cluster.category - Issue category (payment, ux, etc.)
 * @param {Array} cluster.items - Array of feedback items in this cluster
 * @param {string} cluster.title - Cluster title
 * @returns {Object} RICE breakdown with final score
 */
export function calculateRICE(cluster) {
  const { items, category } = cluster;

  // ── REACH ──
  // How many users are affected?
  // We estimate from: feedback volume + social engagement
  const uniqueUsers = new Set(items.map(i => i.user)).size;
  const socialEngagement = items
    .filter(i => i.source === 'social')
    .reduce((sum, i) => sum + (i.metadata?.likes || 0) + (i.metadata?.retweets || 0), 0);
  
  // Scale reach to a 1-10000 range (representing affected users per quarter)
  const reach = Math.round(uniqueUsers * 150 + socialEngagement * 2);

  // ── IMPACT ──
  // How severely does this affect users? (Scale: 0.5, 1, 2, 3)
  // 3 = Massive (can't use the product)
  // 2 = High (major inconvenience)
  // 1 = Medium (noticeable but manageable)
  // 0.5 = Low (minor annoyance)
  const negativeRatio = items.filter(i => i.sentiment === 'negative').length / items.length;
  const avgRating = items
    .filter(i => i.rating !== undefined)
    .reduce((sum, i, _, arr) => sum + i.rating / arr.length, 0);
  const hasCritical = items.some(i => i.metadata?.priority === 'critical');

  let impact;
  if (hasCritical || (negativeRatio > 0.8 && avgRating < 2)) {
    impact = 3;
  } else if (negativeRatio > 0.6 || avgRating < 3) {
    impact = 2;
  } else if (negativeRatio > 0.3) {
    impact = 1;
  } else {
    impact = 0.5;
  }

  // ── CONFIDENCE ──
  // How confident are we in these estimates? (50% - 100%)
  // More data points = higher confidence
  const dataPoints = items.length;
  const sourceVariety = new Set(items.map(i => i.source)).size;
  
  let confidence;
  if (dataPoints > 30 && sourceVariety >= 3) {
    confidence = 0.95;
  } else if (dataPoints > 15 && sourceVariety >= 2) {
    confidence = 0.80;
  } else if (dataPoints > 5) {
    confidence = 0.65;
  } else {
    confidence = 0.50;
  }

  // ── EFFORT ──
  // How many person-months to address? (0.5 - 6)
  // Estimated based on category complexity
  const effortMap = {
    payment: 3,
    performance: 2.5,
    ux: 2,
    security: 4,
    features: 1.5,
  };
  const effort = effortMap[category] || 2;

  // ── CALCULATE FINAL SCORE ──
  const score = Math.round((reach * impact * confidence) / effort);

  return {
    reach,
    impact,
    confidence: Math.round(confidence * 100),
    effort,
    score,
    // Human-readable labels
    impactLabel: impact === 3 ? 'Massive' : impact === 2 ? 'High' : impact === 1 ? 'Medium' : 'Low',
    confidenceLabel: confidence >= 0.8 ? 'High' : confidence >= 0.6 ? 'Medium' : 'Low',
    effortLabel: effort >= 3 ? 'High' : effort >= 2 ? 'Medium' : 'Low',
  };
}

/**
 * Score all issue clusters and return sorted by RICE score.
 */
export function scoreAllClusters(clusters) {
  return clusters
    .map(cluster => ({
      ...cluster,
      rice: calculateRICE(cluster),
    }))
    .sort((a, b) => b.rice.score - a.rice.score);
}

/**
 * Get priority tier based on RICE score.
 */
export function getPriorityTier(score) {
  if (score >= 5000) return { tier: 'P0', label: 'Critical', color: '#EF4444' };
  if (score >= 2000) return { tier: 'P1', label: 'High', color: '#F59E0B' };
  if (score >= 500) return { tier: 'P2', label: 'Medium', color: '#388BFD' };
  return { tier: 'P3', label: 'Low', color: '#10B981' };
}

export default { calculateRICE, scoreAllClusters, getPriorityTier };
