import { useState } from 'react';
import { useAuthStore } from '../../store';

const SORT_OPTIONS = [
  { value: 'date-desc',   label: 'Date ↓ Newest' },
  { value: 'date-asc',    label: 'Date ↑ Oldest' },
  { value: 'amount-desc', label: 'Amount ↓ Largest' },
  { value: 'amount-asc',  label: 'Amount ↑ Smallest' },
];

const inputBase = `
  bg-[oklch(15%_0.009_240)] border border-[oklch(24%_0.013_240)]
  text-[oklch(90%_0.006_240)] placeholder:text-[oklch(36%_0.010_240)]
  focus:outline-none focus:border-[oklch(55%_0.22_265/0.65)] focus:bg-[oklch(16%_0.010_240)]
  transition-all duration-150 rounded-md
`.trim();

export function TopNav({ searchQuery, onSearch, sortKey, onSort }) {
  const { userRole, toggleRole } = useAuthStore();
  const isAdmin = userRole === 'Admin';
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <>
      {isAdmin && (
        <div className="sticky top-0 z-[60] flex items-center justify-center gap-2 px-4 py-1.5 bg-[oklch(52%_0.22_265)] text-white text-[0.6875rem] font-semibold tracking-[0.04em]">
          <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="8" cy="6" r="3" />
            <path d="M2 14c0-3.3 2.7-6 6-6s6 2.7 6 6" />
          </svg>
          ADMIN MODE — You can add, edit and delete transactions
          <button
            onClick={toggleRole}
            className="ml-3 px-2 py-0.5 rounded bg-white/15 hover:bg-white/25 active:bg-white/30 text-[0.625rem] font-bold cursor-pointer transition-colors"
          >
            Switch to Viewer
          </button>
        </div>
      )}

      <header className={`sticky z-50 border-b backdrop-blur-md transition-colors duration-300 ${
        isAdmin
          ? 'top-[28px] border-[oklch(55%_0.22_265/0.30)] bg-[oklch(13%_0.014_265/0.96)]'
          : 'top-0 border-[oklch(20%_0.011_240)] bg-[oklch(11%_0.008_240/0.94)]'
      }`}>

        <div className="hidden sm:flex items-center justify-between px-4 lg:px-8 h-14 gap-5">
          <div className="flex items-center gap-2.5 shrink-0">
            <div className={`w-6 h-6 rounded-md flex items-center justify-center transition-colors ${
              isAdmin ? 'bg-white/15' : 'bg-[oklch(55%_0.22_265)]'
            }`}>
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M2 10 L6.5 2 L11 10" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M3.5 7.5 h6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="text-[0.875rem] font-semibold tracking-[-0.02em] text-[oklch(95%_0.004_240)]">
              Ledger
            </span>
          </div>

          <div className="relative flex-1 max-w-xs lg:max-w-sm">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="oklch(42% 0.012 240)" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="7" cy="7" r="5" />
              <path d="m14 14-3.5-3.5" />
            </svg>
            <input
              id="nav-search"
              type="search"
              value={searchQuery}
              onChange={e => onSearch(e.target.value)}
              placeholder="Search transactions…"
              className={`w-full h-8 pl-9 pr-3 text-xs ${inputBase}`}
            />
          </div>

          <select
            id="nav-sort"
            value={sortKey}
            onChange={e => onSort(e.target.value)}
            className={`h-8 px-2.5 text-xs text-[oklch(78%_0.008_240)] cursor-pointer hidden md:block ${inputBase}`}
          >
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>

          <div className={`flex items-center gap-2.5 shrink-0 pl-3 border-l ${isAdmin ? 'border-[oklch(55%_0.22_265/0.30)]' : 'border-[oklch(20%_0.011_240)]'}`}>
            <button
              id="role-toggle"
              onClick={toggleRole}
              aria-label={`Switch to ${isAdmin ? 'Viewer' : 'Admin'} mode`}
              title={isAdmin ? 'Click to switch to Viewer mode' : 'Click to switch to Admin mode'}
              className={`relative w-10 h-5 rounded-full transition-all duration-300 cursor-pointer focus-visible:ring-2 focus-visible:ring-[oklch(62%_0.22_265)] focus-visible:ring-offset-1 focus-visible:ring-offset-[oklch(11%_0.008_240)] focus-visible:outline-none ${
                isAdmin ? 'bg-[oklch(55%_0.22_265)]' : 'bg-[oklch(24%_0.013_240)]'
              }`}
            >
              <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-300 ${isAdmin ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>

            <span className={`px-2.5 py-[3px] rounded text-[0.625rem] font-bold tracking-[0.12em] uppercase transition-all duration-300 ${
              isAdmin
                ? 'bg-[oklch(55%_0.22_265)] text-white shadow-[0_0_14px_oklch(55%_0.22_265/0.45)]'
                : 'bg-[oklch(20%_0.011_240)] text-[oklch(42%_0.012_240)]'
            }`}>
              {userRole}
            </span>
          </div>
        </div>

        <div className="sm:hidden flex items-center justify-between px-4 h-12 gap-2">
          <div className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-md flex items-center justify-center ${isAdmin ? 'bg-white/15' : 'bg-[oklch(55%_0.22_265)]'}`}>
              <svg width="12" height="12" viewBox="0 0 13 13" fill="none">
                <path d="M2 10 L6.5 2 L11 10" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M3.5 7.5 h6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="text-sm font-semibold tracking-[-0.02em] text-[oklch(95%_0.004_240)]">Ledger</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileSearchOpen(v => !v)}
              className="w-8 h-8 rounded-md flex items-center justify-center text-[oklch(55%_0.012_240)] hover:bg-[oklch(20%_0.011_240)] hover:text-[oklch(75%_0.009_240)] active:bg-[oklch(24%_0.013_240)] transition-colors cursor-pointer"
              aria-label={mobileSearchOpen ? 'Close search' : 'Open search'}
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <circle cx="7" cy="7" r="5" />
                <path d="m14 14-3.5-3.5" />
              </svg>
            </button>

            <button
              id="role-toggle-mobile"
              onClick={toggleRole}
              className={`px-2 py-1 rounded text-[0.625rem] font-bold tracking-[0.12em] uppercase cursor-pointer transition-all active:scale-95 ${
                isAdmin
                  ? 'bg-[oklch(55%_0.22_265)] text-white'
                  : 'bg-[oklch(20%_0.011_240)] text-[oklch(42%_0.012_240)]'
              }`}
            >
              {userRole}
            </button>
          </div>
        </div>

        {mobileSearchOpen && (
          <div className="sm:hidden px-4 pb-3 flex gap-2">
            <div className="relative flex-1">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="oklch(42% 0.012 240)" strokeWidth="1.5" strokeLinecap="round">
                <circle cx="7" cy="7" r="5" /><path d="m14 14-3.5-3.5" />
              </svg>
              <input
                autoFocus
                type="search"
                value={searchQuery}
                onChange={e => onSearch(e.target.value)}
                placeholder="Search…"
                className={`w-full h-9 pl-9 pr-3 text-sm ${inputBase}`}
              />
            </div>
            <select
              value={sortKey}
              onChange={e => onSort(e.target.value)}
              className={`h-9 px-2 text-xs text-[oklch(78%_0.008_240)] cursor-pointer ${inputBase}`}
            >
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        )}
      </header>
    </>
  );
}
