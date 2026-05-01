// Dashboard Page — Executive Summary for PMs
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { StatCard, GlassCard, AnimatedSection, PageHeader } from '../components/shared/SharedComponents';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, CartesianGrid, Legend
} from 'recharts';
import { AlertTriangle, TrendingUp, TrendingDown, MessageSquare, Users, Zap, Shield } from 'lucide-react';

const COLORS = ['#388BFD', '#8B5CF6', '#22D3EE', '#EF4444', '#10B981'];
const SENTIMENT_COLORS = { positive: '#10B981', negative: '#EF4444', neutral: '#F59E0B' };

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-surface-raised border border-border rounded-lg px-3 py-2 shadow-glass text-xs">
      <p className="text-text-primary font-medium mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }} className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: p.color }} />
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
};

export default function Dashboard() {
  const { feedbackStats, clusters, clusterStats, sentiment, teamWorkload } = useApp();

  // Prepare chart data
  const categoryData = Object.entries(feedbackStats.byCategory).map(([key, val]) => ({
    name: key.charAt(0).toUpperCase() + key.slice(1),
    count: val,
  }));

  const sentimentData = [
    { name: 'Positive', value: sentiment.percentages.positive, color: SENTIMENT_COLORS.positive },
    { name: 'Negative', value: sentiment.percentages.negative, color: SENTIMENT_COLORS.negative },
    { name: 'Neutral', value: sentiment.percentages.neutral, color: SENTIMENT_COLORS.neutral },
  ];

  const sourceData = [
    { name: 'Play Store', count: feedbackStats.bySource.playstore, fill: '#388BFD' },
    { name: 'Support', count: feedbackStats.bySource.support, fill: '#8B5CF6' },
    { name: 'Social', count: feedbackStats.bySource.social, fill: '#22D3EE' },
    { name: 'NPS', count: feedbackStats.bySource.nps, fill: '#10B981' },
  ];

  const topIssues = clusters.slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <PageHeader
        title="Executive Dashboard"
        subtitle="AI-powered feedback analysis across 4 sources — Last updated 2 min ago"
        action={
          <div className="flex items-center gap-2">
            <span className="badge-emerald flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald animate-pulse" />
              Agent Active
            </span>
          </div>
        }
      />

      {/* KPI Cards */}
      <AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Feedback"
            value={feedbackStats.total.toLocaleString()}
            change="+23% vs last month"
            changeType="neutral"
            icon="📥"
            color="#388BFD"
          />
          <StatCard
            label="Critical Issues"
            value={clusterStats.criticalCount}
            change="2 new this week"
            changeType="negative"
            icon="🔴"
            color="#EF4444"
          />
          <StatCard
            label="Sentiment Score"
            value={sentiment.sentimentScore > 0 ? `+${sentiment.sentimentScore}` : sentiment.sentimentScore}
            change="Declining trend"
            changeType="negative"
            icon="📊"
            color={sentiment.sentimentScore >= 0 ? '#10B981' : '#EF4444'}
          />
          <StatCard
            label="Issue Clusters"
            value={clusterStats.totalClusters}
            change={`${clusterStats.avgClusterSize} avg size`}
            changeType="neutral"
            icon="🔗"
            color="#8B5CF6"
          />
        </div>
      </AnimatedSection>

      {/* Charts Row */}
      <AnimatedSection delay={0.1}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Sentiment Trend */}
          <GlassCard className="p-5 lg:col-span-2">
            <h3 className="section-title mb-4">Sentiment Trend (12 Weeks)</h3>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={sentiment.weeklyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#21262D" />
                <XAxis dataKey="week" stroke="#6E7681" fontSize={11} />
                <YAxis stroke="#6E7681" fontSize={11} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="positive" stackId="1" stroke="#10B981" fill="#10B981" fillOpacity={0.3} name="Positive" />
                <Area type="monotone" dataKey="neutral" stackId="1" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.2} name="Neutral" />
                <Area type="monotone" dataKey="negative" stackId="1" stroke="#EF4444" fill="#EF4444" fillOpacity={0.3} name="Negative" />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '11px', color: '#8B949E' }} />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Sentiment Distribution Pie */}
          <GlassCard className="p-5">
            <h3 className="section-title mb-4">Sentiment Split</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {sentimentData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 text-xs">
              {sentimentData.map(s => (
                <div key={s.name} className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                  <span className="text-text-secondary">{s.name}</span>
                  <span className="text-text-primary font-medium">{s.value}%</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </AnimatedSection>

      {/* Bottom Row */}
      <AnimatedSection delay={0.2}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Top Issues */}
          <GlassCard className="p-5">
            <h3 className="section-title mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-accent-amber" />
              Top Issues by RICE Score
            </h3>
            <div className="space-y-3">
              {topIssues.map((issue, i) => (
                <motion.div
                  key={issue.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-surface-overlay/50 hover:bg-surface-overlay transition-colors"
                >
                  <span className="text-xs font-bold text-text-muted w-6">#{i + 1}</span>
                  <span className="text-lg">{issue.categoryIcon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">{issue.title}</p>
                    <p className="text-xs text-text-secondary">{issue.count} reports • {issue.sources.length} sources</p>
                  </div>
                  <span
                    className="px-2 py-0.5 rounded text-xs font-bold"
                    style={{ backgroundColor: `${issue.priority.color}20`, color: issue.priority.color }}
                  >
                    {issue.priority.tier}
                  </span>
                  <span className="text-xs font-mono text-text-muted">{issue.rice.score.toLocaleString()}</span>
                </motion.div>
              ))}
            </div>
          </GlassCard>

          {/* Feedback by Source */}
          <GlassCard className="p-5">
            <h3 className="section-title mb-4 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-accent-blue" />
              Feedback by Source
            </h3>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={sourceData} barRadius={[6, 6, 0, 0]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#21262D" />
                <XAxis dataKey="name" stroke="#6E7681" fontSize={11} />
                <YAxis stroke="#6E7681" fontSize={11} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" name="Feedback Count">
                  {sourceData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>
        </div>
      </AnimatedSection>
    </div>
  );
}
