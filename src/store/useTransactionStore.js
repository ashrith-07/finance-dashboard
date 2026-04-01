import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { MOCK_TRANSACTIONS } from './mockData';

export const useTransactionStore = create(
  devtools(
    persist(
      (set) => ({
        transactions: MOCK_TRANSACTIONS,
        isLoading: false,
        error: null,

        addTransaction: (transaction) =>
          set(
            (state) => ({
              transactions: [transaction, ...state.transactions],
            }),
            false,
            'transactions/add',
          ),

        updateTransaction: (id, patch) =>
          set(
            (state) => ({
              transactions: state.transactions.map((tx) =>
                tx.id === id ? { ...tx, ...patch } : tx,
              ),
            }),
            false,
            'transactions/update',
          ),

        deleteTransaction: (id) =>
          set(
            (state) => ({
              transactions: state.transactions.filter((tx) => tx.id !== id),
            }),
            false,
            'transactions/delete',
          ),

        resetTransactions: () =>
          set(
            { transactions: MOCK_TRANSACTIONS, error: null },
            false,
            'transactions/reset',
          ),
      }),
      {
        name: 'finance-dashboard-transactions',
        version: 1, // Invalidates old cache
        partialize: (state) => ({ transactions: state.transactions }),
      },
    ),
    { name: 'TransactionStore' },
  ),
);
