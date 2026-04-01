import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { MOCK_TRANSACTIONS } from './mockData';

/**
 * @typedef {Object} Transaction
 * @property {string}  id        - Unique identifier (e.g. 'txn_001')
 * @property {string}  date      - ISO 8601 date string
 * @property {number}  amount    - Positive = income, negative = expense
 * @property {string}  category  - Human-readable category label
 * @property {string}  name      - Transaction description / payee
 * @property {'income'|'expense'} type - Explicit type discriminant
 * @property {string}  [note]    - Optional additional context
 */

/**
 * @typedef {Object} TransactionState
 * @property {Transaction[]} transactions             - All transactions in the ledger
 * @property {boolean}       isLoading                - Async loading guard
 * @property {string|null}   error                    - Last error message, or null
 * @property {(tx: Transaction) => void}  addTransaction
 * @property {(id: string, patch: Partial<Transaction>) => void} updateTransaction
 * @property {(id: string) => void} deleteTransaction
 * @property {() => void}    resetTransactions
 */

/** @type {import('zustand').StoreApi<TransactionState>} */
export const useTransactionStore = create(
  devtools(
    (set) => ({
      // ── State ─────────────────────────────────────────────────────────────
      transactions: MOCK_TRANSACTIONS,
      isLoading: false,
      error: null,

      // ── Actions ───────────────────────────────────────────────────────────

      /**
       * Add a new transaction to the top of the ledger.
       * Admin-only action — UI layer enforces the role guard.
       * @param {Transaction} transaction
       */
      addTransaction: (transaction) =>
        set(
          (state) => ({
            transactions: [transaction, ...state.transactions],
          }),
          false,
          'transactions/add',
        ),

      /**
       * Patch an existing transaction by ID.
       * Silently no-ops if the ID is not found.
       * @param {string} id
       * @param {Partial<Transaction>} patch
       */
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

      /**
       * Remove a transaction by ID.
       * Admin-only action — UI layer enforces the role guard.
       * @param {string} id
       */
      deleteTransaction: (id) =>
        set(
          (state) => ({
            transactions: state.transactions.filter((tx) => tx.id !== id),
          }),
          false,
          'transactions/delete',
        ),

      /**
       * Reset ledger to original mock data.
       * Useful for demo / testing flows.
       */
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
