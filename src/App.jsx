import { useState } from 'react';
import './App.css';
import { TopNav } from './components/layout/TopNav';
import { SummaryCard } from './components/cards/SummaryCard';
import { BalanceTrendChart } from './components/charts/BalanceTrendChart';
import { SpendingDonutChart } from './components/charts/SpendingDonutChart';
import { TransactionTable } from './components/table/TransactionTable';
import {
  useTransactionStore,
  useFilterStore,
  selectVisibleTransactions,
  selectSummaryMetrics,
  selectEmptyState,
} from './store';

function App() {
  // ── Store subscriptions ──────────────────────────────────────────────────
  const transactions         = useTransactionStore((s) => s.transactions);
  const deleteTransaction    = useTransactionStore((s) => s.deleteTransaction);

  const searchQuery  = useFilterStore((s) => s.searchQuery);
  const sortKey      = useFilterStore((s) => s.sortKey);
  const typeFilter   = useFilterStore((s) => s.typeFilter);
  const categoryFilter = useFilterStore((s) => s.categoryFilter);
  const setSearchQuery = useFilterStore((s) => s.setSearchQuery);
  const setSortKey   = useFilterStore((s) => s.setSortKey);
  const resetFilters = useFilterStore((s) => s.resetFilters);

  const filters = { searchQuery, sortKey, typeFilter, categoryFilter };

  // ── Derived data ─────────────────────────────────────────────────────────
  const visible    = selectVisibleTransactions(transactions, filters);
  const allMetrics = selectSummaryMetrics(transactions);  // overall metrics, unfiltered
  const emptyState = selectEmptyState(transactions, visible, filters);

  // ── Local UI state ───────────────────────────────────────────────────────
  const [editTarget, setEditTarget] = useState(null); // future edit modal hook point

  const handleEdit = (tx) => {
    setEditTarget(tx);
    // Edit modal/panel will be wired here in the next iteration
    console.info('[Admin] Edit transaction:', tx.id);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  return (
    <div className="min-h-screen bg-[oklch(11%_0.008_240)] text-[oklch(95%_0.004_240)]">
      {/* ── Navigation ──────────────────────────────────────────────────── */}
      <TopNav
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
        sortKey={sortKey}
        onSort={setSortKey}
      />

      {/* ── Main content ────────────────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 pt-8">

        {/* ── Overview cards ─────────────────────────────────────────────── */}
        <section aria-label="Financial overview" className="mb-8">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[oklch(45%_0.013_240)] mb-4">
            Overview
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <SummaryCard
              label="Net Balance"
              value={allMetrics.netCashflow}
              type="balance"
            />
            <SummaryCard
              label="Total Income"
              value={allMetrics.totalIncome}
              type="income"
            />
            <SummaryCard
              label="Total Expenses"
              value={allMetrics.totalExpenses}
              type="expense"
            />
          </div>
        </section>

        {/* ── Charts ─────────────────────────────────────────────────────── */}
        <section aria-label="Analytics" className="mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

            {/* Balance trend — takes 3/5 width on large screens */}
            <div className="lg:col-span-3 rounded-xl border border-[oklch(22%_0.012_240)] bg-[oklch(16%_0.010_240)] p-5">
              <div className="flex items-baseline justify-between mb-5">
                <div>
                  <h2 className="text-sm font-semibold text-[oklch(90%_0.006_240)]">
                    Balance Trend
                  </h2>
                  <p className="text-[11px] text-[oklch(45%_0.013_240)] mt-0.5">
                    Cumulative net cashflow · last 30 days
                  </p>
                </div>
              </div>
              <BalanceTrendChart transactions={transactions} />
            </div>

            {/* Spending breakdown — takes 2/5 width */}
            <div className="lg:col-span-2 rounded-xl border border-[oklch(22%_0.012_240)] bg-[oklch(16%_0.010_240)] p-5">
              <div className="mb-5">
                <h2 className="text-sm font-semibold text-[oklch(90%_0.006_240)]">
                  Spending Breakdown
                </h2>
                <p className="text-[11px] text-[oklch(45%_0.013_240)] mt-0.5">
                  By category · all time
                </p>
              </div>
              <SpendingDonutChart transactions={transactions} />
            </div>

          </div>
        </section>

        {/* ── Transactions table ──────────────────────────────────────────── */}
        <section aria-label="Transactions">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[oklch(90%_0.006_240)]">
                Transactions
              </h2>
              <p className="text-[11px] text-[oklch(45%_0.013_240)] mt-0.5">
                {visible.length} of {transactions.length} entries
              </p>
            </div>

            {/* Active filter pills */}
            {(searchQuery || typeFilter !== 'all' || categoryFilter.length > 0) && (
              <div className="flex items-center gap-2">
                {searchQuery && (
                  <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[oklch(22%_0.012_240)] text-[11px] text-[oklch(70%_0.010_240)]">
                    "{searchQuery}"
                    <button onClick={() => setSearchQuery('')} className="text-[oklch(45%_0.013_240)] hover:text-[oklch(70%_0.010_240)] cursor-pointer">×</button>
                  </span>
                )}
                {typeFilter !== 'all' && (
                  <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[oklch(22%_0.012_240)] text-[11px] text-[oklch(70%_0.010_240)]">
                    {typeFilter}
                    <button onClick={() => useFilterStore.getState().setTypeFilter('all')} className="text-[oklch(45%_0.013_240)] hover:text-[oklch(70%_0.010_240)] cursor-pointer">×</button>
                  </span>
                )}
                <button
                  id="clear-all-filters"
                  onClick={resetFilters}
                  className="px-2.5 py-1 text-[11px] text-[oklch(45%_0.013_240)] hover:text-[oklch(70%_0.010_240)] transition-colors cursor-pointer"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>

          <TransactionTable
            transactions={visible}
            emptyState={emptyState}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onClearFilters={resetFilters}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
