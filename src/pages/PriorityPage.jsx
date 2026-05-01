// Priorities Page — RICE scoring matrix and prioritized issue list
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { GlassCard, AnimatedSection, PageHeader, StatCard } from '../components/shared/SharedComponents';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell, ScatterChart, Scatter, ZAxis } from 'recharts';
import { BarChart3, Info } from 'lucide-react';
import { useState } from 'react';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const data = payload[0]?.payload;
  if (!data) return null;
  return (
    <div className="bg-surface-raised border border-border rounded-lg px-3 py-2 shadow-glass text-xs max-w-xs">
      <p className="text-text-primary font-semibold">{data.title || data.name}</p>
      {data.rice && (
        <div className="mt-1 space-y-0.5 text-text-secondary">
          <p>Reach: {data.rice.reach.toLocaleString()} users</p>
          <p>Impact: {data.rice.impactLabel} ({data.rice.impact})</p>
          <p>Confidence: {data.rice.confidence}%</p>
          <p>Effort: {data.rice.effort} person-months</p>
          <p className="text-text-primary font-medium mt-1">Score: {data.rice.score.toLocaleString()}</p>
        </div>
      )}
    </div>
  );
};

export default function PriorityPage() {
  const { clusters, clusterStats } = useApp();
  const [selectedCluster, setSelectedCluster] = useState(null);

  // Bar chart data for RICE scores
  const barData = clusters.slice(0, 12).map(c => ({
    name: c.title.length > 20 ? c.title.slice(0, 20) + '…' : c.title,
    title: c.title,
    score: c.rice.score,
    rice: c.rice,
    priority: c.priority,
    color: c.priority.color,
  }));

  // Scatter plot data for Impact vs Effort matrix
  const scatterData = clusters.map(c => ({
    x: c.rice.effort,
    y: c.rice.impact,
    z: c.count * 50,
    title: c.title,
    rice: c.rice,
    priority: c.priority,
    category: c.category,
    categoryIcon: c.categoryIcon,
    color: c.categoryColor,
  }));

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <PageHeader
        title="RICE Prioritization"
        subtitle="Data-driven issue ranking using Reach × Impact × Confidence ÷ Effort"
        action={
          <div className="badge-blue flex items-center gap-1.5">
            <BarChart3 className="w-3 h-3" /> {clusters.length} clusters scored
          </div>
        }
      />

      {/* Summary Stats */}
      <AnimatedSection>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="P0 — Critical" value={clusterStats.criticalCount} icon="🔴" color="#EF4444" />
          <StatCard label="P1 — High" value={clusterStats.highCount} icon="🟠" color="#F59E0B" />
          <StatCard label="P2 — Medium" value={clusterStats.mediumCount} icon="🔵" color="#388BFD" />
          <StatCard label="P3 — Low" value={clusterStats.lowCount} icon="🟢" color="#10B981" />
        </div>
      </AnimatedSection>

      {/* RICE Score Bar Chart */}
      <AnimatedSection delay={0.1}>
        <GlassCard className="p-5">
          <h3 className="section-title mb-4">RICE Score Ranking (Top 12)</h3>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={barData} layout="vertical" barRadius={[0, 6, 6, 0]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#21262D" horizontal={false} />
              <XAxis type="number" stroke="#6E7681" fontSize={11} />
              <YAxis type="category" dataKey="name" stroke="#6E7681" fontSize={10} width={150} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="score" name="RICE Score">
                {barData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} fillOpacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </AnimatedSection>

      {/* RICE Explanation + Detailed List */}
      <AnimatedSection delay={0.2}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* RICE Formula Card */}
          <GlassCard className="p-5">
            <h3 className="section-title mb-3 flex items-center gap-2">
              <Info className="w-4 h-4 text-accent-blue" /> How RICE Works
            </h3>
            <div className="space-y-4 text-sm">
              <div className="p-3 rounded-lg bg-accent-blue/5 border border-accent-blue/10">
                <code className="text-accent-blue font-mono text-xs">Score = (R × I × C) ÷ E</code>
              </div>
              <div className="space-y-3">
                <div>
                  <span className="text-text-primary font-medium">R — Reach</span>
                  <p className="text-xs text-text-secondary mt-0.5">Estimated users affected per quarter. Calculated from feedback volume + social engagement.</p>
                </div>
                <div>
                  <span className="text-text-primary font-medium">I — Impact</span>
                  <p className="text-xs text-text-secondary mt-0.5">Severity scale: 0.5 (Low) → 3 (Massive). Based on sentiment ratio and ticket priority.</p>
                </div>
                <div>
                  <span className="text-text-primary font-medium">C — Confidence</span>
                  <p className="text-xs text-text-secondary mt-0.5">50-100%. Higher when more data points and source variety exist.</p>
                </div>
                <div>
                  <span className="text-text-primary font-medium">E — Effort</span>
                  <p className="text-xs text-text-secondary mt-0.5">Person-months to fix. Estimated by category complexity.</p>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Full Issue List */}
          <div className="lg:col-span-2">
            <GlassCard className="p-5">
              <h3 className="section-title mb-3">All Prioritized Issues</h3>
              <div className="space-y-2 max-h-[480px] overflow-y-auto no-scrollbar">
                {clusters.map((cluster, i) => (
                  <motion.div
                    key={cluster.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    onClick={() => setSelectedCluster(selectedCluster === cluster.id ? null : cluster.id)}
                    className={`p-3 rounded-lg cursor-pointer transition-all ${
                      selectedCluster === cluster.id ? 'bg-surface-overlay border border-border-hover' : 'bg-surface-overlay/30 hover:bg-surface-overlay/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-text-muted w-6 text-right">#{i + 1}</span>
                      <span
                        className="px-1.5 py-0.5 rounded text-[10px] font-bold flex-shrink-0"
                        style={{ color: cluster.priority.color, backgroundColor: `${cluster.priority.color}15` }}
                      >
                        {cluster.priority.tier}
                      </span>
                      <span className="text-sm">{cluster.categoryIcon}</span>
                      <span className="text-sm text-text-primary font-medium flex-1 truncate">{cluster.title}</span>
                      <span className="text-xs text-text-muted">{cluster.count} reports</span>
                      <span className="text-xs font-mono text-accent-blue">{cluster.rice.score.toLocaleString()}</span>
                    </div>

                    {selectedCluster === cluster.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-3 pt-3 border-t border-border grid grid-cols-4 gap-3"
                      >
                        <div>
                          <p className="text-[10px] text-text-muted">Reach</p>
                          <p className="text-sm font-medium text-text-primary">{cluster.rice.reach.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-text-muted">Impact</p>
                          <p className="text-sm font-medium text-text-primary">{cluster.rice.impactLabel}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-text-muted">Confidence</p>
                          <p className="text-sm font-medium text-text-primary">{cluster.rice.confidence}%</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-text-muted">Effort</p>
                          <p className="text-sm font-medium text-text-primary">{cluster.rice.effort}mo</p>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
