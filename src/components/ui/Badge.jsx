export function Badge({ children, variant = 'neutral' }) {
  const styles = {
    income:  'bg-[oklch(65%_0.18_145/0.12)] text-[oklch(65%_0.18_145)] border-[oklch(65%_0.18_145/0.25)]',
    expense: 'bg-[oklch(62%_0.20_25/0.12)] text-[oklch(62%_0.20_25)] border-[oklch(62%_0.20_25/0.25)]',
    neutral: 'bg-[oklch(22%_0.012_240)] text-[oklch(70%_0.010_240)] border-[oklch(32%_0.013_240)]',
    accent:  'bg-[oklch(55%_0.22_265/0.15)] text-[oklch(70%_0.20_265)] border-[oklch(55%_0.22_265/0.4)]',
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border tracking-wide ${styles[variant]}`}>
      {children}
    </span>
  );
}
