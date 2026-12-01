export default function TrustPill({ icon: Icon, children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-md border border-ink/[0.08] bg-white px-2.5 py-1 font-mono text-xs text-slatey dark:border-[#eef0f5]/[0.08] dark:bg-[#11141c] dark:text-[#a3a9b8] ${className}`}
    >
      {Icon ? <Icon size={14} strokeWidth={1.5} className="text-[#6b7487] dark:text-[#7a8296]" /> : null}
      {children}
    </span>
  );
}
