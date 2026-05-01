// Shared UI Components — reusable across all pages
import { motion } from 'framer-motion';

// ── Glass Card ──
export function GlassCard({ children, className = '', hover = false, onClick, ...props }) {
  const Component = hover ? motion.div : 'div';
  const hoverProps = hover ? {
    whileHover: { y: -2, boxShadow: '0 0 20px rgba(56, 139, 253, 0.15)' },
    transition: { duration: 0.2 },
  } : {};

  return (
    <Component
      className={`bg-surface-raised/80 backdrop-blur-xl border border-border rounded-xl ${hover ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      {...hoverProps}
      {...props}
    >
      {children}
    </Component>
  );
}

// ── Stat Card ──
export function StatCard({ label, value, change, changeType = 'neutral', icon, color = '#388BFD' }) {
  const changeColors = {
    positive: 'text-accent-emerald',
    negative: 'text-accent-rose',
    neutral: 'text-text-muted',
  };

  return (
    <GlassCard className="p-5" hover>
      <div className="flex items-start justify-between">
        <div>
          <p className="stat-label">{label}</p>
          <p className="stat-value mt-1" style={{ color }}>{value}</p>
          {change && (
            <p className={`text-xs mt-1 font-medium ${changeColors[changeType]}`}>
              {changeType === 'positive' ? '↑' : changeType === 'negative' ? '↓' : '→'} {change}
            </p>
          )}
        </div>
        {icon && (
          <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl" style={{ backgroundColor: `${color}15` }}>
            {icon}
          </div>
        )}
      </div>
    </GlassCard>
  );
}

// ── Badge ──
export function Badge({ children, variant = 'blue', className = '' }) {
  return (
    <span className={`badge-${variant} ${className}`}>
      {children}
    </span>
  );
}

// ── Animated Section Wrapper ──
export function AnimatedSection({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── Page Header ──
export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

// ── Empty State ──
export function EmptyState({ icon = '📭', title, description }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <span className="text-5xl mb-4">{icon}</span>
      <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
      <p className="text-sm text-text-secondary mt-1 max-w-md">{description}</p>
    </div>
  );
}

// ── Severity Dot ──
export function SeverityDot({ severity, size = 'sm' }) {
  const colors = {
    critical: '#EF4444',
    high: '#F59E0B',
    medium: '#388BFD',
    low: '#10B981',
  };
  const sizes = { sm: 'w-2 h-2', md: 'w-3 h-3', lg: 'w-4 h-4' };

  return (
    <span
      className={`inline-block rounded-full ${sizes[size]}`}
      style={{ backgroundColor: colors[severity] || '#8B949E' }}
    />
  );
}

// ── Progress Bar ──
export function ProgressBar({ value, max = 100, color = '#388BFD', height = 'h-2', showLabel = false }) {
  const percentage = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="w-full">
      <div className={`w-full bg-surface-overlay rounded-full ${height} overflow-hidden`}>
        <motion.div
          className={`${height} rounded-full`}
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
      {showLabel && <span className="text-xs text-text-muted mt-1">{percentage}%</span>}
    </div>
  );
}

export default { GlassCard, StatCard, Badge, AnimatedSection, PageHeader, EmptyState, SeverityDot, ProgressBar };
