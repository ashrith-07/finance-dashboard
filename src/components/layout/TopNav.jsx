import { useAuthStore } from '../../store';

const SORT_OPTIONS = [
  { value: 'date-desc',   label: 'Date ↓' },
  { value: 'date-asc',    label: 'Date ↑' },
  { value: 'amount-desc', label: 'Amount ↓' },
  { value: 'amount-asc',  label: 'Amount ↑' },
];

export function TopNav({ searchQuery, onSearch, sortKey, onSort }) {
  const { userRole, toggleRole } = useAuthStore();
  const isAdmin = userRole === 'Admin';

  return (
    <header className="sticky top-0 z-50 border-b border-[oklch(22%_0.012_240)] bg-[oklch(11%_0.008_240/0.92)] backdrop-blur-md">
      <div className="flex items-center justify-between px-6 h-14 gap-4">

        {/* Wordmark */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-6 h-6 rounded bg-[oklch(55%_0.22_265)] flex items-center justify-center">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 10 L6.5 2 L11 10" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3.5 7.5 h6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-sm font-semibold tracking-tight text-[oklch(95%_0.004_240)]">
            Ledger
          </span>
        </div>

        {/* Center — Search + Sort */}
        <div className="flex items-center gap-2 flex-1 max-w-2xl mx-auto">
          {/* Search */}
          <div className="relative flex-1">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              width="14" height="14" viewBox="0 0 16 16" fill="none"
              stroke="oklch(45% 0.013 240)" strokeWidth="1.5" strokeLinecap="round"
            >
              <circle cx="7" cy="7" r="5" />
              <path d="m14 14-3.5-3.5" />
            </svg>
            <input
              id="nav-search"
              type="search"
              value={searchQuery}
              onChange={e => onSearch(e.target.value)}
              placeholder="Search transactions…"
              className="w-full h-8 pl-9 pr-3 rounded-md bg-[oklch(16%_0.010_240)] border border-[oklch(22%_0.012_240)] text-xs text-[oklch(90%_0.006_240)] placeholder:text-[oklch(45%_0.013_240)] focus:outline-none focus:border-[oklch(55%_0.22_265/0.7)] transition-colors"
            />
          </div>

          {/* Sort */}
          <select
            id="nav-sort"
            value={sortKey}
            onChange={e => onSort(e.target.value)}
            className="h-8 px-2.5 rounded-md bg-[oklch(16%_0.010_240)] border border-[oklch(22%_0.012_240)] text-xs text-[oklch(80%_0.008_240)] focus:outline-none cursor-pointer"
          >
            {SORT_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        {/* Right — Role switcher */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5 select-none">
            <span className="text-xs text-[oklch(45%_0.013_240)]">
              {isAdmin ? 'Admin' : 'Viewer'}
            </span>
            {/* Toggle pill */}
            <button
              id="role-toggle"
              onClick={toggleRole}
              aria-label={`Switch to ${isAdmin ? 'Viewer' : 'Admin'} mode`}
              className={`relative w-10 h-5 rounded-full transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(55%_0.22_265)] ${
                isAdmin
                  ? 'bg-[oklch(55%_0.22_265)]'
                  : 'bg-[oklch(22%_0.012_240)]'
              }`}
            >
              <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform duration-200 ${isAdmin ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>

          {/* Role badge */}
          <span className={`px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider uppercase ${
            isAdmin
              ? 'bg-[oklch(55%_0.22_265/0.2)] text-[oklch(70%_0.20_265)]'
              : 'bg-[oklch(22%_0.012_240)] text-[oklch(58%_0.012_240)]'
          }`}>
            {userRole}
          </span>
        </div>
      </div>
    </header>
  );
}
