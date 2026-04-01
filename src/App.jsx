import { useState } from 'react';
import './App.css';
import { TopNav } from './components/layout/TopNav';
import { SummaryCard } from './components/cards/SummaryCard';
import { BalanceTrendChart } from './components/charts/BalanceTrendChart';
import { SpendingDonutChart } from './components/charts/SpendingDonutChart';
import { TransactionTable } from './components/table/TransactionTable';
import { TransactionFormModal } from './components/ui/TransactionFormModal';
import { ExportMenu } from './components/ui/ExportMenu';
import {
  useTransactionStore,
  useFilterStore,
  useAuthStore,
  selectVisibleTransactions,
  selectSummaryMetrics,
  selectEmptyState,
} from './store';

const genId = () => `txn_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

function App() {
  const transactions      = useTransactionStore((s) => s.transactions);
  const addTransaction    = useTransactionStore((s) => s.addTransaction);
  const updateTransaction = useTransactionStore((s) => s.updateTransaction);
  const deleteTransaction = useTransactionStore((s) => s.deleteTransaction);

  const searchQuery    = useFilterStore((s) => s.searchQuery);
  const sortKey        = useFilterStore((s) => s.sortKey);
  const typeFilter     = useFilterStore((s) => s.typeFilter);
  const categoryFilter = useFilterStore((s) => s.categoryFilter);
  const setSearchQuery = useFilterStore((s) => s.setSearchQuery);
  const setSortKey     = useFilterStore((s) => s.setSortKey);
  const resetFilters   = useFilterStore((s) => s.resetFilters);

  const userRole = useAuthStore((s) => s.userRole);
  const isAdmin  = userRole === 'Admin';

  const filters = { searchQuery, sortKey, typeFilter, categoryFilter };

  const visible    = selectVisibleTransactions(transactions, filters);
  const allMetrics = selectSummaryMetrics(transactions);
  const emptyState = selectEmptyState(transactions, visible, filters);

  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState('add');
  const [editTarget, setEditTarget] = useState(null);

  const openAdd = () => {
    setFormMode('add');
    setEditTarget(null);
    setFormOpen(true);
  };

  const openEdit = (tx) => {
    setFormMode('edit');
    setEditTarget(tx);
    setFormOpen(true);
  };

  const handleSave = (data) => {
    if (formMode === 'edit' && data.id) {
      updateTransaction(data.id, data);
    } else {
      addTransaction({ ...data, id: genId() });
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction? This cannot be undone.')) {
      deleteTransaction(id);
    }
  };

  return (
    <div className="min-h-screen bg-[oklch(11%_0.008_240)] text-[oklch(95%_0.004_240)]">
      <TopNav
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
        sortKey={sortKey}
        onSort={setSortKey}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-8 sm:pt-10">

        <section aria-label="Financial overview" className="mb-10 sm:mb-12">
          <p className="section-label mb-4">Overview</p>
          <div className="grid grid-cols-1 xs:grid-cols-3 gap-4">
            <SummaryCard label="Net Balance"    value={allMetrics.netCashflow}   type="balance" />
            <SummaryCard label="Total Income"   value={allMetrics.totalIncome}   type="income"  />
            <SummaryCard label="Total Expenses" value={allMetrics.totalExpenses} type="expense" />
          </div>
        </section>

        <section aria-label="Analytics" className="mb-10 sm:mb-12">
          <p className="section-label mb-4">Analytics</p>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

            <div className="lg:col-span-3 rounded-xl border border-[oklch(24%_0.013_240)] bg-[oklch(16%_0.010_240)] p-5 sm:p-6">
              <div className="mb-5">
                <h2 className="text-sm font-semibold leading-none text-[oklch(92%_0.005_240)] tracking-[-0.01em]">Balance Trend</h2>
                <p className="chart-subhead">Cumulative net cashflow · last 30 days</p>
              </div>
              <BalanceTrendChart transactions={transactions} />
            </div>

            <div className="lg:col-span-2 rounded-xl border border-[oklch(24%_0.013_240)] bg-[oklch(16%_0.010_240)] p-5 sm:p-6">
              <div className="mb-5">
                <h2 className="text-sm font-semibold leading-none text-[oklch(92%_0.005_240)] tracking-[-0.01em]">Spending Breakdown</h2>
                <p className="chart-subhead">By category · all time</p>
              </div>
              <SpendingDonutChart transactions={transactions} />
            </div>

          </div>
        </section>

        <section aria-label="Transactions">

          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-sm font-semibold leading-none text-[oklch(92%_0.005_240)] tracking-[-0.01em]">Transactions</h2>
              <p className="text-xs text-[oklch(45%_0.013_240)] mt-1.5 tabular">
                {visible.length} of {transactions.length} entries
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {searchQuery && (
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[oklch(22%_0.012_240)] border border-[oklch(28%_0.012_240)] text-xs text-[oklch(72%_0.010_240)]">
                  &ldquo;{searchQuery}&rdquo;
                  <button
                    onClick={() => setSearchQuery('')}
                    className="text-[oklch(45%_0.013_240)] hover:text-[oklch(80%_0.008_240)] transition-colors cursor-pointer leading-none"
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                </span>
              )}
              {typeFilter !== 'all' && (
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[oklch(22%_0.012_240)] border border-[oklch(28%_0.012_240)] text-xs text-[oklch(72%_0.010_240)]">
                  {typeFilter}
                  <button
                    onClick={() => useFilterStore.getState().setTypeFilter('all')}
                    className="text-[oklch(45%_0.013_240)] hover:text-[oklch(80%_0.008_240)] transition-colors cursor-pointer leading-none"
                    aria-label="Clear type filter"
                  >
                    ×
                  </button>
                </span>
              )}
              {(searchQuery || typeFilter !== 'all') && (
                <button
                  id="clear-all-filters"
                  onClick={resetFilters}
                  className="px-2.5 py-1 text-xs text-[oklch(45%_0.013_240)] hover:text-[oklch(72%_0.010_240)] transition-colors cursor-pointer"
                >
                  Clear all
                </button>
              )}

              <ExportMenu transactions={visible} />

              {isAdmin && (
                <button
                  id="add-transaction-btn"
                  onClick={openAdd}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[oklch(55%_0.22_265)] hover:bg-[oklch(60%_0.22_265)] active:bg-[oklch(50%_0.22_265)] active:scale-[0.97] text-white text-xs font-semibold transition-all duration-150 cursor-pointer shadow-[0_0_16px_oklch(55%_0.22_265/0.3)] focus-visible:ring-2 focus-visible:ring-[oklch(70%_0.20_265)] focus-visible:ring-offset-1 focus-visible:ring-offset-[oklch(11%_0.008_240)]"
                >
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M6 1v10M1 6h10" />
                  </svg>
                  Add Transaction
                </button>
              )}
            </div>
          </div>

          <TransactionTable
            transactions={visible}
            emptyState={emptyState}
            onEdit={openEdit}
            onDelete={handleDelete}
            onClearFilters={resetFilters}
          />
        </section>
      </main>

      <TransactionFormModal
        isOpen={formOpen}
        mode={formMode}
        initialData={editTarget}
        onSave={handleSave}
        onClose={() => setFormOpen(false)}
      />
    </div>
  );
}

export default App;
