import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
  CartesianGrid,
} from 'recharts';

const fmt = (n) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(n);

/**
 * Build a cumulative daily balance series for the last 30 days.
 * @param {import('../../store/useTransactionStore').Transaction[]} transactions
 */
function buildBalanceSeries(transactions) {
  const now = new Date();
  const days = [];

  for (let i = 29; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    d.setHours(0, 0, 0, 0);
    days.push(d);
  }

  // Sort transactions by date ascending
  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));

  let runningBalance = 0;

  return days.map((day) => {
    const dayEnd = new Date(day);
    dayEnd.setHours(23, 59, 59, 999);

    // Add all transactions on this day
    sorted.forEach((tx) => {
      const txDate = new Date(tx.date);
      if (txDate >= day && txDate <= dayEnd) {
        runningBalance += tx.amount; // income positive, expense negative
      }
    });

    return {
      date: day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      balance: Math.round(runningBalance * 100) / 100,
    };
  });
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const val = payload[0]?.value ?? 0;
  return (
    <div className="bg-[oklch(16%_0.010_240)] border border-[oklch(22%_0.012_240)] rounded-lg px-3 py-2 shadow-xl">
      <p className="text-[10px] text-[oklch(45%_0.013_240)] mb-1">{label}</p>
      <p className={`text-sm font-semibold tabular-nums ${val >= 0 ? 'text-[oklch(65%_0.18_145)]' : 'text-[oklch(62%_0.20_25)]'}`}>
        {fmt(val)}
      </p>
    </div>
  );
}

export function BalanceTrendChart({ transactions }) {
  const data = buildBalanceSeries(transactions);

  // Show every 5th label to avoid crowding
  const tickInterval = 4;

  return (
    <div className="h-52">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 4, bottom: 0, left: -10 }}>
          <defs>
            <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="oklch(62% 0.22 265)" stopOpacity={0.2} />
              <stop offset="95%" stopColor="oklch(62% 0.22 265)" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            vertical={false}
            stroke="oklch(22% 0.012 240)"
            strokeDasharray="3 0"
          />

          <XAxis
            dataKey="date"
            tick={{ fill: 'oklch(45% 0.013 240)', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            interval={tickInterval}
          />
          <YAxis
            tick={{ fill: 'oklch(45% 0.013 240)', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={fmt}
            width={60}
          />

          <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'oklch(32% 0.013 240)', strokeWidth: 1 }} />

          <ReferenceLine y={0} stroke="oklch(32% 0.013 240)" strokeDasharray="4 2" />

          <Line
            type="monotone"
            dataKey="balance"
            stroke="oklch(62% 0.22 265)"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: 'oklch(62% 0.22 265)', strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
