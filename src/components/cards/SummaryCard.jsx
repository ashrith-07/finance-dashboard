const fmt = (n) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.abs(n));

const fmtSigned = (n) => (n >= 0 ? `+${fmt(n)}` : `-${fmt(n)}`);

export function SummaryCard({ label, value, type, change }) {
  const isBalance = type === 'balance';
  const isIncome  = type === 'income';
  const isPositive = value >= 0;

  const palette = {
    balance: isPositive
      ? { numCls: 'text-[oklch(95%_0.004_240)]', barCls: 'bg-[oklch(55%_0.22_265)]', iconStroke: 'oklch(70% 0.010 240)' }
      : { numCls: 'text-[oklch(62%_0.20_25)]',   barCls: 'bg-[oklch(62%_0.20_25)]',  iconStroke: 'oklch(62% 0.20 25)'   },
    income:  { numCls: 'text-[oklch(65%_0.18_145)]', barCls: 'bg-[oklch(65%_0.18_145)]', iconStroke: 'oklch(65% 0.18 145)' },
    expense: { numCls: 'text-[oklch(62%_0.20_25)]',  barCls: 'bg-[oklch(62%_0.20_25)]',  iconStroke: 'oklch(62% 0.20 25)'  },
  }[type];

  const pct = Math.min(100, (Math.abs(value) / 80000) * 100);

  return (
    <article className="p-5 sm:p-6 rounded-xl border border-[oklch(24%_0.013_240)] bg-[oklch(16%_0.010_240)] flex flex-col gap-5 overflow-hidden relative">
      <div className={`absolute top-0 left-0 right-0 h-[2px] ${palette.barCls} opacity-50`} />

      <div className="flex items-center justify-between">
        <span className="section-label">{label}</span>
        <div className="w-7 h-7 rounded-lg bg-[oklch(20%_0.011_240)] flex items-center justify-center shrink-0">
          {isBalance && (
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke={palette.iconStroke} strokeWidth="1.5" strokeLinecap="round">
              <rect x="2" y="4" width="12" height="9" rx="1.5" />
              <path d="M2 7h12" />
              <circle cx="8" cy="10.5" r="1" fill={palette.iconStroke} stroke="none" />
            </svg>
          )}
          {isIncome && (
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke={palette.iconStroke} strokeWidth="1.5" strokeLinecap="round">
              <path d="M8 13V3M4 7l4-4 4 4" />
            </svg>
          )}
          {!isBalance && !isIncome && (
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke={palette.iconStroke} strokeWidth="1.5" strokeLinecap="round">
              <path d="M8 3v10M12 9l-4 4-4-4" />
            </svg>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <p className={`text-[2rem] font-bold tracking-[-0.03em] leading-none tabular ${palette.numCls}`}>
          {isBalance ? (isPositive ? `+${fmt(value)}` : `-${fmt(value)}`) : fmt(value)}
        </p>
        {change !== undefined && (
          <p className={`text-xs mt-0.5 tabular ${change >= 0 ? 'text-[oklch(65%_0.18_145)]' : 'text-[oklch(62%_0.20_25)]'}`}>
            {fmtSigned(change)} this period
          </p>
        )}
      </div>

      <div className="h-[2px] bg-[oklch(20%_0.011_240)] rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${palette.barCls}`}
          style={{ width: `${pct}%` }}
          role="presentation"
        />
      </div>
    </article>
  );
}
