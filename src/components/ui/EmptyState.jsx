export function EmptyState({ reason, message, onClear }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-8 text-center">
      {/* Icon */}
      <div className="w-14 h-14 rounded-xl bg-[oklch(22%_0.012_240)] flex items-center justify-center mb-5">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="oklch(45% 0.013 240)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {reason === 'no-results' ? (
            <>
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
              <path d="M8 11h6M11 8v6" opacity="0.4" />
            </>
          ) : (
            <>
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <path d="M2 10h20" />
            </>
          )}
        </svg>
      </div>

      <p className="text-[oklch(80%_0.008_240)] text-sm font-medium mb-1">
        {reason === 'no-results' ? 'No matching transactions' : 'No transactions yet'}
      </p>
      <p className="text-[oklch(58%_0.012_240)] text-xs max-w-xs leading-relaxed">
        {message}
      </p>

      {reason === 'no-results' && onClear && (
        <button
          onClick={onClear}
          className="mt-5 px-4 py-2 text-xs font-medium rounded-md border border-[oklch(55%_0.22_265/0.5)] text-[oklch(70%_0.20_265)] hover:bg-[oklch(55%_0.22_265/0.1)] transition-colors cursor-pointer"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
}
