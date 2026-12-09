import './DashboardGlass.css';

export function DashboardAmbient() {
  return <div className="dashboard-glass__ambient" aria-hidden="true" />;
}

export function DashboardGlassCard({
  as: Element = 'article',
  strong = false,
  soft = false,
  className = '',
  children,
  ...props
}) {
  const classes = [
    'dashboard-glass',
    strong ? 'dashboard-glass--strong' : '',
    soft ? 'dashboard-glass--soft' : '',
    className,
  ].filter(Boolean).join(' ');
  return <Element className={classes} {...props}>{children}</Element>;
}

export function StatCard({ label, value, detail, sparkline, className = '' }) {
  return (
    <DashboardGlassCard soft className={`dashboard-glass__stat ${className}`}>
      <span className="dashboard-glass__stat-label">{label}</span>
      <strong className="dashboard-glass__stat-value tabular-nums">{value}</strong>
      {detail ? <span className="dashboard-glass__empty-description">{detail}</span> : null}
      {sparkline?.length ? (
        <svg className="dashboard-glass__sparkline" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true">
          <polyline points={sparkline.map((point, index) => {
            const x = sparkline.length === 1 ? 50 : (index / (sparkline.length - 1)) * 100;
            const min = Math.min(...sparkline);
            const range = Math.max(...sparkline) - min || 1;
            const y = 33 - ((point - min) / range) * 28;
            return `${x},${y}`;
          }).join(' ')} />
        </svg>
      ) : null}
    </DashboardGlassCard>
  );
}

export function SegmentedRing({ segments = [], label = 'Distribution' }) {
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((sum, segment) => sum + Number(segment.value || 0), 0) || 1;
  let offset = 0;
  return (
    <svg className="dashboard-glass__ring" viewBox="0 0 120 120" role="img" aria-label={label}>
      <circle className="dashboard-glass__ring-track" cx="60" cy="60" r={radius} />
      {segments.map((segment, index) => {
        const length = (Number(segment.value || 0) / total) * circumference;
        const dashOffset = -offset;
        offset += length;
        return (
          <circle
            key={segment.label || index}
            className="dashboard-glass__ring-segment"
            cx="60"
            cy="60"
            r={radius}
            strokeDasharray={`${length} ${circumference - length}`}
            strokeDashoffset={dashOffset}
            style={{ '--segment-color': segment.color }}
          />
        );
      })}
    </svg>
  );
}

export function AIBadge({ children = 'AI-suggested', className = '' }) {
  return <span className={`dashboard-glass__ai-badge ${className}`}>{children}</span>;
}

export function ConfidenceMeter({ value, label = 'Confidence' }) {
  const bounded = Math.min(100, Math.max(0, Number(value) || 0));
  return (
    <div className="dashboard-glass__confidence">
      <span>{label}: <strong className="tabular-nums">{bounded}%</strong></span>
      <div
        className="dashboard-glass__confidence-track"
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={bounded}
      >
        <span className="dashboard-glass__confidence-fill" style={{ '--confidence': `${bounded}%` }} />
      </div>
    </div>
  );
}

export function FilterChip({ active = false, className = '', children, ...props }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`dashboard-glass__filter-chip ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function GlassTable({ className = '', children, ...props }) {
  return (
    <div className={`dashboard-glass dashboard-glass--strong ${className}`}>
      <table className="dashboard-glass__table" {...props}>{children}</table>
    </div>
  );
}

export function DashboardSkeleton({ className = '', height = '1rem' }) {
  return <span className={`dashboard-glass__skeleton ${className}`} style={{ minBlockSize: height }} aria-hidden="true" />;
}

export function DashboardEmptyState({ title, description, action, className = '' }) {
  return (
    <DashboardGlassCard strong className={`dashboard-glass__empty ${className}`} role="status">
      <h3>{title}</h3>
      {description ? <p>{description}</p> : null}
      {action}
    </DashboardGlassCard>
  );
}
