/**
 * selectors.js — Pure derived-data functions.
 *
 * These are intentionally NOT Zustand selectors (i.e., not `store.getState()`).
 * Instead they're plain functions that take state slices and return derived values.
 *
 * Benefits:
 *   - Fully testable in isolation (no store dependency)
 *   - Composable — can be called from anywhere
 *   - Predictable — same inputs → same outputs, every time
 *
 * Usage in components:
 *   const transactions = useTransactionStore((s) => s.transactions);
 *   const filters      = useFilterStore((s) => s);
 *   const visible      = selectFilteredTransactions(transactions, filters);
 */

// ─── Filtering ──────────────────────────────────────────────────────────────

/**
 * Filter a transaction list by type, category, and free-text search.
 *
 * @param {import('./useTransactionStore').Transaction[]} transactions
 * @param {{ searchQuery: string, categoryFilter: string[], typeFilter: string }} filters
 * @returns {import('./useTransactionStore').Transaction[]}
 */
export function selectFilteredTransactions(transactions, filters) {
  const { searchQuery, categoryFilter, typeFilter } = filters;
  const q = searchQuery.trim().toLowerCase();

  return transactions.filter((tx) => {
    // Type filter
    if (typeFilter !== 'all' && tx.type !== typeFilter) return false;

    // Category multi-select (empty array = show all)
    if (categoryFilter.length > 0 && !categoryFilter.includes(tx.category)) return false;

    // Free-text search against name and category
    if (q) {
      const haystack = `${tx.name} ${tx.category}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });
}

// ─── Sorting ────────────────────────────────────────────────────────────────

/**
 * Sort a transaction list by the active sort key.
 * Returns a new array — never mutates the input.
 *
 * @param {import('./useTransactionStore').Transaction[]} transactions
 * @param {import('./useFilterStore').SortKey} sortKey
 * @returns {import('./useTransactionStore').Transaction[]}
 */
export function selectSortedTransactions(transactions, sortKey) {
  const arr = [...transactions];
  switch (sortKey) {
    case 'date-desc':
      return arr.sort((a, b) => new Date(b.date) - new Date(a.date));
    case 'date-asc':
      return arr.sort((a, b) => new Date(a.date) - new Date(b.date));
    case 'amount-desc':
      return arr.sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount));
    case 'amount-asc':
      return arr.sort((a, b) => Math.abs(a.amount) - Math.abs(b.amount));
    default:
      return arr;
  }
}

/**
 * Apply both filter and sort in one call.
 *
 * @param {import('./useTransactionStore').Transaction[]} transactions
 * @param {import('./useFilterStore').FilterState} filters
 * @returns {import('./useTransactionStore').Transaction[]}
 */
export function selectVisibleTransactions(transactions, filters) {
  const filtered = selectFilteredTransactions(transactions, filters);
  return selectSortedTransactions(filtered, filters.sortKey);
}

// ─── Aggregates ─────────────────────────────────────────────────────────────

/**
 * Compute high-level summary metrics from a transaction array.
 * Safe to call with an empty array — all values default to 0.
 *
 * @param {import('./useTransactionStore').Transaction[]} transactions
 * @returns {{
 *   totalIncome: number,
 *   totalExpenses: number,
 *   netCashflow: number,
 *   transactionCount: number,
 *   avgTransactionAmount: number,
 * }}
 */
export function selectSummaryMetrics(transactions) {
  if (!transactions.length) {
    return {
      totalIncome: 0,
      totalExpenses: 0,
      netCashflow: 0,
      transactionCount: 0,
      avgTransactionAmount: 0,
    };
  }

  const totalIncome = transactions
    .filter((tx) => tx.type === 'income')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalExpenses = transactions
    .filter((tx) => tx.type === 'expense')
    .reduce((sum, tx) => sum + Math.abs(tx.amount), 0);

  return {
    totalIncome,
    totalExpenses,
    netCashflow: totalIncome - totalExpenses,
    transactionCount: transactions.length,
    avgTransactionAmount:
      transactions.reduce((sum, tx) => sum + Math.abs(tx.amount), 0) / transactions.length,
  };
}

/**
 * Extract a sorted list of all unique categories from a transaction set.
 * Safe with an empty array.
 *
 * @param {import('./useTransactionStore').Transaction[]} transactions
 * @returns {string[]}
 */
export function selectUniqueCategories(transactions) {
  if (!transactions.length) return [];
  return [...new Set(transactions.map((tx) => tx.category))].sort();
}

// ─── Empty-state helpers ────────────────────────────────────────────────────

/**
 * Reasons why a filtered result might be empty.
 * Used to provide actionable empty-state copy in the UI.
 *
 * @param {import('./useTransactionStore').Transaction[]} allTransactions
 * @param {import('./useTransactionStore').Transaction[]} visibleTransactions
 * @param {import('./useFilterStore').FilterState} filters
 * @returns {{ isEmpty: boolean, reason: 'no-data'|'no-results'|null, message: string }}
 */
export function selectEmptyState(allTransactions, visibleTransactions, filters) {
  if (allTransactions.length === 0) {
    return {
      isEmpty: true,
      reason: 'no-data',
      message: 'No transactions recorded yet. Add your first transaction to get started.',
    };
  }
  if (visibleTransactions.length === 0) {
    const hasActiveFilters =
      filters.searchQuery.trim() ||
      filters.typeFilter !== 'all' ||
      filters.categoryFilter.length > 0;

    return {
      isEmpty: true,
      reason: 'no-results',
      message: hasActiveFilters
        ? 'No transactions match your current filters. Try adjusting your search or clearing the filters.'
        : 'No transactions found.',
    };
  }
  return { isEmpty: false, reason: null, message: '' };
}
