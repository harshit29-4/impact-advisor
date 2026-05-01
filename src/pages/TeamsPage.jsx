// Teams Page — team routing & workload distribution
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { GlassCard, AnimatedSection, PageHeader, ProgressBar, StatCard } from '../components/shared/SharedComponents';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Users, AlertTriangle } from 'lucide-react';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-surface-raised border border-border rounded-lg px-3 py-2 shadow-glass text-xs">
      <p className="text-text-primary font-medium">{payload[0]?.name}: {payload[0]?.value}</p>
    </div>
  );
};

export default function TeamsPage() {
  const { teamWorkload, clusters } = useApp();
  const workloadArr = Object.values(teamWorkload);

  const workloadBarData = workloadArr.map(t => ({
    name: t.label,
    capacity: t.capacityUsed,
    color: t.color,
  }));

  const issueDistData = workloadArr.map(t => ({
    name: t.label,
    value: t.clusters.length,
    color: t.color,
  }));

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <PageHeader
        title="Team Routing & Workload"
        subtitle="Issue assignment and team capacity analysis"
        action={
          <div className="badge-blue flex items-center gap-1.5">
            <Users className="w-3 h-3" /> {workloadArr.length} teams
          </div>
        }
      />

      {/* Team Cards */}
      <AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {workloadArr.map((team, i) => (
            <motion.div
              key={team.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="p-5 hover:border-border-hover transition-all" hover>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ backgroundColor: `${team.color}15` }}>
                    {team.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-text-primary">{team.label}</h3>
                    <p className="text-[10px] text-text-muted">Lead: {team.lead} • {team.members} members</p>
                  </div>
                </div>

                <p className="text-xs text-text-secondary mb-4">{team.description}</p>

                {/* Capacity bar */}
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-text-muted">Capacity Used</span>
                    <span className={`text-xs font-bold ${team.capacityUsed > 80 ? 'text-accent-rose' : team.capacityUsed > 50 ? 'text-accent-amber' : 'text-accent-emerald'}`}>
                      {team.capacityUsed}%
                    </span>
                  </div>
                  <ProgressBar
                    value={team.capacityUsed}
                    color={team.capacityUsed > 80 ? '#EF4444' : team.capacityUsed > 50 ? '#F59E0B' : '#10B981'}
                  />
                </div>

                {/* Issue breakdown */}
                <div className="grid grid-cols-4 gap-2 pt-3 border-t border-border">
                  <div className="text-center">
                    <p className="text-sm font-bold text-accent-rose">{team.criticalCount}</p>
                    <p className="text-[9px] text-text-muted">Critical</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold text-accent-amber">{team.highCount}</p>
                    <p className="text-[9px] text-text-muted">High</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold text-accent-blue">{team.mediumCount}</p>
                    <p className="text-[9px] text-text-muted">Medium</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold text-accent-emerald">{team.lowCount}</p>
                    <p className="text-[9px] text-text-muted">Low</p>
                  </div>
                </div>

                {/* Assigned clusters */}
                {team.clusters.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <p className="text-[10px] text-text-muted mb-2 uppercase tracking-wider font-medium">Assigned Issues</p>
                    <div className="space-y-1.5">
                      {team.clusters.slice(0, 4).map(c => (
                        <div key={c.id} className="flex items-center gap-2 text-xs">
                          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: c.priority.color }} />
                          <span className="text-text-secondary flex-1 truncate">{c.title}</span>
                          <span className="text-text-muted font-mono">{c.rice.score.toLocaleString()}</span>
                        </div>
                      ))}
                      {team.clusters.length > 4 && (
                        <p className="text-[10px] text-text-muted">+{team.clusters.length - 4} more</p>
                      )}
                    </div>
                  </div>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* Charts */}
      <AnimatedSection delay={0.2}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Capacity Bar Chart */}
          <GlassCard className="p-5">
            <h3 className="section-title mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-accent-amber" />
              Team Capacity
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={workloadBarData} barRadius={[6, 6, 0, 0]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#21262D" />
                <XAxis dataKey="name" stroke="#6E7681" fontSize={10} />
                <YAxis stroke="#6E7681" fontSize={11} domain={[0, 100]} tickFormatter={v => `${v}%`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="capacity" name="Capacity Used">
                  {workloadBarData.map((entry, i) => (
                    <Cell key={i} fill={entry.capacity > 80 ? '#EF4444' : entry.capacity > 50 ? '#F59E0B' : '#10B981'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Issue Distribution Pie */}
          <GlassCard className="p-5">
            <h3 className="section-title mb-4 flex items-center gap-2">
              <Users className="w-4 h-4 text-accent-blue" />
              Issue Distribution
            </h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={issueDistData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {issueDistData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-3 text-xs">
              {issueDistData.map(d => (
                <div key={d.name} className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-text-secondary">{d.name}</span>
                  <span className="text-text-primary font-medium">{d.value}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </AnimatedSection>
    </div>
  );
}
