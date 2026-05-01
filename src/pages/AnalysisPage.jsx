// Analysis Page — RAG-powered insights per category
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { GlassCard, AnimatedSection, PageHeader, Badge, ProgressBar } from '../components/shared/SharedComponents';
import { getCategoryInsight } from '../engine/ragEngine';
import { issueCategories } from '../data/categories';
import { Brain, Lightbulb, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';

export default function AnalysisPage() {
  const { clusters, sentiment } = useApp();
  const [expandedCategory, setExpandedCategory] = useState('payment');

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <PageHeader
        title="RAG Analysis"
        subtitle="AI-generated insights from multi-source feedback analysis"
        action={
          <div className="badge-purple flex items-center gap-1.5">
            <Brain className="w-3 h-3" /> Powered by RAG Pipeline
          </div>
        }
      />

      {/* Category Insight Cards */}
      <AnimatedSection>
        <div className="space-y-4">
          {issueCategories.map((cat, i) => {
            const insight = getCategoryInsight(cat.id);
            const catClusters = clusters.filter(c => c.category === cat.id);
            const catSentiment = sentiment.byCategory[cat.id];
            const isExpanded = expandedCategory === cat.id;

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="overflow-hidden">
                  {/* Header (always visible) */}
                  <button
                    onClick={() => setExpandedCategory(isExpanded ? null : cat.id)}
                    className="w-full p-5 flex items-center gap-4 hover:bg-surface-overlay/30 transition-colors text-left"
                    id={`analysis-${cat.id}`}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{ backgroundColor: `${cat.color}15` }}
                    >
                      {cat.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-semibold text-text-primary">{cat.label}</h3>
                        <span className="text-xs text-text-muted">({catClusters.length} clusters, {catClusters.reduce((s, c) => s + c.count, 0)} items)</span>
                      </div>
                      <p className="text-sm text-text-secondary mt-0.5 truncate">{cat.description}</p>
                    </div>

                    {/* Sentiment bar mini */}
                    {catSentiment && (
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <div className="w-24">
                          <div className="flex h-2 rounded-full overflow-hidden">
                            <div className="bg-accent-emerald" style={{ width: `${(catSentiment.positive / catSentiment.total) * 100}%` }} />
                            <div className="bg-accent-amber" style={{ width: `${(catSentiment.neutral / catSentiment.total) * 100}%` }} />
                            <div className="bg-accent-rose" style={{ width: `${(catSentiment.negative / catSentiment.total) * 100}%` }} />
                          </div>
                        </div>
                        {catClusters.some(c => c.priority.tier === 'P0') && (
                          <span className="badge bg-accent-rose/15 text-accent-rose text-[10px]">CRITICAL</span>
                        )}
                      </div>
                    )}

                    {isExpanded ? <ChevronUp className="w-4 h-4 text-text-muted" /> : <ChevronDown className="w-4 h-4 text-text-muted" />}
                  </button>

                  {/* Expanded content */}
                  {isExpanded && insight && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-border"
                    >
                      <div className="p-5 space-y-5">
                        {/* AI Summary */}
                        <div className="p-4 rounded-lg bg-gradient-to-r from-accent-blue/5 to-accent-purple/5 border border-accent-blue/10">
                          <div className="flex items-center gap-2 mb-2">
                            <Brain className="w-4 h-4 text-accent-blue" />
                            <span className="text-xs font-semibold text-accent-blue uppercase tracking-wider">AI Summary</span>
                          </div>
                          <p className="text-sm text-text-primary leading-relaxed">{insight.summary}</p>
                        </div>

                        {/* Related Clusters */}
                        <div>
                          <h4 className="text-sm font-semibold text-text-primary mb-3">Related Issue Clusters</h4>
                          <div className="space-y-2">
                            {catClusters.slice(0, 5).map(cluster => (
                              <div key={cluster.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-surface-overlay/50">
                                <span
                                  className="w-2 h-2 rounded-full flex-shrink-0"
                                  style={{ backgroundColor: cluster.priority.color }}
                                />
                                <span className="text-sm text-text-primary flex-1">{cluster.title}</span>
                                <span className="text-xs text-text-muted">{cluster.count} reports</span>
                                <span
                                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                                  style={{ color: cluster.priority.color, backgroundColor: `${cluster.priority.color}15` }}
                                >
                                  {cluster.priority.tier}
                                </span>
                                <span className="text-xs font-mono text-text-muted">RICE: {cluster.rice.score.toLocaleString()}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Recommendations */}
                        <div>
                          <h4 className="text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
                            <Lightbulb className="w-4 h-4 text-accent-amber" />
                            AI Recommendations
                          </h4>
                          <div className="space-y-2">
                            {insight.recommendations.map((rec, j) => (
                              <div key={j} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-surface-overlay/30">
                                <ArrowRight className="w-3.5 h-3.5 text-accent-emerald mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-text-secondary">{rec}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </AnimatedSection>
    </div>
  );
}
