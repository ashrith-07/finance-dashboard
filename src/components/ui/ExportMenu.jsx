import { useState, useRef, useEffect } from 'react';

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function toCSV(transactions) {
  const header = ['ID', 'Date', 'Name', 'Category', 'Type', 'Amount', 'Note'];
  const rows = transactions.map((tx) => [
    tx.id,
    new Date(tx.date).toLocaleDateString('en-US'),
    `"${tx.name.replace(/"/g, '""')}"`,
    tx.category,
    tx.type,
    tx.amount.toFixed(2),
    `"${(tx.note ?? '').replace(/"/g, '""')}"`,
  ]);
  return [header, ...rows].map((r) => r.join(',')).join('\n');
}

export function ExportMenu({ transactions, label = 'Export' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const ts = new Date().toISOString().slice(0, 10);

  const exportCSV = () => {
    downloadFile(toCSV(transactions), `ledger-export-${ts}.csv`, 'text/csv');
    setOpen(false);
  };

  const exportJSON = () => {
    downloadFile(JSON.stringify(transactions, null, 2), `ledger-export-${ts}.json`, 'application/json');
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        id="export-menu-trigger"
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
          open
            ? 'bg-[oklch(22%_0.012_240)] border-[oklch(32%_0.013_240)] text-[oklch(80%_0.008_240)]'
            : 'border-[oklch(22%_0.012_240)] text-[oklch(58%_0.012_240)] hover:border-[oklch(32%_0.013_240)] hover:text-[oklch(80%_0.008_240)]'
        }`}
      >
        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 2v9M5 8l3 3 3-3" />
          <path d="M2 13h12" />
        </svg>
        {label}
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={`transition-transform ${open ? 'rotate-180' : ''}`}>
          <path d="M2 3.5l3 3 3-3" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1.5 w-44 rounded-lg border border-[oklch(22%_0.012_240)] bg-[oklch(16%_0.010_240)] shadow-xl z-20 overflow-hidden">
          <div className="px-3 py-2 border-b border-[oklch(22%_0.012_240)]">
            <p className="text-[10px] text-[oklch(45%_0.013_240)] font-medium uppercase tracking-wide">
              {transactions.length} transactions
            </p>
          </div>
          <button
            id="export-csv"
            onClick={exportCSV}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 text-xs text-[oklch(80%_0.008_240)] hover:bg-[oklch(22%_0.012_240)] transition-colors cursor-pointer"
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="oklch(65% 0.18 145)" strokeWidth="1.5" strokeLinecap="round">
              <rect x="2" y="2" width="12" height="12" rx="1.5" />
              <path d="M5 6h6M5 9h4" />
            </svg>
            Export as CSV
          </button>
          <button
            id="export-json"
            onClick={exportJSON}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 text-xs text-[oklch(80%_0.008_240)] hover:bg-[oklch(22%_0.012_240)] transition-colors cursor-pointer"
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="oklch(62% 0.22 265)" strokeWidth="1.5" strokeLinecap="round">
              <path d="M6 3H4a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h2" />
              <path d="M10 3h2a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-2" />
              <path d="M8 7v2" />
            </svg>
            Export as JSON
          </button>
        </div>
      )}
    </div>
  );
}
