import { useAppStore, useFilterStore, useAuthStore, useTransactionStore } from '../../store';

export function TopBar({ onOpenAddTransaction }) {
  const { activePage, toggleSidebar, setActivePage } = useAppStore();
  const { searchQuery, setSearchQuery } = useFilterStore();
  const { userRole } = useAuthStore();
  const transactions = useTransactionStore(s => s.transactions);
  const isAdmin = userRole === 'Admin';

  const titleMap = {
    dashboard: 'Dashboard',
    transactions: 'Transactions',
    insights: 'Insights'
  };

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val.length > 0 && activePage !== 'transactions') {
      setActivePage('transactions');
    }
  };

  const handleExport = () => {
    // Basic CSV export matching exactly the user HTML JS logic
    const rows = [['ID', 'Name', 'Amount', 'Type', 'Category', 'Date', 'Note']];
    transactions.forEach(t => {
      rows.push([t.id, t.name, t.amount, t.type, t.category, t.date, t.note || '']);
    });
    const csv = rows.map(r => r.map(c => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a'); 
    a.href = URL.createObjectURL(blob);
    a.download = 'zorvyn_transactions.csv'; 
    a.click();
    useAppStore.getState().addToast('CSV exported', 'success');
  };

  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button className="hamburger" onClick={toggleSidebar}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
        <div className="topbar-title">{titleMap[activePage]}</div>
      </div>
      
      <div className="topbar-actions">
        <div className="topbar-search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input 
            type="text" 
            placeholder="Search transactions…" 
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>
        
        <button className="btn btn-ghost" onClick={handleExport}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Export
        </button>
        
        {isAdmin && (
          <button className="btn btn-primary" onClick={onOpenAddTransaction}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add Transaction
          </button>
        )}
      </div>
    </header>
  );
}
