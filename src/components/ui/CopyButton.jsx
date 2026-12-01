"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyButton({ value, label = "Copy", className = "" }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : `Copy ${label}`}
      className={`inline-flex items-center gap-1.5 rounded-lg border border-hair bg-white px-2.5 py-1.5 text-xs font-semibold text-ink-soft transition hover:border-brand-300 hover:text-brand-700 dark:border-ink-muted dark:bg-ink-soft dark:text-slate-200 ${className}`}
    >
      {copied ? <Check size={14} className="text-success-600" /> : <Copy size={14} />}
      {copied ? "Copied" : label}
    </button>
  );
}
