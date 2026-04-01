export function selectFilteredTransactions(transactions, filters) {
  const { searchQuery, categoryFilter, typeFilter } = filters;
  const q = searchQuery.trim().toLowerCase();

  return transactions.filter((tx) => {
    if (typeFilter !== 'all' && tx.type !== typeFilter) return false;
    if (categoryFilter.length > 0 && !categoryFilter.includes(tx.category)) return false;
    if (q) {
      const haystack = `${tx.name} ${tx.category}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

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

export function selectVisibleTransactions(transactions, filters) {
  const filtered = selectFilteredTransactions(transactions, filters);
  return selectSortedTransactions(filtered, filters.sortKey);
}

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

export function selectUniqueCategories(transactions) {
  if (!transactions.length) return [];
  return [...new Set(transactions.map((tx) => tx.category))].sort();
}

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
