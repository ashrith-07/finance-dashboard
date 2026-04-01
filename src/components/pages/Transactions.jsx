import { useFilterStore, useTransactionStore, useAuthStore, selectVisibleTransactions, selectUniqueCategories } from '../../store';
import { CATEGORY_COLORS, CATEGORY_EMOJI, tagClass } from '../../utils/constants';

const fmt = (n) => '₹' + Math.abs(n).toLocaleString('en-IN');
const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export function Transactions({ onEdit }) {
  const transactions = useTransactionStore(s => s.transactions);
  const deleteTransaction = useTransactionStore(s => s.deleteTransaction);
  
  const { searchQuery, sortKey, typeFilter, categoryFilter, setSearchQuery, setSortKey, setTypeFilter, setCategoryFilter } = useFilterStore();
  const isAdmin = useAuthStore(s => s.userRole) === 'Admin';

  const visible = selectVisibleTransactions(transactions, { searchQuery, sortKey, typeFilter, categoryFilter: categoryFilter[0] || '' });
  const uniqueCategories = selectUniqueCategories(transactions);

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  return (
    <div className="page active page-fade" id="page-transactions">
      <div className="section-header">
        <div>
          <div className="section-title">Transactions</div>
          <div className="section-sub">All financial activity</div>
        </div>
      </div>

      <div className="filter-bar">
        <input 
          className="filter-input" 
          type="text" 
          placeholder="Search…" 
          style={{ width: '180px' }} 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select 
          className="filter-select" 
          value={typeFilter === 'all' ? '' : typeFilter} 
          onChange={(e) => setTypeFilter(e.target.value || 'all')}
        >
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select 
          className="filter-select" 
          value={categoryFilter[0] || ''} 
          onChange={(e) => setCategoryFilter(e.target.value ? [e.target.value] : [])}
        >
          <option value="">All Categories</option>
          {uniqueCategories.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select 
          className="filter-select" 
          value={sortKey} 
          onChange={(e) => setSortKey(e.target.value)}
        >
          {/* Note: In selectors.js, our sort values are date-desc, not date_desc. We use our store values. */}
          <option value="date-desc">Date (Newest)</option>
          <option value="date-asc">Date (Oldest)</option>
          <option value="amount-desc">Amount (High)</option>
          <option value="amount-asc">Amount (Low)</option>
        </select>
        <div className="filter-count">
          {visible.length} of {transactions.length}
        </div>
      </div>

      <div className="tx-table-wrap">
        <table className="tx-table">
          <thead>
            <tr>
              <th>Transaction</th>
              <th>Category</th>
              <th>Date</th>
              <th>Type</th>
              <th>Amount</th>
              {isAdmin && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? (
              <tr>
                <td colSpan={isAdmin ? 6 : 5}>
                  <div className="empty-state">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
                      <rect x="9" y="3" width="6" height="4" rx="1"/>
                    </svg>
                    <h3>No transactions found</h3><p>Try adjusting your filters</p>
                  </div>
                </td>
              </tr>
            ) : visible.map(t => (
              <tr key={t.id}>
                <td>
                  <div className="tx-merchant">
                    <div className="tx-icon" style={{ background: `${CATEGORY_COLORS[t.category] || '#8ea0bb'}18` }}>
                      {CATEGORY_EMOJI[t.category] || '💳'}
                    </div>
                    <div>
                      <div className="tx-name">{t.name}</div>
                      {t.note && <div className="tx-desc">{t.note}</div>}
                    </div>
                  </div>
                </td>
                <td><span className={`tag ${tagClass(t.category)}`}>{t.category}</span></td>
                <td style={{ fontFamily: 'var(--mono)', fontSize: '12px', color: 'var(--text-2)' }}>{fmtDate(t.date)}</td>
                <td><span className={`type-pill type-${t.type}`}>{t.type}</span></td>
                <td>
                  <span className={t.type === 'income' ? 'amount-pos' : 'amount-neg'}>
                    {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
                  </span>
                </td>
                {isAdmin && (
                  <td>
                    <div className="tx-actions">
                      <button className="icon-btn" onClick={() => onEdit(t)} title="Edit">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                      </button>
                      <button className="icon-btn" onClick={() => handleDelete(t.id)} title="Delete" style={{ color: 'var(--red)', borderColor: 'rgba(244,63,94,0.2)' }}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
