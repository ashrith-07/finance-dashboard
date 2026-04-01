export function Badge({ children, variant = 'neutral' }) {
  const styles = {
    income:  'bg-[oklch(65%_0.18_145/0.10)] text-[oklch(68%_0.17_145)] border-[oklch(65%_0.18_145/0.20)]',
    expense: 'bg-[oklch(62%_0.20_25/0.10)] text-[oklch(65%_0.19_25)] border-[oklch(62%_0.20_25/0.22)]',
    neutral: 'bg-[oklch(20%_0.011_240)] text-[oklch(62%_0.010_240)] border-[oklch(28%_0.012_240)]',
    accent:  'bg-[oklch(55%_0.22_265/0.12)] text-[oklch(72%_0.20_265)] border-[oklch(55%_0.22_265/0.35)]',
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[0.6875rem] font-medium border tracking-[0.03em] leading-none ${styles[variant]}`}>
      {children}
    </span>
  );
}
