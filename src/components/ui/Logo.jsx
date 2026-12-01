import Link from "next/link";

/**
 * CryptX brand mark + wordmark. Pure SVG so it renders instantly and can be
 * themed. Used in the navbar, footer, and marketing surfaces.
 */
export default function Logo({ className = "", withWordmark = true, href = "/", mono = false }) {
  const mark = (
    <svg
      width="26"
      height="26"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-brand-600 dark:text-brand-400"
    >
      <path
        d="M16 2.5 L27 6.8 V15.1 C27 22.8 22 27.9 16 30 C10 27.9 5 22.8 5 15.1 V6.8 Z"
        fill="currentColor"
      />
      <path
        d="M11 16.1 L14.6 19.7 L21.2 12.5"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );

  const wordmark = withWordmark && (
    <span className="text-[17px] font-semibold leading-none tracking-tight">
      <span className={mono ? "text-white" : "text-ink dark:text-[#eef0f5]"}>Crypt</span>
      <span className="text-brand-600 dark:text-brand-400">X</span>
    </span>
  );

  if (!href) {
    return (
      <span className={`inline-flex items-center gap-2 ${className}`}>
        {mark}
        {wordmark}
      </span>
    );
  }

  return (
    <Link href={href} className={`inline-flex items-center gap-2 ${className}`} aria-label="CryptX home">
      {mark}
      {wordmark}
    </Link>
  );
}
