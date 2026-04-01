import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

/**
 * @typedef {'date-desc'|'date-asc'|'amount-desc'|'amount-asc'} SortKey
 */

/**
 * @typedef {Object} FilterState
 * @property {string}   searchQuery      - Free-text search (name or category)
 * @property {SortKey}  sortKey          - Active sort order
 * @property {string[]} categoryFilter   - Active category inclusions (empty = all)
 * @property {'all'|'income'|'expense'} typeFilter - Type filter
 * @property {(query: string) => void}          setSearchQuery
 * @property {(key: SortKey) => void}           setSortKey
 * @property {(categories: string[]) => void}   setCategoryFilter
 * @property {('all'|'income'|'expense') => void} setTypeFilter
 * @property {() => void}                        resetFilters
 */

/** @type {import('zustand').StoreApi<FilterState>} */
export const useFilterStore = create(
  devtools(
    (set) => ({
      // ── State ─────────────────────────────────────────────────────────────
      searchQuery: '',
      sortKey: 'date-desc',
      categoryFilter: [],       // empty array = "show all categories"
      typeFilter: 'all',        // 'all' | 'income' | 'expense'

      // ── Actions ───────────────────────────────────────────────────────────

      /**
       * Update the free-text search query.
       * Matches against `name` and `category` fields.
       * @param {string} query
       */
      setSearchQuery: (query) =>
        set({ searchQuery: query }, false, 'filters/setSearchQuery'),

      /**
       * Change the active sort order.
       * @param {SortKey} key
       */
      setSortKey: (key) =>
        set({ sortKey: key }, false, 'filters/setSortKey'),

      /**
       * Set category inclusion list.
       * Pass an empty array to show all categories.
       * @param {string[]} categories
       */
      setCategoryFilter: (categories) =>
        set({ categoryFilter: categories }, false, 'filters/setCategoryFilter'),

      /**
       * Filter by transaction type.
       * @param {'all'|'income'|'expense'} type
       */
      setTypeFilter: (type) =>
        set({ typeFilter: type }, false, 'filters/setTypeFilter'),

      /**
       * Reset all filters to defaults.
       */
      resetFilters: () =>
        set(
          { searchQuery: '', sortKey: 'date-desc', categoryFilter: [], typeFilter: 'all' },
          false,
          'filters/reset',
        ),
    }),
    { name: 'FilterStore' },
  ),
);
