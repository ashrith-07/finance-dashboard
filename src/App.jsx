import './App.css';
import { useTransactionStore, useFilterStore, useAuthStore, selectVisibleTransactions, selectSummaryMetrics, selectEmptyState } from './store';

/**
 * App.jsx — Root shell.
 *
 * Currently a lightweight smoke-test harness that proves the store layer
 * is wired correctly. Replace the body with real UI components as you build
 * out the dashboard pages.
 */
function App() {
  // ── Store subscriptions ─────────────────────────────────────────────────
  const transactions  = useTransactionStore((s) => s.transactions);
  const filters       = useFilterStore((s) => s);
  const { userRole, toggleRole, isAdmin } = useAuthStore();

  // ── Derived data (pure selectors — zero side-effects) ──────────────────
  const visible     = selectVisibleTransactions(transactions, filters);
  const metrics     = selectSummaryMetrics(visible);
  const emptyState  = selectEmptyState(transactions, visible, filters);

  const fmt = (n) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

  return (
    <main style={{ padding: '2rem', fontFamily: 'var(--font-sans)', color: 'var(--color-neutral-100)' }}>
      {/* Role badge */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700 }}>
          Finance Dashboard
        </h1>
        <button
          id="role-toggle"
          onClick={toggleRole}
          style={{
            padding: '6px 14px',
            borderRadius: 6,
            border: '1px solid var(--color-accent-400)',
            background: isAdmin() ? 'var(--color-accent-600)' : 'transparent',
            color: 'var(--color-neutral-100)',
            cursor: 'pointer',
            fontSize: '0.875rem',
            fontWeight: 600,
          }}
        >
          Role: {userRole}
        </button>
      </div>

      {/* Metrics summary */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        {[
          { label: 'Total Income', value: fmt(metrics.totalIncome),    color: 'var(--color-up)' },
          { label: 'Total Expenses', value: fmt(metrics.totalExpenses), color: 'var(--color-down)' },
          { label: 'Net Cashflow', value: fmt(metrics.netCashflow),    color: metrics.netCashflow >= 0 ? 'var(--color-up)' : 'var(--color-down)' },
        ].map(({ label, value, color }) => (
          <div
            key={label}
            style={{
              padding: '1.25rem',
              borderRadius: 10,
              background: 'var(--color-neutral-900)',
              border: '1px solid var(--color-neutral-800)',
            }}
          >
            <p style={{ margin: '0 0 4px', fontSize: '0.75rem', color: 'var(--color-neutral-400)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</p>
            <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color }}>{value}</p>
          </div>
        ))}
      </section>

      {/* Filters row */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <input
          id="search-input"
          type="search"
          placeholder="Search by name or category…"
          value={filters.searchQuery}
          onChange={(e) => filters.setSearchQuery(e.target.value)}
          style={{
            flex: 1,
            minWidth: 220,
            padding: '8px 12px',
            borderRadius: 6,
            border: '1px solid var(--color-neutral-700)',
            background: 'var(--color-neutral-900)',
            color: 'var(--color-neutral-100)',
            fontSize: '0.875rem',
          }}
        />
        <select
          id="type-filter"
          value={filters.typeFilter}
          onChange={(e) => filters.setTypeFilter(e.target.value)}
          style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid var(--color-neutral-700)', background: 'var(--color-neutral-900)', color: 'var(--color-neutral-100)', fontSize: '0.875rem' }}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select
          id="sort-select"
          value={filters.sortKey}
          onChange={(e) => filters.setSortKey(e.target.value)}
          style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid var(--color-neutral-700)', background: 'var(--color-neutral-900)', color: 'var(--color-neutral-100)', fontSize: '0.875rem' }}
        >
          <option value="date-desc">Date ↓ (newest)</option>
          <option value="date-asc">Date ↑ (oldest)</option>
          <option value="amount-desc">Amount ↓ (largest)</option>
          <option value="amount-asc">Amount ↑ (smallest)</option>
        </select>
        {(filters.searchQuery || filters.typeFilter !== 'all') && (
          <button id="clear-filters" onClick={filters.resetFilters} style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid var(--color-neutral-700)', background: 'transparent', color: 'var(--color-neutral-400)', fontSize: '0.875rem', cursor: 'pointer' }}>
            Clear filters
          </button>
        )}
      </div>

      {/* Transaction count */}
      <p style={{ margin: '0 0 1rem', fontSize: '0.875rem', color: 'var(--color-neutral-500)' }}>
        Showing {visible.length} of {transactions.length} transactions
      </p>

      {/* Empty state */}
      {emptyState.isEmpty ? (
        <div
          id="empty-state"
          style={{
            padding: '4rem 2rem',
            textAlign: 'center',
            color: 'var(--color-neutral-500)',
            borderRadius: 10,
            border: '1px dashed var(--color-neutral-800)',
          }}
        >
          <p style={{ fontSize: '1rem', margin: 0 }}>{emptyState.message}</p>
          {emptyState.reason === 'no-results' && (
            <button
              onClick={filters.resetFilters}
              style={{ marginTop: '1rem', padding: '8px 16px', borderRadius: 6, border: '1px solid var(--color-accent-400)', background: 'transparent', color: 'var(--color-accent-400)', cursor: 'pointer', fontSize: '0.875rem' }}
            >
              Clear all filters
            </button>
          )}
        </div>
      ) : (
        /* Transaction list */
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {visible.map((tx) => (
            <li
              key={tx.id}
              id={`tx-${tx.id}`}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.875rem 1rem',
                borderRadius: 8,
                background: 'var(--color-neutral-900)',
                border: '1px solid var(--color-neutral-800)',
              }}
            >
              <div>
                <p style={{ margin: 0, fontWeight: 500, fontSize: '0.9rem' }}>{tx.name}</p>
                <p style={{ margin: '2px 0 0', fontSize: '0.75rem', color: 'var(--color-neutral-500)' }}>
                  {tx.category} · {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
              <span style={{ fontWeight: 700, fontSize: '1rem', color: tx.type === 'income' ? 'var(--color-up)' : 'var(--color-down)' }}>
                {tx.type === 'income' ? '+' : ''}{fmt(tx.amount)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;
