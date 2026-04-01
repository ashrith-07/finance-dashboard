/**
 * store/index.js — Barrel export for all store hooks and selectors.
 *
 * Import everything from '@/store' (once path aliases are configured)
 * or 'src/store' to keep component import lines clean.
 *
 * @example
 *   import { useTransactionStore, useFilterStore, useAuthStore } from '../store';
 *   import { selectVisibleTransactions, selectSummaryMetrics } from '../store';
 */

export { useTransactionStore } from './useTransactionStore';
export { useFilterStore }      from './useFilterStore';
export { useAuthStore }        from './useAuthStore';

export {
  selectFilteredTransactions,
  selectSortedTransactions,
  selectVisibleTransactions,
  selectSummaryMetrics,
  selectUniqueCategories,
  selectEmptyState,
} from './selectors';
