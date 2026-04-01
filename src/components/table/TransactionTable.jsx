import { Badge } from '../ui/Badge';
import { EmptyState } from '../ui/EmptyState';
import { useAuthStore } from '../../store';

const fmtAmount = (n) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(Math.abs(n));

const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

function TransactionRow({ tx, onEdit, onDelete, isAdmin }) {
  const isIncome = tx.type === 'income';

  return (
    <tr
      id={`tx-${tx.id}`}
      className="group border-b border-[oklch(22%_0.012_240)] hover:bg-[oklch(16%_0.010_240/0.6)] transition-colors"
    >
      {/* Date */}
      <td className="py-3 pl-5 pr-3 text-xs text-[oklch(45%_0.013_240)] tabular-nums whitespace-nowrap">
        {fmtDate(tx.date)}
      </td>

      {/* Name + note */}
      <td className="py-3 px-3 max-w-xs">
        <p className="text-sm font-medium text-[oklch(90%_0.006_240)] truncate leading-snug">
          {tx.name}
        </p>
        {tx.note && (
          <p className="text-[11px] text-[oklch(45%_0.013_240)] truncate mt-0.5">{tx.note}</p>
        )}
      </td>

      {/* Category */}
      <td className="py-3 px-3 hidden md:table-cell">
        <Badge variant="neutral">{tx.category}</Badge>
      </td>

      {/* Type */}
      <td className="py-3 px-3 hidden sm:table-cell">
        <Badge variant={tx.type}>{isIncome ? 'Income' : 'Expense'}</Badge>
      </td>

      {/* Amount */}
      <td className="py-3 px-3 pr-5 text-right">
        <span className={`text-sm font-semibold tabular-nums ${isIncome ? 'text-[oklch(65%_0.18_145)]' : 'text-[oklch(62%_0.20_25)]'}`}>
          {isIncome ? '+' : '−'}{fmtAmount(tx.amount)}
        </span>
      </td>

      {/* Actions — Admin only */}
      {isAdmin && (
        <td className="py-3 pl-3 pr-5">
          <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              id={`edit-${tx.id}`}
              onClick={() => onEdit(tx)}
              className="px-2.5 py-1 text-[10px] font-medium rounded border border-[oklch(32%_0.013_240)] text-[oklch(58%_0.012_240)] hover:border-[oklch(55%_0.22_265/0.6)] hover:text-[oklch(70%_0.20_265)] transition-colors cursor-pointer"
            >
              Edit
            </button>
            <button
              id={`delete-${tx.id}`}
              onClick={() => onDelete(tx.id)}
              className="px-2.5 py-1 text-[10px] font-medium rounded border border-[oklch(32%_0.013_240)] text-[oklch(58%_0.012_240)] hover:border-[oklch(62%_0.20_25/0.6)] hover:text-[oklch(62%_0.20_25)] transition-colors cursor-pointer"
            >
              Delete
            </button>
          </div>
        </td>
      )}
    </tr>
  );
}

/**
 * TransactionTable
 * @param {{
 *   transactions: import('../../store/useTransactionStore').Transaction[],
 *   emptyState: { isEmpty: boolean, reason: string|null, message: string },
 *   onEdit: (tx: object) => void,
 *   onDelete: (id: string) => void,
 *   onClearFilters: () => void,
 * }} props
 */
export function TransactionTable({ transactions, emptyState, onEdit, onDelete, onClearFilters }) {
  const isAdmin = useAuthStore((s) => s.userRole) === 'Admin';

  return (
    <div className="rounded-xl border border-[oklch(22%_0.012_240)] overflow-hidden">
      {emptyState.isEmpty ? (
        <EmptyState
          reason={emptyState.reason}
          message={emptyState.message}
          onClear={emptyState.reason === 'no-results' ? onClearFilters : undefined}
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-[oklch(22%_0.012_240)] bg-[oklch(14%_0.009_240)]">
                <th className="py-2.5 pl-5 pr-3 text-left text-[10px] font-semibold uppercase tracking-[0.08em] text-[oklch(45%_0.013_240)]">Date</th>
                <th className="py-2.5 px-3 text-left text-[10px] font-semibold uppercase tracking-[0.08em] text-[oklch(45%_0.013_240)]">Transaction</th>
                <th className="py-2.5 px-3 text-left text-[10px] font-semibold uppercase tracking-[0.08em] text-[oklch(45%_0.013_240)] hidden md:table-cell">Category</th>
                <th className="py-2.5 px-3 text-left text-[10px] font-semibold uppercase tracking-[0.08em] text-[oklch(45%_0.013_240)] hidden sm:table-cell">Type</th>
                <th className="py-2.5 px-3 pr-5 text-right text-[10px] font-semibold uppercase tracking-[0.08em] text-[oklch(45%_0.013_240)]">Amount</th>
                {isAdmin && (
                  <th className="py-2.5 pl-3 pr-5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[oklch(45%_0.013_240)]">
                    <span className="sr-only">Actions</span>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <TransactionRow
                  key={tx.id}
                  tx={tx}
                  isAdmin={isAdmin}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </tbody>
          </table>

          {/* Footer count */}
          <div className="px-5 py-3 border-t border-[oklch(22%_0.012_240)] bg-[oklch(14%_0.009_240)]">
            <p className="text-[11px] text-[oklch(45%_0.013_240)]">
              {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
