import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

// OKLCH-derived palette for categories — visually distinct on dark
const CATEGORY_COLORS = [
  'oklch(55% 0.22 265)',  // indigo
  'oklch(65% 0.18 145)',  // green
  'oklch(62% 0.20 25)',   // coral
  'oklch(75% 0.16 74)',   // amber
  'oklch(62% 0.19 310)',  // violet
  'oklch(68% 0.17 195)',  // teal
  'oklch(58% 0.16 340)',  // rose
  'oklch(70% 0.15 55)',   // gold
  'oklch(60% 0.18 230)',  // blue-slate
  'oklch(64% 0.20 0)',    // red-orange
];

const fmt = (n) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(n);

/**
 * Aggregate expense transactions into category totals.
 * @param {import('../../store/useTransactionStore').Transaction[]} transactions
 */
function buildCategoryData(transactions) {
  const map = {};
  transactions
    .filter((tx) => tx.type === 'expense')
    .forEach((tx) => {
      map[tx.category] = (map[tx.category] ?? 0) + Math.abs(tx.amount);
    });

  return Object.entries(map)
    .map(([name, value]) => ({ name, value: Math.round(value) }))
    .sort((a, b) => b.value - a.value);
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0].payload;
  return (
    <div className="bg-[oklch(16%_0.010_240)] border border-[oklch(22%_0.012_240)] rounded-lg px-3 py-2 shadow-xl">
      <p className="text-[10px] text-[oklch(45%_0.013_240)] mb-1">{name}</p>
      <p className="text-sm font-semibold text-[oklch(95%_0.004_240)] tabular-nums">{fmt(value)}</p>
    </div>
  );
}

export function SpendingDonutChart({ transactions }) {
  const data = buildCategoryData(transactions);
  const total = data.reduce((s, d) => s + d.value, 0);

  if (!data.length) {
    return (
      <div className="flex items-center justify-center h-52 text-[oklch(45%_0.013_240)] text-sm">
        No expense data
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 min-h-52">
      {/* Chart */}
      <div className="h-48 w-48 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius="62%"
              outerRadius="90%"
              paddingAngle={2}
              startAngle={90}
              endAngle={-270}
              dataKey="value"
              stroke="none"
            >
              {data.map((_, i) => (
                <Cell key={i} fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex flex-col gap-2 flex-1 min-w-0">
        {data.slice(0, 7).map((d, i) => {
          const pct = total > 0 ? ((d.value / total) * 100).toFixed(1) : '0';
          return (
            <div key={d.name} className="flex items-center gap-2 min-w-0">
              <div
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: CATEGORY_COLORS[i % CATEGORY_COLORS.length] }}
              />
              <span className="text-[11px] text-[oklch(70%_0.010_240)] truncate flex-1">{d.name}</span>
              <span className="text-[11px] font-medium tabular-nums text-[oklch(80%_0.008_240)] shrink-0">
                {pct}%
              </span>
            </div>
          );
        })}
        {data.length > 7 && (
          <p className="text-[10px] text-[oklch(45%_0.013_240)]">+{data.length - 7} more categories</p>
        )}
        <div className="mt-1 pt-2 border-t border-[oklch(22%_0.012_240)]">
          <span className="text-[10px] text-[oklch(45%_0.013_240)]">Total spend </span>
          <span className="text-[11px] font-semibold text-[oklch(80%_0.008_240)] tabular-nums">{fmt(total)}</span>
        </div>
      </div>
    </div>
  );
}
