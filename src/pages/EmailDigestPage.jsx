// Email Digest Page — preview of the weekly PM digest email
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { GlassCard, AnimatedSection, PageHeader } from '../components/shared/SharedComponents';
import { departmentInsights } from '../data/agentSteps';
import { Mail, Send, Clock, Eye, Settings, CheckCircle2 } from 'lucide-react';

export default function EmailDigestPage() {
  const { feedbackStats, clusterStats, sentiment, clusters } = useApp();
  const [sent, setSent] = useState(false);
  const topIssues = clusters.slice(0, 5);

  const handleSend = () => {
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <PageHeader
        title="Email Digest"
        subtitle="Weekly executive summary sent to your inbox every Monday at 9:00 AM"
        action={
          <div className="flex items-center gap-2">
            <button className="btn-secondary" id="digest-settings">
              <Settings className="w-4 h-4" /> Configure
            </button>
            <button onClick={handleSend} className={`btn-primary ${sent ? 'bg-accent-emerald' : ''}`} id="send-digest">
              {sent ? <><CheckCircle2 className="w-4 h-4" /> Sent!</> : <><Send className="w-4 h-4" /> Send Now</>}
            </button>
          </div>
        }
      />

      {/* Email preview info */}
      <AnimatedSection>
        <GlassCard className="p-4 flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 text-sm">
            <Mail className="w-4 h-4 text-accent-blue" />
            <span className="text-text-secondary">To:</span>
            <span className="text-text-primary font-medium">pm-team@company.com</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4 text-accent-amber" />
            <span className="text-text-secondary">Schedule:</span>
            <span className="text-text-primary font-medium">Weekly, Monday 9:00 AM</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Eye className="w-4 h-4 text-accent-purple" />
            <span className="text-text-secondary">Recipients:</span>
            <span className="text-text-primary font-medium">5 people</span>
          </div>
        </GlassCard>
      </AnimatedSection>

      {/* Email Preview */}
      <AnimatedSection delay={0.1}>
        <GlassCard className="overflow-hidden">
          <div className="p-4 border-b border-border bg-surface-overlay/30">
            <div className="flex items-center gap-2 text-xs text-text-muted">
              <Eye className="w-3 h-3" /> Email Preview
            </div>
          </div>

          {/* Email Content */}
          <div className="p-8 bg-gradient-to-b from-surface-raised to-surface max-w-2xl mx-auto">
            {/* Email Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-accent-blue/10 to-accent-purple/10 border border-accent-blue/20 mb-4">
                <span className="text-lg">🧠</span>
                <span className="text-sm font-semibold gradient-text">Impact Advisor</span>
              </div>
              <h2 className="text-xl font-bold text-text-primary mt-2">Weekly Product Intelligence Digest</h2>
              <p className="text-sm text-text-secondary mt-1">Week of April 28 – May 2, 2026</p>
            </div>

            {/* Executive Summary */}
            <div className="mb-8 p-5 rounded-xl bg-surface-overlay/50 border border-border">
              <h3 className="text-sm font-bold text-text-primary mb-3 uppercase tracking-wider">📊 Executive Summary</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-bold text-accent-blue">{feedbackStats.total}</p>
                  <p className="text-xs text-text-secondary">Feedback Processed</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-accent-rose">{clusterStats.criticalCount}</p>
                  <p className="text-xs text-text-secondary">Critical Issues</p>
                </div>
                <div>
                  <p className="text-2xl font-bold" style={{ color: sentiment.sentimentScore >= 0 ? '#10B981' : '#EF4444' }}>
                    {sentiment.sentimentScore >= 0 ? '+' : ''}{sentiment.sentimentScore}
                  </p>
                  <p className="text-xs text-text-secondary">Sentiment Score</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-accent-purple">{clusterStats.totalClusters}</p>
                  <p className="text-xs text-text-secondary">Issue Clusters</p>
                </div>
              </div>
            </div>

            {/* Top Priorities */}
            <div className="mb-8">
              <h3 className="text-sm font-bold text-text-primary mb-3 uppercase tracking-wider">🔴 Top Priorities This Week</h3>
              <div className="space-y-2">
                {topIssues.map((issue, i) => (
                  <div key={issue.id} className="flex items-center gap-3 p-3 rounded-lg bg-surface-overlay/30 border border-border/50">
                    <span className="text-xs font-bold text-text-muted w-5">#{i + 1}</span>
                    <span className="text-sm">{issue.categoryIcon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-text-primary">{issue.title}</p>
                      <p className="text-xs text-text-secondary">{issue.count} reports across {issue.sources.length} sources</p>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold" style={{ color: issue.priority.color, backgroundColor: `${issue.priority.color}15` }}>
                      {issue.priority.tier}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Department Highlights */}
            <div className="mb-8">
              <h3 className="text-sm font-bold text-text-primary mb-3 uppercase tracking-wider">🏢 Department Highlights</h3>
              <div className="space-y-3">
                {departmentInsights.slice(0, 3).map(dept => (
                  <div key={dept.team} className="p-4 rounded-lg bg-surface-overlay/30 border border-border/50">
                    <div className="flex items-center gap-2 mb-2">
                      <span>{dept.icon}</span>
                      <span className="text-sm font-semibold text-text-primary">{dept.team}</span>
                      <span className={`ml-auto text-[10px] px-2 py-0.5 rounded-full ${
                        dept.trend === 'worsening' ? 'bg-accent-rose/15 text-accent-rose' : 'bg-accent-emerald/15 text-accent-emerald'
                      }`}>
                        {dept.trend === 'worsening' ? '↓ Needs Attention' : '→ Stable'}
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed">{dept.recommendation}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="text-center pt-6 border-t border-border/50">
              <p className="text-xs text-text-muted">
                Generated by <span className="gradient-text font-semibold">Impact Advisor AI</span> • Powered by RAG Analysis
              </p>
              <p className="text-[10px] text-text-muted mt-1">
                This is an automated digest. Reply to this email to provide feedback.
              </p>
            </div>
          </div>
        </GlassCard>
      </AnimatedSection>
    </div>
  );
}
