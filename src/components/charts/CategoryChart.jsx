import { useMemo } from 'react';
import { Doughnut } from 'react-chartjs-2';

const CATEGORY_COLORS = {
  Food:          '#f59e0b',
  Transport:     '#3b82f6',
  Shopping:      '#8b5cf6',
  Utilities:     '#06b6d4',
  Health:        '#f43f5e',
  Entertainment: '#ec4899',
  Rent:          '#ef4444',
  Salary:        '#10b981',
  Freelance:     '#34d399',
  Investment:    '#60a5fa',
};

export function CategoryChart({ transactions }) {
  const chartData = useMemo(() => {
    const expenseTxs = transactions.filter(t => t.type === 'expense');
    const catMap = {};
    expenseTxs.forEach(t => { catMap[t.category] = (catMap[t.category] || 0) + Math.abs(t.amount); });
    const cats = Object.entries(catMap).sort((a, b) => b[1] - a[1]);

    return {
      labels: cats.map(c => c[0]),
      datasets: [{
        data: cats.map(c => c[1]),
        backgroundColor: cats.map(c => CATEGORY_COLORS[c[0]] || '#8ea0bb'),
        borderColor: '#111926',
        borderWidth: 2,
        hoverOffset: 6,
      }]
    };
  }, [transactions]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { 
        position: 'bottom', 
        labels: { padding: 12, font: { size: 10 }, boxWidth: 10, color: '#8ea0bb' } 
      },
      tooltip: {
        backgroundColor: '#111926',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        titleColor: '#f0f4ff',
        bodyColor: '#8ea0bb',
        callbacks: { 
          label: ctx => ' ₹' + ctx.parsed.toLocaleString('en-IN') 
        }
      }
    },
    cutout: '68%',
  };

  return (
    <div style={{ height: 220, position: 'relative' }}>
      <Doughnut data={chartData} options={options} />
    </div>
  );
}
