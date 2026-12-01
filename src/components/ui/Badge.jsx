export default function Badge({ children, tone = "brand", className = "" }) {
  const tones = {
    brand: "bg-brand-50 text-brand-700 border-brand-200 dark:bg-ink-muted dark:text-brand-200 dark:border-ink-muted",
    success:
      "bg-success-50 text-success-700 border-success-100 dark:bg-success-700/15 dark:text-success-500 dark:border-success-700/30",
    warn: "bg-warn-50 text-warn-700 border-warn-100 dark:bg-warn-700/15 dark:text-warn-500 dark:border-warn-700/30",
    neutral: "bg-slate-100 text-slatey border-slate-200 dark:bg-ink-muted dark:text-slate-300 dark:border-ink-muted",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
