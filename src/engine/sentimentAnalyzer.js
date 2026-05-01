// ============================================================
// SENTIMENT ANALYZER
// ============================================================
// Analyzes the sentiment distribution of feedback data.
// In a real system, this would use an NLP model or LLM.
// Here we use the pre-tagged sentiment from our data.
// ============================================================

/**
 * Analyze sentiment across all feedback.
 * Returns distribution, trends, and per-category breakdown.
 */
export function analyzeSentiment(feedbackItems) {
  const total = feedbackItems.length;
  
  const distribution = {
    positive: feedbackItems.filter(f => f.sentiment === 'positive').length,
    negative: feedbackItems.filter(f => f.sentiment === 'negative').length,
    neutral: feedbackItems.filter(f => f.sentiment === 'neutral').length,
  };

  // Calculate sentiment score: -1 (all negative) to +1 (all positive)
  const sentimentScore = total > 0
    ? ((distribution.positive - distribution.negative) / total).toFixed(2)
    : 0;

  // Per-category sentiment
  const categories = [...new Set(feedbackItems.map(f => f.category))];
  const byCategory = {};
  categories.forEach(cat => {
    const catItems = feedbackItems.filter(f => f.category === cat);
    byCategory[cat] = {
      positive: catItems.filter(f => f.sentiment === 'positive').length,
      negative: catItems.filter(f => f.sentiment === 'negative').length,
      neutral: catItems.filter(f => f.sentiment === 'neutral').length,
      total: catItems.length,
      score: catItems.length > 0
        ? ((catItems.filter(f => f.sentiment === 'positive').length - catItems.filter(f => f.sentiment === 'negative').length) / catItems.length).toFixed(2)
        : 0,
    };
  });

  // Per-source sentiment
  const sources = [...new Set(feedbackItems.map(f => f.source))];
  const bySource = {};
  sources.forEach(src => {
    const srcItems = feedbackItems.filter(f => f.source === src);
    bySource[src] = {
      positive: srcItems.filter(f => f.sentiment === 'positive').length,
      negative: srcItems.filter(f => f.sentiment === 'negative').length,
      neutral: srcItems.filter(f => f.sentiment === 'neutral').length,
      total: srcItems.length,
    };
  });

  // Weekly trend (last 12 weeks)
  const weeklyTrend = generateWeeklyTrend(feedbackItems);

  return {
    total,
    distribution,
    percentages: {
      positive: total > 0 ? Math.round((distribution.positive / total) * 100) : 0,
      negative: total > 0 ? Math.round((distribution.negative / total) * 100) : 0,
      neutral: total > 0 ? Math.round((distribution.neutral / total) * 100) : 0,
    },
    sentimentScore: parseFloat(sentimentScore),
    byCategory,
    bySource,
    weeklyTrend,
  };
}

/**
 * Generate weekly sentiment trend data for charts.
 */
function generateWeeklyTrend(feedbackItems) {
  const weeks = [];
  const now = new Date('2026-05-01');

  for (let i = 11; i >= 0; i--) {
    const weekStart = new Date(now);
    weekStart.setDate(weekStart.getDate() - (i * 7 + 7));
    const weekEnd = new Date(now);
    weekEnd.setDate(weekEnd.getDate() - (i * 7));

    const weekItems = feedbackItems.filter(f => {
      const date = new Date(f.date);
      return date >= weekStart && date < weekEnd;
    });

    const weekLabel = `W${12 - i}`;
    weeks.push({
      week: weekLabel,
      date: weekStart.toISOString().split('T')[0],
      positive: weekItems.filter(f => f.sentiment === 'positive').length,
      negative: weekItems.filter(f => f.sentiment === 'negative').length,
      neutral: weekItems.filter(f => f.sentiment === 'neutral').length,
      total: weekItems.length,
    });
  }

  return weeks;
}

/**
 * Get sentiment badge color
 */
export function getSentimentColor(sentiment) {
  switch (sentiment) {
    case 'positive': return '#10B981';
    case 'negative': return '#EF4444';
    case 'neutral': return '#F59E0B';
    default: return '#8B949E';
  }
}

export function getSentimentEmoji(sentiment) {
  switch (sentiment) {
    case 'positive': return '😊';
    case 'negative': return '😤';
    case 'neutral': return '😐';
    default: return '❓';
  }
}

export default { analyzeSentiment, getSentimentColor, getSentimentEmoji };
