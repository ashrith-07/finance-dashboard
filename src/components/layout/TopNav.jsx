import { useState } from 'react';
import { useAuthStore } from '../../store';

const SORT_OPTIONS = [
  { value: 'date-desc',   label: 'Date ↓ Newest' },
  { value: 'date-asc',    label: 'Date ↑ Oldest' },
  { value: 'amount-desc', label: 'Amount ↓ Largest' },
  { value: 'amount-asc',  label: 'Amount ↑ Smallest' },
];

export function TopNav({ searchQuery, onSearch, sortKey, onSort }) {
  const { userRole, toggleRole } = useAuthStore();
  const isAdmin = userRole === 'Admin';
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <>
      {isAdmin && (
        <div className="sticky top-0 z-[60] flex items-center justify-center gap-2 px-4 py-1.5 bg-[oklch(55%_0.22_265)] text-white text-[11px] font-semibold tracking-wide">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="8" cy="6" r="3" />
            <path d="M2 14c0-3.3 2.7-6 6-6s6 2.7 6 6" />
          </svg>
          ADMIN MODE — You can add, edit and delete transactions
          <button
            onClick={toggleRole}
            className="ml-3 px-2 py-0.5 rounded bg-white/20 hover:bg-white/30 text-[10px] font-bold cursor-pointer transition-colors"
          >
            Switch to Viewer
          </button>
        </div>
      )}

      <header className={`sticky z-50 border-b backdrop-blur-md transition-colors duration-300 ${
        isAdmin
          ? 'top-[30px] border-[oklch(55%_0.22_265/0.4)] bg-[oklch(13%_0.014_265/0.95)]'
          : 'top-0 border-[oklch(22%_0.012_240)] bg-[oklch(11%_0.008_240/0.92)]'
      }`}>

        <div className="hidden sm:flex items-center justify-between px-4 lg:px-6 h-14 gap-4">
          <div className="flex items-center gap-2.5 shrink-0">
            <div className={`w-6 h-6 rounded flex items-center justify-center transition-colors ${
              isAdmin ? 'bg-white/20' : 'bg-[oklch(55%_0.22_265)]'
            }`}>
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M2 10 L6.5 2 L11 10" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M3.5 7.5 h6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="text-sm font-semibold tracking-tight text-[oklch(95%_0.004_240)]">
              Ledger
            </span>
          </div>

          <div className="relative flex-1 max-w-xs lg:max-w-sm">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="oklch(45% 0.013 240)" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="7" cy="7" r="5" />
              <path d="m14 14-3.5-3.5" />
            </svg>
            <input
              id="nav-search"
              type="search"
              value={searchQuery}
              onChange={e => onSearch(e.target.value)}
              placeholder="Search transactions…"
              className="w-full h-8 pl-9 pr-3 rounded-md bg-[oklch(16%_0.010_240)] border border-[oklch(22%_0.012_240)] text-xs text-[oklch(90%_0.006_240)] placeholder:text-[oklch(38%_0.010_240)] focus:outline-none focus:border-[oklch(55%_0.22_265/0.7)] transition-colors"
            />
          </div>

          <select
            id="nav-sort"
            value={sortKey}
            onChange={e => onSort(e.target.value)}
            className="h-8 px-2.5 rounded-md bg-[oklch(16%_0.010_240)] border border-[oklch(22%_0.012_240)] text-xs text-[oklch(80%_0.008_240)] focus:outline-none cursor-pointer hidden md:block"
          >
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>

          <div className={`flex items-center gap-2 shrink-0 pl-2 border-l ${isAdmin ? 'border-[oklch(55%_0.22_265/0.4)]' : 'border-[oklch(22%_0.012_240)]'}`}>
            <button
              id="role-toggle"
              onClick={toggleRole}
              aria-label={`Switch to ${isAdmin ? 'Viewer' : 'Admin'} mode`}
              title={isAdmin ? 'Click to switch to Viewer mode' : 'Click to switch to Admin mode'}
              className={`relative w-10 h-5 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(55%_0.22_265)] ${
                isAdmin ? 'bg-[oklch(55%_0.22_265)]' : 'bg-[oklch(22%_0.012_240)]'
              }`}
            >
              <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-300 ${isAdmin ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>

            <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase transition-all duration-300 ${
              isAdmin
                ? 'bg-[oklch(55%_0.22_265)] text-white shadow-[0_0_12px_oklch(55%_0.22_265/0.5)]'
                : 'bg-[oklch(22%_0.012_240)] text-[oklch(45%_0.013_240)]'
            }`}>
              {userRole}
            </span>
          </div>
        </div>

        <div className="sm:hidden flex items-center justify-between px-3 h-12 gap-2">
          <div className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded flex items-center justify-center ${isAdmin ? 'bg-white/20' : 'bg-[oklch(55%_0.22_265)]'}`}>
              <svg width="12" height="12" viewBox="0 0 13 13" fill="none">
                <path d="M2 10 L6.5 2 L11 10" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M3.5 7.5 h6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="text-sm font-semibold text-[oklch(95%_0.004_240)]">Ledger</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileSearchOpen(v => !v)}
              className="w-8 h-8 rounded-md flex items-center justify-center text-[oklch(58%_0.012_240)] hover:bg-[oklch(22%_0.012_240)] transition-colors cursor-pointer"
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <circle cx="7" cy="7" r="5" />
                <path d="m14 14-3.5-3.5" />
              </svg>
            </button>

            <button
              id="role-toggle-mobile"
              onClick={toggleRole}
              className={`px-2 py-1 rounded text-[10px] font-bold tracking-widest uppercase cursor-pointer transition-all ${
                isAdmin
                  ? 'bg-[oklch(55%_0.22_265)] text-white'
                  : 'bg-[oklch(22%_0.012_240)] text-[oklch(45%_0.013_240)]'
              }`}
            >
              {userRole}
            </button>
          </div>
        </div>

        {mobileSearchOpen && (
          <div className="sm:hidden px-3 pb-3 flex gap-2">
            <div className="relative flex-1">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="oklch(45% 0.013 240)" strokeWidth="1.5" strokeLinecap="round">
                <circle cx="7" cy="7" r="5" /><path d="m14 14-3.5-3.5" />
              </svg>
              <input
                autoFocus
                type="search"
                value={searchQuery}
                onChange={e => onSearch(e.target.value)}
                placeholder="Search…"
                className="w-full h-9 pl-9 pr-3 rounded-md bg-[oklch(16%_0.010_240)] border border-[oklch(22%_0.012_240)] text-sm text-[oklch(90%_0.006_240)] placeholder:text-[oklch(38%_0.010_240)] focus:outline-none"
              />
            </div>
            <select
              value={sortKey}
              onChange={e => onSort(e.target.value)}
              className="h-9 px-2 rounded-md bg-[oklch(16%_0.010_240)] border border-[oklch(22%_0.012_240)] text-xs text-[oklch(80%_0.008_240)] focus:outline-none cursor-pointer"
            >
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        )}
      </header>
    </>
  );
}
