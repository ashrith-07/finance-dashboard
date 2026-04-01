import { useState, useMemo } from 'react';
import { SummaryCard } from '../cards/SummaryCard';
import { TrendChart } from '../charts/TrendChart';
import { CategoryChart } from '../charts/CategoryChart';
import { useTransactionStore } from '../../store';

const fmt = (n) => '₹' + Math.abs(n).toLocaleString('en-IN');

export function Dashboard() {
  const transactions = useTransactionStore(s => s.transactions);
  
  const [trendPeriod, setTrendPeriod] = useState('30d');

  const { income, expenses, balance, count } = useMemo(() => {
    const inc = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const exp = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    return { income: inc, expenses: exp, balance: inc - exp, count: transactions.length };
  }, [transactions]);

  // Providing static mock comparison metrics for UI fidelity to HTML design
  const periodLabel = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="page active page-fade" id="page-dashboard">
      <div className="section-header">
        <div>
          <div className="section-title">Financial Overview</div>
          <div className="section-sub">{periodLabel} · Real-time summary</div>
        </div>
      </div>

      <div className="stat-grid">
        <SummaryCard 
          title="Total Balance" 
          value={fmt(balance)} 
          type="balance" 
          trend="up" 
          comparison="8.3% vs last month" 
        />
        <SummaryCard 
          title="Total Income" 
          value={fmt(income)} 
          type="income" 
          trend="up" 
          comparison="12.1% vs last month" 
        />
        <SummaryCard 
          title="Total Expenses" 
          value={fmt(expenses)} 
          type="expense" 
          trend="down" 
          comparison="3.2% vs last month" 
        />
        <SummaryCard 
          title="Transactions" 
          value={count.toString()} 
          type="transactions" 
          trend="up" 
          comparison="5 this week" 
        />
      </div>

      <div className="charts-row">
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <div className="chart-title">Balance Trend</div>
              <div className="chart-subtitle">Running balance over time</div>
            </div>
            <div className="chart-tabs">
              {['7d', '30d', '90d'].map(p => (
                <button 
                  key={p} 
                  className={`chart-tab ${trendPeriod === p ? 'active' : ''}`}
                  onClick={() => setTrendPeriod(p)}
                >
                  {p.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
          <TrendChart transactions={transactions} period={trendPeriod} />
        </div>
        
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <div className="chart-title">Spending by Category</div>
              <div className="chart-subtitle">This month</div>
            </div>
          </div>
          <CategoryChart transactions={transactions} />
        </div>
      </div>
    </div>
  );
}
