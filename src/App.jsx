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

      <main className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 pb-16 pt-6 sm:pt-8">

        <section aria-label="Financial overview" className="mb-6 sm:mb-8">
          <h2 className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] text-[oklch(45%_0.013_240)] mb-3 sm:mb-4">
            Overview
          </h2>
          <div className="grid grid-cols-1 xs:grid-cols-3 gap-3 sm:gap-4">
            <SummaryCard label="Net Balance"    value={allMetrics.netCashflow}   type="balance" />
            <SummaryCard label="Total Income"   value={allMetrics.totalIncome}   type="income"  />
            <SummaryCard label="Total Expenses" value={allMetrics.totalExpenses} type="expense" />
          </div>
        </section>

        <section aria-label="Analytics" className="mb-6 sm:mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6">

            <div className="lg:col-span-3 rounded-xl border border-[oklch(22%_0.012_240)] bg-[oklch(16%_0.010_240)] p-4 sm:p-5">
              <div className="mb-4 sm:mb-5">
                <h2 className="text-sm font-semibold text-[oklch(90%_0.006_240)]">Balance Trend</h2>
                <p className="text-[11px] text-[oklch(45%_0.013_240)] mt-0.5">Cumulative net cashflow · last 30 days</p>
              </div>
              <BalanceTrendChart transactions={transactions} />
            </div>

            <div className="lg:col-span-2 rounded-xl border border-[oklch(22%_0.012_240)] bg-[oklch(16%_0.010_240)] p-4 sm:p-5">
              <div className="mb-4 sm:mb-5">
                <h2 className="text-sm font-semibold text-[oklch(90%_0.006_240)]">Spending Breakdown</h2>
                <p className="text-[11px] text-[oklch(45%_0.013_240)] mt-0.5">By category · all time</p>
              </div>
              <SpendingDonutChart transactions={transactions} />
            </div>

          </div>
        </section>

        <section aria-label="Transactions">

          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[oklch(90%_0.006_240)]">Transactions</h2>
              <p className="text-[11px] text-[oklch(45%_0.013_240)] mt-0.5">
                {visible.length} of {transactions.length} entries
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {searchQuery && (
                <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[oklch(22%_0.012_240)] text-[11px] text-[oklch(70%_0.010_240)]">
                  "{searchQuery}"
                  <button onClick={() => setSearchQuery('')} className="text-[oklch(45%_0.013_240)] hover:text-white cursor-pointer">×</button>
                </span>
              )}
              {typeFilter !== 'all' && (
                <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[oklch(22%_0.012_240)] text-[11px] text-[oklch(70%_0.010_240)]">
                  {typeFilter}
                  <button onClick={() => useFilterStore.getState().setTypeFilter('all')} className="text-[oklch(45%_0.013_240)] hover:text-white cursor-pointer">×</button>
                </span>
              )}
              {(searchQuery || typeFilter !== 'all') && (
                <button
                  id="clear-all-filters"
                  onClick={resetFilters}
                  className="px-2 py-1 text-[11px] text-[oklch(45%_0.013_240)] hover:text-[oklch(70%_0.010_240)] transition-colors cursor-pointer"
                >
                  Clear all
                </button>
              )}

              <ExportMenu transactions={visible} />

              {isAdmin && (
                <button
                  id="add-transaction-btn"
                  onClick={openAdd}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[oklch(55%_0.22_265)] hover:bg-[oklch(62%_0.22_265)] text-white text-xs font-semibold transition-colors cursor-pointer shadow-[0_0_12px_oklch(55%_0.22_265/0.35)]"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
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
