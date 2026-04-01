import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export const useFilterStore = create(
  devtools(
    (set) => ({
      searchQuery: '',
      sortKey: 'date-desc',
      categoryFilter: [],
      typeFilter: 'all',

      setSearchQuery: (query) =>
        set({ searchQuery: query }, false, 'filters/setSearchQuery'),

      setSortKey: (key) =>
        set({ sortKey: key }, false, 'filters/setSortKey'),

      setCategoryFilter: (categories) =>
        set({ categoryFilter: categories }, false, 'filters/setCategoryFilter'),

      setTypeFilter: (type) =>
        set({ typeFilter: type }, false, 'filters/setTypeFilter'),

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
