import { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';

export function IncomeExpenseChart({ transactions }) {
  const chartData = useMemo(() => {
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

    const incomes = [];
    const expenses = [];
    
    months.forEach(m => {
      const txs = transactions.filter(t => {
        const dt = new Date(t.date);
        return dt.getMonth() === m.month && dt.getFullYear() === m.year;
      });
      incomes.push(txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0));
      expenses.push(txs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0));
    });

    return {
      labels: months.map(m => m.label),
      datasets: [
        { 
          label: 'Income', 
          data: incomes, 
          backgroundColor: 'rgba(16,185,129,0.7)', 
          borderRadius: 5, 
          borderSkipped: false 
        },
        { 
          label: 'Expenses', 
          data: expenses, 
          backgroundColor: 'rgba(244,63,94,0.7)', 
          borderRadius: 5, 
          borderSkipped: false 
        },
      ]
    };
  }, [transactions]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { font: { size: 10 }, boxWidth: 10 } },
      tooltip: {
        backgroundColor: '#111926',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        callbacks: { 
          label: (ctx) => ' ₹' + ctx.parsed.y.toLocaleString('en-IN') 
        }
      }
    },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { callback: v => '₹' + (v/1000).toFixed(0) + 'k' } }
    }
  };

  return (
    <div style={{ height: 200, position: 'relative' }}>
      <Bar data={chartData} options={options} />
    </div>
  );
}
