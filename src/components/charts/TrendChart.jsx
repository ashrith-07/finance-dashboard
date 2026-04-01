import { useMemo, useRef, useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  BarElement,
  ArcElement
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

ChartJS.defaults.color = '#8ea0bb';
ChartJS.defaults.borderColor = 'rgba(255,255,255,0.06)';
ChartJS.defaults.font.family = "'DM Mono', monospace";

export function TrendChart({ transactions, period }) {
  const chartRef = useRef(null);
  const [gradient, setGradient] = useState(null);

  useEffect(() => {
    if (chartRef.current) {
      const ctx = chartRef.current.canvas.getContext('2d');
      const grad = ctx.createLinearGradient(0, 0, 0, 220);
      grad.addColorStop(0, 'rgba(59,130,246,0.25)');
      grad.addColorStop(1, 'rgba(59,130,246,0)');
      setGradient(grad);
    }
  }, []);

  const chartData = useMemo(() => {
    const days = period === '7d' ? 7 : period === '30d' ? 30 : 90;
    const labels = [];
    const values = [];
    
    for (let i = days - 1; i >= 0; i--) {
      const dt = new Date(); 
      dt.setDate(dt.getDate() - i);
      const dateStr = dt.toISOString().split('T')[0];
      labels.push(dt.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }));
      
      const dayTxs = transactions.filter(t => t.date <= dateStr);
      const inc = dayTxs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
      const exp = dayTxs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
      values.push(inc - exp);
    }

    return {
      labels,
      datasets: [
        {
          data: values,
          borderColor: '#3b82f6',
          backgroundColor: gradient || 'rgba(59,130,246,0.1)',
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 5,
          pointHoverBackgroundColor: '#3b82f6',
          tension: 0.4,
          fill: true,
        }
      ]
    };
  }, [transactions, period, gradient]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#111926',
        borderColor: 'rgba(59,130,246,0.3)',
        borderWidth: 1,
        titleColor: '#8ea0bb',
        bodyColor: '#f0f4ff',
        callbacks: { 
          label: (context) => ' ₹' + context.parsed.y.toLocaleString('en-IN') 
        }
      }
    },
    scales: {
      x: { 
        grid: { display: false }, 
        ticks: { maxTicksLimit: 6, font: { size: 10 } } 
      },
      y: { 
        grid: { color: 'rgba(255,255,255,0.04)' }, 
        ticks: { font: { size: 10 }, callback: v => '₹' + (v/1000).toFixed(0) + 'k' } 
      }
    }
  };

  return (
    <div style={{ height: 220, position: 'relative' }}>
      <Line ref={chartRef} data={chartData} options={options} />
    </div>
  );
}
