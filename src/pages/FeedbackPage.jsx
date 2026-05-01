// Feedback Feed Page — browse all feedback from all sources
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { GlassCard, PageHeader, Badge, AnimatedSection } from '../components/shared/SharedComponents';
import { getSentimentColor } from '../engine/sentimentAnalyzer';
import { Filter, Star, Clock, MessageSquare, ExternalLink } from 'lucide-react';

const sourceFilters = [
  { value: 'all', label: 'All Sources', icon: '📋' },
  { value: 'playstore', label: 'Play Store', icon: '📱' },
  { value: 'support', label: 'Support', icon: '🎫' },
  { value: 'social', label: 'Social', icon: '🐦' },
  { value: 'nps', label: 'NPS', icon: '📊' },
];

const categoryFilters = [
  { value: 'all', label: 'All Categories' },
  { value: 'payment', label: '💳 Payments' },
  { value: 'performance', label: '⚡ Performance' },
  { value: 'ux', label: '🎨 UX' },
  { value: 'security', label: '🔒 Security' },
  { value: 'features', label: '✨ Features' },
];

const sentimentFilters = [
  { value: 'all', label: 'All' },
  { value: 'positive', label: '😊 Positive' },
  { value: 'negative', label: '😤 Negative' },
  { value: 'neutral', label: '😐 Neutral' },
];

function FeedbackCard({ item, index }) {
  const sentimentColor = getSentimentColor(item.sentiment);
  const timeAgo = getTimeAgo(new Date(item.date));

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.02, 0.5) }}
    >
      <GlassCard className="p-4 hover:border-border-hover transition-all duration-200" hover>
        <div className="flex items-start gap-3">
          {/* Source icon */}
          <div className="w-9 h-9 rounded-lg bg-surface-overlay flex items-center justify-center text-lg flex-shrink-0">
            {item.sourceIcon}
          </div>

          <div className="flex-1 min-w-0">
            {/* Header row */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-medium text-text-primary">{item.user}</span>
              <span className="text-xs text-text-muted">via {item.sourceLabel}</span>
              <span className="text-xs text-text-muted flex items-center gap-1">
                <Clock className="w-3 h-3" /> {timeAgo}
              </span>
            </div>

            {/* Feedback text */}
            <p className="text-sm text-text-secondary mt-1.5 leading-relaxed">{item.text}</p>

            {/* Tags row */}
            <div className="flex items-center gap-2 mt-2.5 flex-wrap">
              <span
                className="badge text-[10px]"
                style={{ backgroundColor: `${sentimentColor}15`, color: sentimentColor }}
              >
                {item.sentiment}
              </span>
              <span className="badge-blue text-[10px]">{item.category}</span>

              {/* Source-specific metadata */}
              {item.rating !== undefined && (
                <span className="flex items-center gap-0.5 text-[10px] text-accent-amber">
                  <Star className="w-3 h-3 fill-accent-amber" />
                  {item.rating}/5
                </span>
              )}
              {item.metadata?.npsScore !== undefined && (
                <span className="text-[10px] text-text-muted">NPS: {item.metadata.npsScore}</span>
              )}
              {item.metadata?.likes !== undefined && (
                <span className="text-[10px] text-text-muted">❤️ {item.metadata.likes}</span>
              )}
              {item.metadata?.priority && (
                <span className={`badge text-[10px] ${
                  item.metadata.priority === 'critical' ? 'bg-accent-rose/15 text-accent-rose' :
                  item.metadata.priority === 'high' ? 'bg-accent-amber/15 text-accent-amber' :
                  'bg-accent-blue/15 text-accent-blue'
                }`}>
                  {item.metadata.priority}
                </span>
              )}
            </div>
          </div>

          {/* ID */}
          <span className="text-[10px] font-mono text-text-muted flex-shrink-0">{item.id}</span>
        </div>
      </GlassCard>
    </motion.div>
  );
}

function getTimeAgo(date) {
  const now = new Date('2026-05-01');
  const diffMs = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  return `${Math.floor(diffDays / 30)}mo ago`;
}

export default function FeedbackPage() {
  const { filteredFeedback, feedbackStats, state, dispatch } = useApp();
  const [visibleCount, setVisibleCount] = useState(30);

  const setFilter = (key, value) => dispatch({ type: 'SET_FILTER', key, value });

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <PageHeader
        title="Feedback Feed"
        subtitle={`${filteredFeedback.length} items from ${Object.keys(feedbackStats.bySource).length} sources`}
      />

      {/* Filters */}
      <AnimatedSection>
        <GlassCard className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="w-4 h-4 text-text-muted" />
            <span className="text-sm font-medium text-text-secondary">Filters</span>
          </div>
          <div className="flex flex-wrap gap-4">
            {/* Source filter */}
            <div className="flex gap-1.5">
              {sourceFilters.map(f => (
                <button
                  key={f.value}
                  onClick={() => setFilter('source', f.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    state.filters.source === f.value
                      ? 'bg-accent-blue/15 text-accent-blue border border-accent-blue/30'
                      : 'bg-surface-overlay text-text-secondary hover:text-text-primary border border-transparent'
                  }`}
                >
                  {f.icon} {f.label}
                </button>
              ))}
            </div>

            {/* Category filter */}
            <div className="flex gap-1.5">
              {categoryFilters.map(f => (
                <button
                  key={f.value}
                  onClick={() => setFilter('category', f.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    state.filters.category === f.value
                      ? 'bg-accent-purple/15 text-accent-purple border border-accent-purple/30'
                      : 'bg-surface-overlay text-text-secondary hover:text-text-primary border border-transparent'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Sentiment filter */}
            <div className="flex gap-1.5">
              {sentimentFilters.map(f => (
                <button
                  key={f.value}
                  onClick={() => setFilter('sentiment', f.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    state.filters.sentiment === f.value
                      ? 'bg-accent-emerald/15 text-accent-emerald border border-accent-emerald/30'
                      : 'bg-surface-overlay text-text-secondary hover:text-text-primary border border-transparent'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </GlassCard>
      </AnimatedSection>

      {/* Feed */}
      <div className="space-y-3">
        {filteredFeedback.slice(0, visibleCount).map((item, i) => (
          <FeedbackCard key={item.id} item={item} index={i} />
        ))}
      </div>

      {/* Load more */}
      {visibleCount < filteredFeedback.length && (
        <div className="text-center pt-4">
          <button
            onClick={() => setVisibleCount(v => v + 30)}
            className="btn-secondary"
          >
            Load More ({filteredFeedback.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
