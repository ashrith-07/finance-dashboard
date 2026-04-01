const fmt = (n) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.abs(n));

const fmtSigned = (n) => (n >= 0 ? `+${fmt(n)}` : `-${fmt(n)}`);

/**
 * SummaryCard — one of the three overview metrics.
 *
 * @param {{ label: string, value: number, type: 'balance'|'income'|'expense', change?: number }} props
 */
export function SummaryCard({ label, value, type, change }) {
  const isBalance = type === 'balance';
  const isIncome  = type === 'income';
  const isPositive = value >= 0;

  /* ── Color scheme per type ── */
  const colors = {
    balance: isPositive
      ? { val: 'text-[oklch(95%_0.004_240)]', bar: 'bg-[oklch(55%_0.22_265)]' }
      : { val: 'text-[oklch(62%_0.20_25)]',   bar: 'bg-[oklch(62%_0.20_25)]'  },
    income:  { val: 'text-[oklch(65%_0.18_145)]', bar: 'bg-[oklch(65%_0.18_145)]' },
    expense: { val: 'text-[oklch(62%_0.20_25)]',  bar: 'bg-[oklch(62%_0.20_25)]'  },
  }[type];

  /* ── Progress bar width (relative to a nominal $100k reference) ── */
  const pct = Math.min(100, (Math.abs(value) / 80000) * 100);

  return (
    <article className="p-5 rounded-xl border border-[oklch(22%_0.012_240)] bg-[oklch(16%_0.010_240)] flex flex-col gap-4 overflow-hidden relative">
      {/* Subtle top accent rule */}
      <div className={`absolute top-0 left-0 right-0 h-[2px] ${colors.bar} opacity-60`} />

      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[oklch(45%_0.013_240)]">
          {label}
        </span>
        {/* Icon */}
        <div className="w-7 h-7 rounded-md bg-[oklch(22%_0.012_240)] flex items-center justify-center">
          {isBalance && (
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="oklch(70% 0.010 240)" strokeWidth="1.5" strokeLinecap="round">
              <rect x="2" y="4" width="12" height="9" rx="1.5" />
              <path d="M2 7h12" />
              <circle cx="8" cy="10.5" r="1" fill="oklch(70% 0.010 240)" stroke="none" />
            </svg>
          )}
          {isIncome && (
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="oklch(65% 0.18 145)" strokeWidth="1.5" strokeLinecap="round">
              <path d="M8 13V3M4 7l4-4 4 4" />
            </svg>
          )}
          {!isBalance && !isIncome && (
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="oklch(62% 0.20 25)" strokeWidth="1.5" strokeLinecap="round">
              <path d="M8 3v10M12 9l-4 4-4-4" />
            </svg>
          )}
        </div>
      </div>

      {/* Value */}
      <div>
        <p className={`text-3xl font-bold tracking-tight tabular-nums ${colors.val}`}>
          {isBalance ? (isPositive ? `+${fmt(value)}` : `-${fmt(value)}`) : fmt(value)}
        </p>
        {change !== undefined && (
          <p className={`text-xs mt-1 ${change >= 0 ? 'text-[oklch(65%_0.18_145)]' : 'text-[oklch(62%_0.20_25)]'}`}>
            {fmtSigned(change)} this period
          </p>
        )}
      </div>

      {/* Progress bar */}
      <div className="h-[3px] bg-[oklch(22%_0.012_240)] rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${colors.bar}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </article>
  );
}
