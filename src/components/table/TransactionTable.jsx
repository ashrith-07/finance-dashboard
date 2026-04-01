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
    <tr id={`tx-${tx.id}`} className="group border-b border-[oklch(22%_0.012_240)] hover:bg-[oklch(18%_0.011_240)] transition-colors">
      <td className="py-3 pl-5 pr-3 text-xs text-[oklch(45%_0.013_240)] tabular-nums whitespace-nowrap">{fmtDate(tx.date)}</td>

      <td className="py-3 px-3 min-w-0">
        <p className="text-sm font-medium text-[oklch(90%_0.006_240)] truncate leading-snug">{tx.name}</p>
        {tx.note && <p className="text-[11px] text-[oklch(45%_0.013_240)] truncate mt-0.5">{tx.note}</p>}
      </td>

      <td className="py-3 px-3 hidden lg:table-cell">
        <Badge variant="neutral">{tx.category}</Badge>
      </td>

      <td className="py-3 px-3 hidden md:table-cell">
        <Badge variant={tx.type}>{isIncome ? 'Income' : 'Expense'}</Badge>
      </td>

      <td className="py-3 px-3 text-right whitespace-nowrap">
        <span className={`text-sm font-semibold tabular-nums ${isIncome ? 'text-[oklch(65%_0.18_145)]' : 'text-[oklch(62%_0.20_25)]'}`}>
          {isIncome ? '+' : '−'}{fmtAmount(tx.amount)}
        </span>
      </td>

      {isAdmin && (
        <td className="py-3 pl-3 pr-4">
          <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              id={`edit-${tx.id}`}
              onClick={() => onEdit(tx)}
              className="px-2.5 py-1 text-[11px] font-medium rounded-md border border-[oklch(32%_0.013_240)] text-[oklch(70%_0.010_240)] hover:border-[oklch(55%_0.22_265/0.7)] hover:text-[oklch(70%_0.20_265)] hover:bg-[oklch(55%_0.22_265/0.1)] transition-all cursor-pointer"
            >
              Edit
            </button>
            <button
              id={`delete-${tx.id}`}
              onClick={() => onDelete(tx.id)}
              className="px-2.5 py-1 text-[11px] font-medium rounded-md border border-[oklch(32%_0.013_240)] text-[oklch(70%_0.010_240)] hover:border-[oklch(62%_0.20_25/0.7)] hover:text-[oklch(62%_0.20_25)] hover:bg-[oklch(62%_0.20_25/0.08)] transition-all cursor-pointer"
            >
              Del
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
    <div id={`tx-mobile-${tx.id}`} className="flex items-start gap-3 p-4 border-b border-[oklch(22%_0.012_240)] last:border-b-0">
      <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${isIncome ? 'bg-[oklch(65%_0.18_145)]' : 'bg-[oklch(62%_0.20_25)]'}`} />

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium text-[oklch(90%_0.006_240)] leading-snug">{tx.name}</p>
          <span className={`text-sm font-semibold tabular-nums shrink-0 ${isIncome ? 'text-[oklch(65%_0.18_145)]' : 'text-[oklch(62%_0.20_25)]'}`}>
            {isIncome ? '+' : '−'}{fmtAmount(tx.amount)}
          </span>
        </div>
        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
          <span className="text-[11px] text-[oklch(45%_0.013_240)]">{fmtDate(tx.date)}</span>
          <Badge variant="neutral">{tx.category}</Badge>
        </div>
        {tx.note && <p className="text-[11px] text-[oklch(38%_0.010_240)] mt-1">{tx.note}</p>}

        {isAdmin && (
          <div className="flex items-center gap-2 mt-2.5">
            <button
              id={`edit-mobile-${tx.id}`}
              onClick={() => onEdit(tx)}
              className="px-3 py-1 text-[11px] font-medium rounded-md border border-[oklch(32%_0.013_240)] text-[oklch(70%_0.010_240)] hover:border-[oklch(55%_0.22_265/0.7)] hover:text-[oklch(70%_0.20_265)] hover:bg-[oklch(55%_0.22_265/0.1)] transition-all cursor-pointer active:scale-95"
            >
              Edit
            </button>
            <button
              id={`delete-mobile-${tx.id}`}
              onClick={() => onDelete(tx.id)}
              className="px-3 py-1 text-[11px] font-medium rounded-md border border-[oklch(32%_0.013_240)] text-[oklch(70%_0.010_240)] hover:border-[oklch(62%_0.20_25/0.7)] hover:text-[oklch(62%_0.20_25)] hover:bg-[oklch(62%_0.20_25/0.08)] transition-all cursor-pointer active:scale-95"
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
      <div className="rounded-xl border border-[oklch(22%_0.012_240)] overflow-hidden">
        <EmptyState
          reason={emptyState.reason}
          message={emptyState.message}
          onClear={emptyState.reason === 'no-results' ? onClearFilters : undefined}
        />
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[oklch(22%_0.012_240)] overflow-hidden">
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-[oklch(22%_0.012_240)] bg-[oklch(14%_0.009_240)]">
              <th className="py-2.5 pl-5 pr-3 text-left text-[10px] font-semibold uppercase tracking-[0.08em] text-[oklch(45%_0.013_240)] whitespace-nowrap">Date</th>
              <th className="py-2.5 px-3 text-left text-[10px] font-semibold uppercase tracking-[0.08em] text-[oklch(45%_0.013_240)]">Transaction</th>
              <th className="py-2.5 px-3 text-left text-[10px] font-semibold uppercase tracking-[0.08em] text-[oklch(45%_0.013_240)] hidden lg:table-cell">Category</th>
              <th className="py-2.5 px-3 text-left text-[10px] font-semibold uppercase tracking-[0.08em] text-[oklch(45%_0.013_240)] hidden md:table-cell">Type</th>
              <th className="py-2.5 px-3 text-right text-[10px] font-semibold uppercase tracking-[0.08em] text-[oklch(45%_0.013_240)]">Amount</th>
              {isAdmin && (
                <th className="py-2.5 pl-3 pr-4 text-[10px] font-semibold uppercase tracking-[0.08em] text-[oklch(45%_0.013_240)] w-28">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <TransactionRow key={tx.id} tx={tx} isAdmin={isAdmin} onEdit={onEdit} onDelete={onDelete} />
            ))}
          </tbody>
        </table>
      </div>

      <div className="sm:hidden">
        {transactions.map((tx) => (
          <TransactionCard key={tx.id} tx={tx} isAdmin={isAdmin} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>

      <div className="px-5 py-3 border-t border-[oklch(22%_0.012_240)] bg-[oklch(14%_0.009_240)]">
        <p className="text-[11px] text-[oklch(45%_0.013_240)]">
          {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
        </p>
      </div>
    </div>
  );
}
