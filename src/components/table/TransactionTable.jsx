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
      className="group border-b border-[oklch(20%_0.011_240)] hover:bg-[oklch(17.5%_0.011_240)] transition-colors duration-100"
    >
      <td className="py-3.5 pl-6 pr-3 text-xs text-[oklch(48%_0.013_240)] tabular whitespace-nowrap">
        {fmtDate(tx.date)}
      </td>

      <td className="py-3.5 px-4 min-w-0">
        <p className="text-sm font-medium text-[oklch(92%_0.005_240)] truncate leading-snug tracking-[-0.005em]">
          {tx.name}
        </p>
        {tx.note && (
          <p className="text-[0.6875rem] text-[oklch(42%_0.012_240)] truncate mt-0.5 leading-snug">
            {tx.note}
          </p>
        )}
      </td>

      <td className="py-3.5 px-4 hidden lg:table-cell">
        <Badge variant="neutral">{tx.category}</Badge>
      </td>

      <td className="py-3.5 px-4 hidden md:table-cell">
        <Badge variant={tx.type}>{isIncome ? 'Income' : 'Expense'}</Badge>
      </td>

      <td className="py-3.5 px-4 text-right whitespace-nowrap">
        <span className={`text-sm font-semibold tabular tracking-[-0.01em] ${isIncome ? 'text-[oklch(65%_0.18_145)]' : 'text-[oklch(62%_0.20_25)]'}`}>
          {isIncome ? '+' : '−'}{fmtAmount(tx.amount)}
        </span>
      </td>

      {isAdmin && (
        <td className="py-3.5 pl-3 pr-5 w-[7.5rem]">
          <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150">
            <button
              id={`edit-${tx.id}`}
              onClick={() => onEdit(tx)}
              className="px-2.5 py-1 text-[0.6875rem] font-medium rounded border border-[oklch(28%_0.012_240)] text-[oklch(65%_0.010_240)] hover:border-[oklch(55%_0.22_265/0.6)] hover:text-[oklch(72%_0.20_265)] hover:bg-[oklch(55%_0.22_265/0.08)] active:scale-95 active:bg-[oklch(55%_0.22_265/0.14)] transition-all duration-100 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[oklch(62%_0.22_265)]"
            >
              Edit
            </button>
            <button
              id={`delete-${tx.id}`}
              onClick={() => onDelete(tx.id)}
              className="px-2.5 py-1 text-[0.6875rem] font-medium rounded border border-[oklch(28%_0.012_240)] text-[oklch(65%_0.010_240)] hover:border-[oklch(62%_0.20_25/0.5)] hover:text-[oklch(62%_0.20_25)] hover:bg-[oklch(62%_0.20_25/0.07)] active:scale-95 active:bg-[oklch(62%_0.20_25/0.13)] transition-all duration-100 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[oklch(62%_0.20_25)]"
            >
              Delete
            </button>
          </div>
        </td>
      )}
    </tr>
  );
}

function TransactionCard({ tx, onEdit, onDelete, isAdmin }) {
  const isIncome = tx.type === 'income';

  return (
    <div
      id={`tx-mobile-${tx.id}`}
      className="flex items-start gap-3.5 px-4 py-4 border-b border-[oklch(20%_0.011_240)] last:border-b-0 hover:bg-[oklch(17.5%_0.011_240)] transition-colors duration-100"
    >
      <div className={`mt-[6px] w-1.5 h-1.5 rounded-full shrink-0 ${isIncome ? 'bg-[oklch(65%_0.18_145)]' : 'bg-[oklch(62%_0.20_25)]'}`} />

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm font-medium text-[oklch(92%_0.005_240)] leading-snug tracking-[-0.005em]">{tx.name}</p>
          <span className={`text-sm font-semibold tabular tracking-[-0.01em] shrink-0 ${isIncome ? 'text-[oklch(65%_0.18_145)]' : 'text-[oklch(62%_0.20_25)]'}`}>
            {isIncome ? '+' : '−'}{fmtAmount(tx.amount)}
          </span>
        </div>

        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span className="text-[0.6875rem] text-[oklch(42%_0.012_240)]">{fmtDate(tx.date)}</span>
          <Badge variant="neutral">{tx.category}</Badge>
        </div>

        {tx.note && (
          <p className="text-[0.6875rem] text-[oklch(38%_0.010_240)] mt-1 leading-snug">{tx.note}</p>
        )}

        {isAdmin && (
          <div className="flex items-center gap-2 mt-3">
            <button
              id={`edit-mobile-${tx.id}`}
              onClick={() => onEdit(tx)}
              className="px-3.5 py-1.5 text-[0.6875rem] font-medium rounded border border-[oklch(28%_0.012_240)] text-[oklch(65%_0.010_240)] hover:border-[oklch(55%_0.22_265/0.6)] hover:text-[oklch(72%_0.20_265)] hover:bg-[oklch(55%_0.22_265/0.08)] active:scale-95 active:bg-[oklch(55%_0.22_265/0.14)] transition-all duration-100 cursor-pointer"
            >
              Edit
            </button>
            <button
              id={`delete-mobile-${tx.id}`}
              onClick={() => onDelete(tx.id)}
              className="px-3.5 py-1.5 text-[0.6875rem] font-medium rounded border border-[oklch(28%_0.012_240)] text-[oklch(65%_0.010_240)] hover:border-[oklch(62%_0.20_25/0.5)] hover:text-[oklch(62%_0.20_25)] hover:bg-[oklch(62%_0.20_25/0.07)] active:scale-95 active:bg-[oklch(62%_0.20_25/0.13)] transition-all duration-100 cursor-pointer"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function TransactionTable({ transactions, emptyState, onEdit, onDelete, onClearFilters }) {
  const isAdmin = useAuthStore((s) => s.userRole) === 'Admin';

  if (emptyState.isEmpty) {
    return (
      <div className="rounded-xl border border-[oklch(24%_0.013_240)] overflow-hidden">
        <EmptyState
          reason={emptyState.reason}
          message={emptyState.message}
          onClear={emptyState.reason === 'no-results' ? onClearFilters : undefined}
        />
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[oklch(24%_0.013_240)] overflow-hidden">

      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-[oklch(20%_0.011_240)] bg-[oklch(13.5%_0.009_240)]">
              <th className="py-3 pl-6 pr-3 text-left th-label whitespace-nowrap">Date</th>
              <th className="py-3 px-4 text-left th-label">Transaction</th>
              <th className="py-3 px-4 text-left th-label hidden lg:table-cell">Category</th>
              <th className="py-3 px-4 text-left th-label hidden md:table-cell">Type</th>
              <th className="py-3 px-4 text-right th-label">Amount</th>
              {isAdmin && (
                <th className="py-3 pl-3 pr-5 th-label w-[7.5rem]">Actions</th>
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
      </div>

      <div className="sm:hidden">
        {transactions.map((tx) => (
          <TransactionCard
            key={tx.id}
            tx={tx}
            isAdmin={isAdmin}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>

      <div className="px-6 py-3 border-t border-[oklch(20%_0.011_240)] bg-[oklch(13.5%_0.009_240)] flex items-center justify-between">
        <p className="text-[0.6875rem] text-[oklch(40%_0.012_240)] tabular">
          {transactions.length.toLocaleString()} transaction{transactions.length !== 1 ? 's' : ''}
        </p>
      </div>
    </div>
  );
}
