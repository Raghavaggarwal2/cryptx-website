"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

export default function FaqAccordion({ items = [], className = "" }) {
  const [open, setOpen] = useState(null);

  return (
    <div className={`border-t border-ink/[0.08] dark:border-white/[0.08] ${className}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `faq-panel-${i}`;
        const btnId = `faq-button-${i}`;
        const num = String(i + 1).padStart(2, "0");
        return (
          <div key={i} className="border-b border-ink/[0.08] dark:border-white/[0.08]">
            <button
              id={btnId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-start justify-between gap-4 py-5 text-left"
            >
              <span className="flex items-baseline gap-4">
                <span className="w-5 shrink-0 font-mono text-xs tabular-nums text-brand-600 dark:text-brand-400">
                  {num}
                </span>
                <span className="text-[15px] font-medium leading-snug text-ink dark:text-[#f4f4f5]">
                  {item.q}
                </span>
              </span>
              <Plus
                size={16}
                strokeWidth={1.5}
                className={`mt-0.5 shrink-0 text-[#6b7487] transition-transform duration-200 dark:text-[#71717a] ${
                  isOpen ? "rotate-45 text-ink dark:text-[#f4f4f5]" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 pl-9 text-sm leading-relaxed text-slatey dark:text-[#a1a1aa]">
                    {item.a}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
