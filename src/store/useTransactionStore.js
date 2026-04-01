import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { MOCK_TRANSACTIONS } from './mockData';

export const useTransactionStore = create(
  devtools(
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
    { name: 'TransactionStore' },
  ),
);
