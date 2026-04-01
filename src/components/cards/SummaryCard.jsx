export function SummaryCard({ title, value, type, trend, comparison }) {
  // Map type to styles based on the HTML provided
  const config = {
    balance: { color: 'var(--accent)', iconBg: 'rgba(59,130,246,0.12)', icon: <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/> },
    income: { color: 'var(--green)', iconBg: 'rgba(16,185,129,0.12)', icon: <><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></> },
    expense: { color: 'var(--red)', iconBg: 'rgba(244,63,94,0.12)', icon: <><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></> },
    transactions: { color: 'var(--accent-3)', iconBg: 'rgba(139,92,246,0.12)', icon: <><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/></> }
  }[type];

  const isUp = trend === 'up';

  return (
    <div className="stat-card" style={{ '--card-accent': config.color }}>
      <div className="stat-card-header">
        <div className="stat-card-label">{title}</div>
        <div className="stat-icon" style={{ background: config.iconBg }}>
          <svg viewBox="0 0 24 24" fill="none" stroke={config.color} strokeWidth="2">
            {config.icon}
          </svg>
        </div>
      </div>
      <div className="stat-value">{value}</div>
      {comparison && (
        <div className={`stat-change ${isUp ? 'up' : 'down'}`}>
          {isUp ? '↑' : '↓'} {comparison}
        </div>
      )}
    </div>
  );
}
