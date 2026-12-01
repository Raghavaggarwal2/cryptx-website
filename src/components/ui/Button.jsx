import Link from "next/link";

const variants = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800 dark:bg-[#eef0f5] dark:text-[#111827] dark:hover:bg-white",
  secondary:
    "bg-[#eceff4] text-ink border border-ink/[0.08] hover:bg-[#e2e6ee] dark:bg-[#1a1e28] dark:text-[#eef0f5] dark:border-[#eef0f5]/[0.08] dark:hover:bg-[#232836]",
  outline:
    "border border-ink/[0.12] bg-white text-ink hover:bg-[#eceff4] dark:border-[#eef0f5]/[0.12] dark:bg-[#11141c] dark:text-[#eef0f5] dark:hover:bg-[#1a1e28]",
  ghost:
    "text-ink hover:bg-[#eceff4] dark:text-[#eef0f5] dark:hover:bg-[#1a1e28]",
  dark: "bg-[#111827] text-white hover:bg-[#1f2937] dark:bg-[#eef0f5] dark:text-[#111827] dark:hover:bg-white",
};

const sizes = {
  sm: "h-9 px-3.5 text-sm rounded-lg",
  md: "h-10 px-4 text-sm rounded-lg",
  lg: "h-11 px-5 text-[15px] rounded-[10px]",
};

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  icon: Icon,
  iconRight: IconRight,
  external = false,
  ...rest
}) {
  const cls = `inline-flex items-center justify-center gap-2 font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98] focus-visible:outline-brand-600 ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      {Icon ? <Icon size={16} strokeWidth={1.5} /> : null}
      {children}
      {IconRight ? <IconRight size={16} strokeWidth={1.5} /> : null}
    </>
  );

  if (href) {
    if (external || /^https?:\/\//.test(href)) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  );
}
