import { useMemo, useEffect, useState } from 'react';
import { useTransactionStore } from '../../store';
import { IncomeExpenseChart } from '../charts/IncomeExpenseChart';
import { CATEGORY_COLORS, CATEGORY_EMOJI } from '../../utils/constants';

const fmt = (n) => '₹' + Math.abs(n).toLocaleString('en-IN');

export function Insights() {
  const transactions = useTransactionStore(s => s.transactions);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Small delay to trigger the CSS width transitions
    const tm = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(tm);
  }, []);

  const { topCat, savingsRate, avgTx, expensesLength, monthlyData } = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const catMap = {};
    expenses.forEach(t => { catMap[t.category] = (catMap[t.category] || 0) + Math.abs(t.amount); });
    
    const sortedCats = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
    const topCat = sortedCats.length > 0 ? sortedCats[0] : null;

    const totalExp = expenses.reduce((s, t) => s + Math.abs(t.amount), 0);
    const totalInc = transactions.filter(t => t.type === 'income').reduce((s, t) => s + Math.abs(t.amount), 0);
    
    const savingsRate = totalInc > 0 ? Math.round(((totalInc - totalExp) / totalInc) * 100) : 0;
    const avgTx = expenses.length > 0 ? Math.round(totalExp / expenses.length) : 0;

    // Monthly bars calculation
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const dt = new Date(); 
      dt.setMonth(dt.getMonth() - i);
      months.push({ 
        label: dt.toLocaleDateString('en-IN', { month: 'short' }), 
        year: dt.getFullYear(), 
        month: dt.getMonth() 
      });
    }

    const monthlyExp = months.map(m => transactions.filter(t => {
      const dt = new Date(t.date);
      return t.type === 'expense' && dt.getMonth() === m.month && dt.getFullYear() === m.year;
    }).reduce((s, t) => s + Math.abs(t.amount), 0));
    
    const maxExp = Math.max(...monthlyExp, 1);
    
    const monthlyData = months.map((m, i) => ({
      label: m.label,
      val: monthlyExp[i],
      pct: Math.round((monthlyExp[i] / maxExp) * 100),
      isLast: i === months.length - 1
    }));

    return { topCat, savingsRate, avgTx, expensesLength: expenses.length, totalExp, monthlyData };
  }, [transactions]);

  return (
    <div className="page active page-fade" id="page-insights">
      <div className="section-header">
        <div>
          <div className="section-title">Insights</div>
          <div className="section-sub">Spending patterns &amp; analysis</div>
        </div>
      </div>

      <div className="insights-grid">
        <div className="insight-card">
          <div className="insight-badge warning">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 6v4m0 4h.01"/></svg>
            Top Category
          </div>
          <div className="insight-title">Highest Spending</div>
          <div className="insight-number" style={{ color: CATEGORY_COLORS[topCat?.[0]] || 'var(--text-1)' }}>
            {CATEGORY_EMOJI[topCat?.[0]] || ''} {topCat?.[0] || '—'}
          </div>
          <div className="insight-body">
            {fmt(topCat?.[1] || 0)} spent · {topCat ? Math.round((topCat[1]/monthlyData.reduce((acc, curr) => acc + curr.val, 0))*100) : 0}% of total expenses
          </div>
        </div>
        
        <div className="insight-card">
          <div className="insight-badge success">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/></svg>
            Savings
          </div>
          <div className="insight-title">Savings Rate</div>
          <div className="insight-number" style={{ color: savingsRate > 20 ? 'var(--green)' : savingsRate > 0 ? 'var(--amber)' : 'var(--red)' }}>
            {savingsRate}%
          </div>
          <div className="insight-body">
            {savingsRate >= 20 ? "Excellent! You're saving well above the 20% benchmark." : savingsRate > 0 ? "Try to reach 20% savings rate." : "Expenses exceed income this period."}
          </div>
        </div>
        
        <div className="insight-card">
          <div className="insight-badge info">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
            Avg Spend
          </div>
          <div className="insight-title">Avg per Expense</div>
          <div className="insight-number">{fmt(avgTx)}</div>
          <div className="insight-body">Across {expensesLength} expense transactions recorded this period.</div>
        </div>
      </div>

      <div className="monthly-compare chart-card">
        <div className="chart-header">
          <div>
            <div className="chart-title">Monthly Expense Comparison</div>
            <div className="chart-subtitle">Last 6 months</div>
          </div>
        </div>
        <div>
          {monthlyData.map((m, i) => (
            <div key={i} className="compare-row">
              <div className="compare-month">{m.label}</div>
              <div className="compare-bar-wrap">
                <div 
                  className="compare-bar" 
                  style={{ 
                    width: mounted ? `${m.pct}%` : '0%', 
                    background: m.isLast ? 'var(--accent)' : 'rgba(59,130,246,0.4)' 
                  }}
                />
              </div>
              <div className="compare-val">{fmt(m.val)}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="chart-card">
        <div className="chart-header">
          <div>
            <div className="chart-title">Income vs Expenses</div>
            <div className="chart-subtitle">Monthly breakdown</div>
          </div>
        </div>
        <IncomeExpenseChart transactions={transactions} />
      </div>
    </div>
  );
}
